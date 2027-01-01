import { getServerSupabase } from "@/lib/supabase";
import { sanitizeCVData } from "@/lib/cv";
import { computeExpiresAt, createRevokeToken, hashRevokeToken, isAllowedExpiryDays, isValidGuestShareId } from "@/lib/guest-share";

const MAX_BODY_BYTES = 220_000;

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
      if (total > MAX_BODY_BYTES) { await reader.cancel(); throw new Error("BODY_TOO_LARGE"); }
      chunks.push(part.value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return JSON.parse(new TextDecoder().decode(bytes));
}

export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("id")?.trim();
  if (!isValidGuestShareId(id)) {
    return Response.json({ status: "not_found" }, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  try {
    const db = getServerSupabase();
    const { data, error } = await db.rpc("get_guest_share", { p_id: id });
    if (error) throw error;
    const result = (data ?? { status: "not_found" }) as { status: string; payload?: unknown; expires_at?: string | null };
    const code = result.status === "ok" ? 200 : 404;
    return Response.json(result, { status: code, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[api/share] get failed", error);
    return Response.json({ status: "error" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.toLowerCase().split(";")[0] !== "application/json") {
    return Response.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }
  let body: unknown;
  try { body = await readBoundedJson(request); } catch (error) {
    const tooLarge = error instanceof Error && error.message === "BODY_TOO_LARGE";
    return Response.json({ error: tooLarge ? "Request is too large." : "Invalid request." }, { status: tooLarge ? 413 : 400 });
  }

  const raw = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const expiresInDays = raw.expiresInDays ?? null;
  if (!isAllowedExpiryDays(expiresInDays)) {
    return Response.json({ error: "Invalid expiry." }, { status: 400 });
  }
  const payload = sanitizeCVData(raw.data);
  const safePayload = { ...payload, photo: "" }; // photo excluded from guest links
  const revokeToken = createRevokeToken();
  const expiresAt = computeExpiresAt(expiresInDays === null || expiresInDays === undefined ? null : (Number(expiresInDays) as 7 | 30 | 90));

  try {
    const db = getServerSupabase();
    const { data, error } = await db.rpc("create_guest_share", {
      p_payload: safePayload,
      p_expires_at: expiresAt,
      p_revoke_token_hash: hashRevokeToken(revokeToken),
    });
    if (error) throw error;
    return Response.json({ id: data, revokeToken, expiresAt }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[api/share] create failed", error);
    return Response.json({ error: "Could not create share link." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
