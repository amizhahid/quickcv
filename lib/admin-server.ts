// Server-only: imported solely by app/api/admin/route.ts (node:crypto
// keeps it out of client bundles).
import { createHmac } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-side admin gate for /api/admin.
 *
 * Defense in depth, in order:
 *  1. Rate limit by IP (Upstash) — slows token probing. Fail-OPEN with a
 *     server log when Upstash is unconfigured/erroring: fail-closed locked
 *     the owner out (404) whenever the limiter hiccuped, and JWT +
 *     allowlist + RLS below still gate every request.
 *  2. Supabase JWT verified server-side via auth.getUser(token), which
 *     validates the signature/expiry against the Supabase Auth server.
 *     The client-side email check in lib/admin.ts is only UI gating.
 *  3. Email allowlist from ADMIN_EMAILS env (comma-separated). Falls back
 *     to the two owner addresses so a missing env var cannot lock the
 *     owner out or widen access; set ADMIN_EMAILS in Vercel to override.
 *  4. Optional session age cap: if ADMIN_SESSION_MAX_HOURS is set (>0),
 *     the JWT `auth_time` claim (initial sign-in) must be younger than
 *     that. Unset = no cap (the old 24h default locked the owner out of
 *     a long-lived Google session). Set a session timeout in Supabase
 *     Dashboard -> Authentication -> Sessions for a hard cap instead.
 *  5. All DB writes run with the caller's JWT, so Postgres RLS
 *     (is_quickcv_admin()) is the final enforcement. No service-role key
 *     is used or needed; never add one for this panel.
 */

const DEFAULT_ADMIN_EMAILS = ["zhahid.zuman@gmail.com", "admin@quickcv.cv"];
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_PER_WINDOW = 60; // admin UI bursts (load + save) stay well under
const RATE_TTL_SECONDS = 65;

export function adminEmails(): string[] {
  const raw = process.env.ADMIN_EMAILS?.trim();
  if (!raw) return DEFAULT_ADMIN_EMAILS;
  const list = raw.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
  return list.length ? list : DEFAULT_ADMIN_EMAILS;
}

/** Null = no session-age cap (default). Only cap when explicitly set. */
function sessionMaxMs(): number | null {
  const hours = Number(process.env.ADMIN_SESSION_MAX_HOURS);
  return Number.isFinite(hours) && hours > 0 ? hours * 3_600_000 : null;
}

const RATE_SCRIPT = [
  "local count = redis.call('INCR', KEYS[1])",
  "if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end",
  "return count",
].join("\n");

/** Same Upstash pairs as lib/pdf-rate-limit.ts, but caller fails open. */
async function isAdminRateLimited(request: Request): Promise<boolean> {
  const candidates: [string | undefined, string | undefined][] = [
    [process.env.KV_REST_API_URL, process.env.KV_REST_API_TOKEN],
    [process.env.UPSTASH_REDIS_REST_URL, process.env.UPSTASH_REDIS_REST_TOKEN],
  ];
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!ip || ip.length > 128) throw new Error("Trusted client IP is unavailable.");
  const window = Math.floor(Date.now() / RATE_WINDOW_MS);
  let lastError: Error | null = null;
  let configured = false;
  for (const [rawUrl, rawToken] of candidates) {
    const url = rawUrl?.trim().replace(/\/$/, "");
    const token = rawToken?.trim();
    if (!url || !token) continue;
    try {
      if (new URL(url).protocol !== "https:") continue;
    } catch {
      continue;
    }
    configured = true;
    const ipHash = createHmac("sha256", token).update(ip).digest("hex");
    const response = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(["EVAL", RATE_SCRIPT, "1", `quickcv:admin:${ipHash}:${window}`, String(RATE_TTL_SECONDS)]),
      cache: "no-store",
      signal: AbortSignal.timeout(2_500),
    });
    if (response.status === 401 || response.status === 403) {
      lastError = new Error(`Upstash rate limiter returned HTTP ${response.status}.`);
      continue;
    }
    if (!response.ok) throw new Error(`Upstash rate limiter returned HTTP ${response.status}.`);
    const payload: unknown = await response.json();
    const count = Number((payload as { result?: unknown })?.result);
    if (!Number.isSafeInteger(count) || count < 1) throw new Error("Upstash returned an invalid count.");
    return count > RATE_MAX_PER_WINDOW;
  }
  if (!configured) throw new Error("Admin rate limiting is not configured.");
  throw lastError ?? new Error("Admin rate limiting is not configured.");
}

export type AdminAuth =
  | { ok: true; email: string; db: SupabaseClient }
  | { ok: false; status: number; error: string };

function jwtClaim(token: string, claim: string): number | null {
  try {
    const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString("utf8"));
    const value = payload?.[claim];
    return typeof value === "number" ? value : null;
  } catch {
    return null;
  }
}

export async function requireAdmin(request: Request): Promise<AdminAuth> {
  try {
    if (await isAdminRateLimited(request)) {
      return { ok: false, status: 429, error: "Too many requests. Wait a minute and retry." };
    }
  } catch (e) {
    // Fail open (logged): a missing/erroring Upstash must not lock the
    // owner out; JWT verification + allowlist + RLS still apply below.
    console.error(`[admin] rate limiter unavailable, proceeding: ${e instanceof Error ? e.message : e}`);
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return { ok: false, status: 503, error: "Supabase is not configured." };

  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token || token.length > 4096) return { ok: false, status: 401, error: "Sign in required." };

  const db = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
  const { data, error } = await db.auth.getUser(token);
  const email = data?.user?.email?.toLowerCase();
  if (error || !email) return { ok: false, status: 401, error: "Invalid or expired session. Sign in again." };
  // OAuth (Google) users may carry verification in metadata instead of
  // email_confirmed_at depending on how the account was created/linked.
  const meta = data.user.user_metadata ?? {};
  const provider = data.user.app_metadata?.provider;
  const emailVerified = Boolean(
    data.user.email_confirmed_at || data.user.confirmed_at ||
    meta.email_verified === true || provider === "google",
  );
  if (!emailVerified) return { ok: false, status: 403, error: "Email not verified." };
  if (!adminEmails().includes(email)) {
    console.warn(`[admin] denied non-admin ${email}`);
    return { ok: false, status: 403, error: "Not an admin account." };
  }
  // auth_time is trustworthy here: getUser() already validated this token.
  const authTime = jwtClaim(token, "auth_time");
  const maxMs = sessionMaxMs();
  if (authTime && maxMs !== null && Date.now() - authTime * 1000 > maxMs) {
    return { ok: false, status: 401, error: "Admin session expired. Sign out and sign in again." };
  }
  return { ok: true, email, db };
}

/** Best-effort audit row (admin_audit_log; see migration-admin-audit.sql).
 * Never blocks the write it records — a missing migration must not break
 * the panel — but failures are logged server-side. */
export async function auditAdmin(
  db: SupabaseClient,
  email: string,
  action: string,
  detail: Record<string, unknown>,
  request: Request,
): Promise<void> {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const { error } = await db.from("admin_audit_log").insert({
    actor_email: email,
    action,
    detail,
    ip: ip.slice(0, 128),
  });
  if (error) console.error(`[admin] audit insert failed (${action}): ${error.message}`);
}
