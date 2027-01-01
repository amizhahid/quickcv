import { checkAiRateLimit } from "@/lib/ai-rate-limit";
import { generateAiText, isAiConfigured, sanitizeAiWriteRequest } from "@/lib/ai-writer";

const MAX_BODY_BYTES = 20_000;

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

export async function GET() {
  return Response.json({ enabled: isAiConfigured() }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (!isAiConfigured()) {
    return Response.json({ error: "AI writer is not configured.", code: "not_configured" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }

  if (request.headers.get("content-type")?.toLowerCase().split(";")[0] !== "application/json") {
    return Response.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }

  try {
    const limit = await checkAiRateLimit(request);
    if (limit.limited) {
      return Response.json(
        { error: "Daily AI limit reached. Please try again tomorrow.", code: "rate_limited" },
        { status: 429, headers: { "Retry-After": "3600", "Cache-Control": "no-store" } },
      );
    }
  } catch (error) {
    console.error("[api/ai/write] rate limiter unavailable", error);
    return Response.json(
      { error: "AI service is temporarily unavailable. Please try again shortly.", code: "unavailable" },
      { status: 503, headers: { "Retry-After": "10", "Cache-Control": "no-store" } },
    );
  }

  let input: ReturnType<typeof sanitizeAiWriteRequest>;
  try {
    input = sanitizeAiWriteRequest(await readBoundedJson(request));
  } catch (error) {
    const tooLarge = error instanceof Error && error.message === "BODY_TOO_LARGE";
    return Response.json(
      { error: tooLarge ? "Request is too large." : "Invalid request." },
      { status: tooLarge ? 413 : 400 },
    );
  }

  if (!input) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  try {
    const text = await generateAiText(input);
    return Response.json({ text }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const status = (error as { status?: number })?.status;
    const message = error instanceof Error ? error.message : String(error);
    if (status === 429) {
      return Response.json(
        { error: "Daily AI limit reached. Please try again tomorrow.", code: "rate_limited" },
        { status: 429, headers: { "Retry-After": "3600", "Cache-Control": "no-store" } },
      );
    }
    if (status === 401 || status === 403) {
      console.error("[api/ai/write] provider auth failed", { status, message });
      return Response.json(
        { error: "AI provider authentication failed. Check AI_API_KEY.", code: "auth_error" },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }
    if (status === 404) {
      console.error("[api/ai/write] provider/model not found", { status, message });
      return Response.json(
        { error: "AI model or endpoint not found. Check AI_BASE_URL/AI_MODEL.", code: "model_error" },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }
    console.error("[api/ai/write] generation failed", { status, message });
    return Response.json(
      { error: "Could not generate AI text. Please try again.", code: "ai_error" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
