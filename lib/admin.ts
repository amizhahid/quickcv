import { supabase } from "@/lib/supabase";

/** UI gate only. Real enforcement is server-side: /api/admin verifies the
 * Supabase JWT, checks the ADMIN_EMAILS env allowlist, rate-limits, and
 * writes with the caller's JWT so Postgres RLS (is_quickcv_admin()) is the
 * final check. Keep this list in sync for correct UI, not for security. */
export const ADMIN_EMAILS = ["zhahid.zuman@gmail.com", "admin@quickcv.cv"];

export function isAdminEmail(email: string | null | undefined): boolean {
  return Boolean(email && ADMIN_EMAILS.includes(email.toLowerCase()));
}

export type CircularCategory = "bcs" | "bank" | "govt" | "teacher" | "other";

export interface Circular {
  id: string;
  title: string;
  organization: string;
  category: CircularCategory;
  deadline: string | null;
  vacancy: string;
  apply_url: string;
  source_url: string;
  description: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export type CircularInput = Omit<Circular, "id" | "created_at" | "updated_at">;

export const FEATURE_KEYS = [
  { key: "ai_writer", label: "AI writer" },
  { key: "share_links", label: "QR share links" },
  { key: "cover_letter", label: "Cover letter maker" },
  { key: "photo_resizer", label: "Photo resizer" },
  { key: "circulars_page", label: "Circulars page" },
] as const;

export type FeatureKey = (typeof FEATURE_KEYS)[number]["key"];

export interface SiteSettings {
  banner_enabled: boolean;
  banner_text: string;
  banner_url: string;
  features: Partial<Record<FeatureKey, boolean>>;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  banner_enabled: false,
  banner_text: "",
  banner_url: "",
  features: {},
};

/** True when the error looks like a migration has not been run yet. */
export function isMissingTableError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : "";
  return /relation .* does not exist|Could not find the table|42P01|PGRST205/i.test(msg);
}

/** Fresh access token: refresh first if expired / expiring within 60s,
 * so the server never sees a stale cached token from getSession(). */
async function freshToken(forceRefresh = false): Promise<string> {
  if (!supabase) throw new Error("Supabase is not configured (env vars missing).");
  const { data } = await supabase.auth.getSession();
  const session = data.session;
  if (!session) throw new Error("Session expired. Sign in again.");
  const expiresSoon = !session.expires_at || session.expires_at * 1000 - Date.now() < 60_000;
  if (forceRefresh || expiresSoon) {
    const { data: refreshed, error } = await supabase.auth.refreshSession();
    if (!error && refreshed.session?.access_token) return refreshed.session.access_token;
    if (forceRefresh) throw new Error("Session expired. Sign in again.");
  }
  return session.access_token;
}

async function adminFetch(init?: RequestInit, path = "/api/admin"): Promise<Record<string, unknown>> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const token = await freshToken(attempt > 0);
    const res = await fetch(path, {
      ...init,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(init?.body ? { "Content-Type": "application/json" } : {}),
      },
      cache: "no-store",
    });
    const payload = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (res.ok) return payload;
    // One retry with a forced refresh on auth failure (stale token race).
    if (res.status === 401 && attempt === 0) continue;
    const msg = typeof payload.error === "string" ? payload.error : "Admin API error.";
    throw new Error(`${msg} (HTTP ${res.status})`);
  }
  throw new Error("Session expired. Sign in again.");
}

function post(body: Record<string, unknown>): Promise<Record<string, unknown>> {
  return adminFetch({ method: "POST", body: JSON.stringify(body) });
}

/** Server-verified admin check (JWT + allowlist). Verify-only endpoint,
 * independent of circulars/settings data loading. */
export async function verifyAdmin(): Promise<string> {
  const payload = await adminFetch(undefined, "/api/admin?verify=1");
  return String(payload.email ?? "");
}

export async function listCirculars(): Promise<Circular[]> {
  const payload = await adminFetch();
  return (payload.circulars ?? []) as Circular[];
}

export async function createCircular(input: CircularInput): Promise<Circular> {
  const payload = await post({ action: "create_circular", input });
  return payload.circular as Circular;
}

export async function updateCircular(id: string, input: CircularInput): Promise<Circular> {
  const payload = await post({ action: "update_circular", id, input });
  return payload.circular as Circular;
}

export async function deleteCircular(id: string): Promise<void> {
  await post({ action: "delete_circular", id });
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const payload = await adminFetch();
  return { ...DEFAULT_SETTINGS, ...((payload.settings ?? {}) as Partial<SiteSettings>) };
}

export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  await post({ action: "save_settings", settings });
}
