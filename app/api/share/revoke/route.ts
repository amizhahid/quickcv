import { getServerSupabase } from "@/lib/supabase";
import { hashRevokeToken, isValidGuestShareId } from "@/lib/guest-share";

const MAX_BODY_BYTES = 4_000;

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

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.toLowerCase().split(";")[0] !== "application/json") {
    return Response.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }
  let body: unknown;
  try { body = await readBoundedJson(request); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  const raw = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const id = typeof raw.id === "string" ? raw.id.trim() : "";
  const revokeToken = typeof raw.revokeToken === "string" ? raw.revokeToken : "";
  if (!isValidGuestShareId(id) || !revokeToken || revokeToken.length > 200) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  try {
    const db = getServerSupabase();
    const { data, error } = await db.rpc("revoke_guest_share", { p_id: id, p_revoke_token_hash: hashRevokeToken(revokeToken) });
    if (error) throw error;
    return Response.json({ revoked: Boolean(data) }, { status: 200, headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[api/share/revoke] failed", error);
    return Response.json({ error: "Could not revoke share link." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
