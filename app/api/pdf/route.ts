import { renderToBuffer } from "@react-pdf/renderer";
import CVDocument from "@/lib/pdf/CVDocument";
import { pdfFilename } from "@/lib/download-pdf";
import { sanitizeCVData, type CVData } from "@/lib/cv";

export const runtime = "nodejs";
const MAX_BODY_BYTES = 1_000_000;
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 12;
const MAX_CONCURRENT_RENDERS = 3;
// Per-instance burst protection. Serverless instances do not share memory;
// configure a shared edge/KV limiter for a strict global quota.
const requests = new Map<string, { start: number; count: number }>();
let activeRenders = 0;

function requestKey(request: Request): string {
  const ip = request.headers.get("x-vercel-forwarded-for") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") || "unknown";
  return ip.slice(0, 100);
}
function isRateLimited(request: Request): boolean {
  const key = requestKey(request);
  const now = Date.now();
  const current = requests.get(key);
  if (!current || now - current.start >= WINDOW_MS) {
    requests.set(key, { start: now, count: 1 });
    if (requests.size > 2_000) {
      for (const [entry, value] of requests) if (now - value.start >= WINDOW_MS) requests.delete(entry);
    }
    return false;
  }
  current.count += 1;
  return current.count > MAX_REQUESTS_PER_WINDOW;
}
async function readBoundedJson(request: Request): Promise<unknown> {
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_BODY_BYTES) throw new Error("BODY_TOO_LARGE");
  if (!request.body) throw new Error("INVALID_BODY");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      total += part.value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new Error("BODY_TOO_LARGE");
      }
      chunks.push(part.value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return JSON.parse(new TextDecoder().decode(bytes));
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.toLowerCase().split(";")[0] !== "application/json") {
    return Response.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }
  if (isRateLimited(request)) {
    return Response.json({ error: "Too many PDF requests. Please wait a minute and try again." }, {
      status: 429, headers: { "Retry-After": "60", "Cache-Control": "no-store" },
    });
  }
  if (activeRenders >= MAX_CONCURRENT_RENDERS) {
    return Response.json({ error: "PDF service is busy. Please try again shortly." }, {
      status: 503, headers: { "Retry-After": "10", "Cache-Control": "no-store" },
    });
  }
  let data: CVData;
  try {
    data = sanitizeCVData(await readBoundedJson(request));
  } catch (error) {
    const tooLarge = error instanceof Error && error.message === "BODY_TOO_LARGE";
    return Response.json({ error: tooLarge ? "CV data is too large. Reduce photo or content size." : "Invalid CV data." }, {
      status: tooLarge ? 413 : 400,
    });
  }
  if (activeRenders >= MAX_CONCURRENT_RENDERS) {
    return Response.json({ error: "PDF service is busy. Please try again shortly." }, {
      status: 503, headers: { "Retry-After": "10", "Cache-Control": "no-store" },
    });
  }
  activeRenders += 1;
  try {
    const buffer = await renderToBuffer(CVDocument({ data }));
    const filename = pdfFilename(data);
    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=\"" + filename + "\"; filename*=UTF-8''" + encodeURIComponent(filename),
        "Content-Length": String(buffer.length),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("[api/pdf] generation failed", error);
    return Response.json({ error: "Could not generate the PDF." }, { status: 500 });
  } finally {
    activeRenders -= 1;
  }
}
