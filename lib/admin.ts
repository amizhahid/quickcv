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

async function adminFetch(init?: RequestInit): Promise<Record<string, unknown>> {
  if (!supabase) throw new Error("Supabase is not configured (env vars missing).");
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error("Session expired. Sign in again.");
  const res = await fetch("/api/admin", {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
    },
    cache: "no-store",
  });
  const payload = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) throw new Error(typeof payload.error === "string" ? payload.error : `Admin API error (${res.status}).`);
  return payload;
}

function post(body: Record<string, unknown>): Promise<Record<string, unknown>> {
  return adminFetch({ method: "POST", body: JSON.stringify(body) });
}

/** Server-verified admin check (JWT + allowlist + session age). */
export async function verifyAdmin(): Promise<string> {
  const payload = await adminFetch();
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
