import { renderToBuffer } from "@react-pdf/renderer";
import CVDocument from "@/lib/pdf/CVDocument";
import { pdfFilename } from "@/lib/download-pdf";
import { isPdfRateLimited } from "@/lib/pdf-rate-limit";
import { sanitizeCVData, type CVData } from "@/lib/cv";
import { registerBengaliFonts, pdfFontFamily } from "@/lib/pdf/fonts";

const MAX_BODY_BYTES = 1_000_000;
const MAX_CONCURRENT_RENDERS = 3;
let activeRenders = 0;

/** Concatenate all user-entered text from CV data for Bengali script detection. */
function allTextFromData(data: CVData): string {
  const parts: string[] = [
    data.fullName,
    data.title,
    data.email,
    data.phone,
    data.location,
    data.website,
    data.summary,
    ...data.skills,
    ...data.languages,
    ...data.experience.map((e) => `${e.role} ${e.company} ${e.start} ${e.end} ${e.description}`),
    ...data.education.map((e) => `${e.school} ${e.degree} ${e.field} ${e.start} ${e.end} ${e.description}`),
    ...data.projects.map((p) => `${p.name} ${p.link} ${p.description}`),
  ];
  return parts.join(" ");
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
    // Fail closed: do not run the expensive PDF renderer without the shared limiter.
    console.error("[api/pdf] shared rate limiter unavailable", error);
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

  let data: CVData;
  try {
    data = sanitizeCVData(await readBoundedJson(request));
  } catch (error) {
    const tooLarge = error instanceof Error && error.message === "BODY_TOO_LARGE";
    return Response.json(
      { error: tooLarge ? "CV data is too large. Reduce photo or content size." : "Invalid CV data." },
      { status: tooLarge ? 413 : 400 },
    );
  }

  activeRenders += 1;
  try {
    // Detect Bengali script in CV content and register the Bengali font if needed.
    const ff = pdfFontFamily(allTextFromData(data));
    if (ff !== "Helvetica") {
      registerBengaliFonts();
    }
    const buffer = await renderToBuffer(CVDocument({ data, fontFamily: ff }));
    const filename = pdfFilename(data);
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
    console.error("[api/pdf] generation failed", error);
    return Response.json({ error: "Could not generate the PDF." }, { status: 500 });
  } finally {
    activeRenders -= 1;
  }
}
