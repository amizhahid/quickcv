import { renderToBuffer } from "@react-pdf/renderer";
import CoverLetterDocument from "@/lib/pdf/CoverLetterDocument";
import { isPdfRateLimited } from "@/lib/pdf-rate-limit";
import { coverLetterFilename, coverLetterNeedsBengali, sanitizeCoverLetter } from "@/lib/cover-letter";
import { registerPdfFonts } from "@/lib/pdf/fonts";
import { renderWithLogicalText } from "@/lib/pdf/actual-text";

const MAX_BODY_BYTES = 200_000;
const MAX_CONCURRENT_RENDERS = 3;
let activeRenders = 0;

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
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.toLowerCase().split(";")[0] !== "application/json") {
    return Response.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }
  try {
    if (await isPdfRateLimited(request)) {
      return Response.json(
        { error: "Too many PDF requests. Please wait a minute and try again." },
        { status: 429, headers: { "Retry-After": "60", "Cache-Control": "no-store" } },
      );
    }
  } catch (error) {
    console.error("[api/cover-letter/pdf] shared rate limiter unavailable", error);
    return Response.json(
      { error: "PDF service is temporarily unavailable. Please try again shortly." },
      { status: 503, headers: { "Retry-After": "10", "Cache-Control": "no-store" } },
    );
  }
  if (activeRenders >= MAX_CONCURRENT_RENDERS) {
    return Response.json(
      { error: "PDF service is busy. Please try again shortly." },
      { status: 503, headers: { "Retry-After": "10", "Cache-Control": "no-store" } },
    );
  }
  let data;
  try {
    data = sanitizeCoverLetter(await readBoundedJson(request));
  } catch (error) {
    const tooLarge = error instanceof Error && error.message === "BODY_TOO_LARGE";
    return Response.json({ error: tooLarge ? "Cover letter data is too large." : "Invalid cover letter data." }, { status: tooLarge ? 413 : 400 });
  }
  activeRenders += 1;
  try {
    let buffer: Buffer;
    if (coverLetterNeedsBengali(data)) {
      await registerPdfFonts();
      buffer = await renderWithLogicalText(() => renderToBuffer(CoverLetterDocument({ data })));
    } else {
      buffer = await renderToBuffer(CoverLetterDocument({ data }));
    }
    const filename = coverLetterFilename(data);
    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
        "Content-Length": String(buffer.length),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("[api/cover-letter/pdf] generation failed", error);
    return Response.json({ error: "Could not generate the cover letter PDF." }, { status: 500 });
  } finally {
    activeRenders -= 1;
  }
}
