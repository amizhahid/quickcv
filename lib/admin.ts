import { supabase } from "@/lib/supabase";

/** Emails allowed into /admin. Must match is_quickcv_admin() in
 * supabase/migration-circulars.sql — RLS is the real enforcement,
 * this list only gates the UI. */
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

function requireClient() {
  if (!supabase) throw new Error("Supabase is not configured (env vars missing).");
  return supabase;
}

/** True when the error looks like the migration has not been run yet. */
export function isMissingTableError(error: unknown): boolean {
  const e = error as { code?: string; message?: string } | null;
  return Boolean(
    e &&
      (e.code === "42P01" ||
        e.code === "PGRST205" ||
        /relation .* does not exist|Could not find the table/i.test(e.message ?? "")),
  );
}

export async function listCirculars(): Promise<Circular[]> {
  const db = requireClient();
  const { data, error } = await db
    .from("circulars")
    .select("*")
    .order("deadline", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Circular[];
}

export async function createCircular(input: CircularInput): Promise<Circular> {
  const db = requireClient();
  const { data, error } = await db.from("circulars").insert(input).select().single();
  if (error) throw error;
  return data as Circular;
}

export async function updateCircular(id: string, input: CircularInput): Promise<Circular> {
  const db = requireClient();
  const { data, error } = await db
    .from("circulars")
    .update({ ...input, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data as Circular;
}

export async function deleteCircular(id: string): Promise<void> {
  const db = requireClient();
  const { error } = await db.from("circulars").delete().eq("id", id);
  if (error) throw error;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const db = requireClient();
  const { data, error } = await db
    .from("site_settings")
    .select("banner_enabled,banner_text,banner_url,features")
    .eq("id", 1)
    .maybeSingle();
  if (error) throw error;
  return { ...DEFAULT_SETTINGS, ...(data ?? {}) } as SiteSettings;
}

export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  const db = requireClient();
  const { error } = await db.from("site_settings").upsert({
    id: 1,
    ...settings,
    updated_at: new Date().toISOString(),
  });
  if (error) throw error;
}
