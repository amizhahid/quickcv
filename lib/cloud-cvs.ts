import { supabase } from "@/lib/supabase";
import type { CVData } from "@/lib/cv";

export interface SavedCVRow {
  id: string;
  user_id: string;
  slug: string;
  title: string;
  template: string;
  accent: string;
  data: CVData;
  is_public: boolean;
  views?: number;
  created_at: string;
  updated_at: string;
}

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // strip accents (é -> e)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function requireClient() {
  if (!supabase) throw new Error("Cloud accounts are not set up yet (Supabase env vars missing).");
  return supabase;
}

function friendlyError(error: { code?: string; message: string }): Error {
  if (error.code === "23505") {
    return new Error("That short link (slug) is already taken — try adding numbers or your job title.");
  }
  return new Error(error.message);
}

/** Save (insert) a new cloud CV for a signed-in user. */
export async function saveCVToCloud(params: {
  userId: string;
  slug: string;
  title: string;
  data: CVData;
  isPublic?: boolean;
}): Promise<SavedCVRow> {
  const db = requireClient();
  const { data, error } = await db
    .from("cvs")
    .insert({
      user_id: params.userId,
      slug: params.slug,
      title: params.title,
      template: params.data.template,
      accent: params.data.accent,
      data: params.data,
      is_public: params.isPublic ?? false,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();
  if (error) throw friendlyError(error);
  return data as SavedCVRow;
}

/** Update an existing cloud CV (owner only, enforced by RLS). */
export async function updateCVInCloud(params: {
  id: string;
  title: string;
  data: CVData;
  isPublic?: boolean;
}): Promise<void> {
  const db = requireClient();
  const patch: Record<string, unknown> = {
    title: params.title,
    template: params.data.template,
    accent: params.data.accent,
    data: params.data,
    updated_at: new Date().toISOString(),
  };
  if (typeof params.isPublic === "boolean") patch.is_public = params.isPublic;
  const { error } = await db.from("cvs").update(patch).eq("id", params.id);
  if (error) throw friendlyError(error);
}

/** Rename a CV and/or change its short-link slug (owner only, RLS + unique constraint). */
export async function updateCVMetadata(params: { id: string; title?: string; slug?: string }): Promise<void> {
  const db = requireClient();
  const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (params.title !== undefined) patch.title = params.title;
  if (params.slug !== undefined) patch.slug = params.slug;
  const { error } = await db.from("cvs").update(patch).eq("id", params.id);
  if (error) throw friendlyError(error);
}

/** Toggle a CV between public (anyone with the link) and private (owner only). */
export async function setCVVisibility(id: string, isPublic: boolean): Promise<void> {
  const db = requireClient();
  const { error } = await db
    .from("cvs")
    .update({ is_public: isPublic, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw friendlyError(error);
}

/** Public fetch by short slug (RLS allows public rows + owner's own rows). */
export async function getCVBySlug(slug: string): Promise<SavedCVRow | null> {
  const db = requireClient();
  const { data, error } = await db.from("cvs").select("*").eq("slug", slug).maybeSingle();
  if (error) throw friendlyError(error);
  return (data as SavedCVRow) ?? null;
}

/**
 * Count one view of a public CV via the increment_cv_views RPC.
 * Fire-and-forget: failures (e.g. migration not yet applied) are ignored
 * so viewing a CV never breaks.
 */
export async function incrementCVViews(slug: string): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.rpc("increment_cv_views", { p_slug: slug });
  } catch {
    /* migration pending or offline — ignore */
  }
}

/** All cloud CVs owned by the signed-in user, newest first. */
export async function listUserCVs(userId: string): Promise<SavedCVRow[]> {
  const db = requireClient();
  const { data, error } = await db
    .from("cvs")
    .select("*")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });
  if (error) throw friendlyError(error);
  return (data as SavedCVRow[]) ?? [];
}

export async function deleteCV(id: string): Promise<void> {
  const db = requireClient();
  const { error } = await db.from("cvs").delete().eq("id", id);
  if (error) throw friendlyError(error);
}
