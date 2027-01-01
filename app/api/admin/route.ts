import { NextResponse } from "next/server";
import { auditAdmin, requireAdmin } from "@/lib/admin-server";

/**
 * Admin API — the only write path for circulars/site_settings from the UI.
 * Every request: IP rate limit -> Supabase JWT verified server-side ->
 * ADMIN_EMAILS allowlist -> session-age cap -> write with caller's JWT so
 * Postgres RLS remains final enforcement (no service-role key). See
 * lib/admin-server.ts. Responses are never cached and never indexed.
 */

const HEADERS = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
const CATEGORIES = ["bcs", "bank", "govt", "teacher", "other"];
const FEATURE_KEYS = ["ai_writer", "share_links", "cover_letter", "photo_resizer", "circulars_page"];
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function fail(status: number, error: string) {
  return NextResponse.json({ error }, { status, headers: HEADERS });
}

function str(value: unknown, max: number): string | null {
  return typeof value === "string" && value.length <= max ? value : null;
}

function httpUrl(value: unknown, max: number): string | null {
  const v = str(value, max);
  if (v === null) return null;
  if (v === "") return v;
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:" ? v : null;
  } catch {
    return null;
  }
}

function circularInput(body: Record<string, unknown>) {
  const title = str(body.title, 300)?.trim();
  const organization = str(body.organization, 200);
  const category = str(body.category, 20);
  const vacancy = str(body.vacancy, 200);
  const description = str(body.description, 5000);
  const apply_url = httpUrl(body.apply_url, 2000);
  const source_url = httpUrl(body.source_url, 2000);
  const deadline =
    body.deadline === null || body.deadline === ""
      ? null
      : typeof body.deadline === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.deadline)
        ? body.deadline
        : undefined;
  if (
    !title || organization === null || !category || !CATEGORIES.includes(category) ||
    vacancy === null || description === null || apply_url === null || source_url === null ||
    deadline === undefined || typeof body.is_published !== "boolean"
  ) {
    return null;
  }
  return {
    title, organization, category, deadline, vacancy,
    apply_url, source_url, description, is_published: body.is_published,
  };
}

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return fail(auth.status, auth.error);
  // Verify-only probe for the /admin gate: auth success must not depend
  // on circulars/settings queries (a table/RLS error there hid the
  // panel from the owner as a 404).
  if (new URL(request.url).searchParams.get("verify") === "1") {
    return NextResponse.json({ email: auth.email }, { headers: HEADERS });
  }
  const [circulars, settings, audit] = await Promise.all([
    auth.db.from("circulars").select("*")
      .order("deadline", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false }),
    auth.db.from("site_settings").select("banner_enabled,banner_text,banner_url,features").eq("id", 1).maybeSingle(),
    auth.db.from("admin_audit_log").select("id,actor_email,action,detail,created_at")
      .order("created_at", { ascending: false }).limit(20),
  ]);
  if (circulars.error) return fail(502, circulars.error.message);
  if (settings.error) return fail(502, settings.error.message);
  return NextResponse.json(
    {
      email: auth.email,
      circulars: circulars.data ?? [],
      settings: settings.data ?? { banner_enabled: false, banner_text: "", banner_url: "", features: {} },
      // Audit table may not exist until migration-admin-audit.sql runs.
      audit: audit.error ? [] : (audit.data ?? []),
    },
    { headers: HEADERS },
  );
}

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return fail(auth.status, auth.error);

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return fail(400, "Invalid JSON.");
  }
  const action = body.action;

  if (action === "create_circular" || action === "update_circular") {
    const input = circularInput(body.input as Record<string, unknown> ?? {});
    if (!input) return fail(400, "Invalid circular fields.");
    if (action === "create_circular") {
      const { data, error } = await auth.db.from("circulars").insert(input).select().single();
      if (error) return fail(502, error.message);
      await auditAdmin(auth.db, auth.email, action, { id: data.id, title: input.title }, request);
      return NextResponse.json({ circular: data }, { headers: HEADERS });
    }
    const id = typeof body.id === "string" && UUID_RE.test(body.id) ? body.id : null;
    if (!id) return fail(400, "Invalid circular id.");
    const { data, error } = await auth.db.from("circulars")
      .update({ ...input, updated_at: new Date().toISOString() }).eq("id", id).select().single();
    if (error) return fail(502, error.message);
    await auditAdmin(auth.db, auth.email, action, { id, title: input.title }, request);
    return NextResponse.json({ circular: data }, { headers: HEADERS });
  }

  if (action === "delete_circular") {
    const id = typeof body.id === "string" && UUID_RE.test(body.id) ? body.id : null;
    if (!id) return fail(400, "Invalid circular id.");
    const { error } = await auth.db.from("circulars").delete().eq("id", id);
    if (error) return fail(502, error.message);
    await auditAdmin(auth.db, auth.email, action, { id }, request);
    return NextResponse.json({ ok: true }, { headers: HEADERS });
  }

  if (action === "save_settings") {
    const s = (body.settings ?? {}) as Record<string, unknown>;
    const banner_text = str(s.banner_text, 300);
    const bannerRaw = str(s.banner_url, 2000);
    const banner_url =
      bannerRaw === "" || (bannerRaw !== null && bannerRaw.startsWith("/") && !bannerRaw.startsWith("//"))
        ? bannerRaw
        : httpUrl(s.banner_url, 2000);
    const featuresIn = (s.features ?? {}) as Record<string, unknown>;
    const features: Record<string, boolean> = {};
    for (const key of FEATURE_KEYS) {
      if (key in featuresIn) {
        if (typeof featuresIn[key] !== "boolean") return fail(400, "Invalid feature toggle.");
        features[key] = featuresIn[key] as boolean;
      }
    }
    if (typeof s.banner_enabled !== "boolean" || banner_text === null || banner_url === null) {
      return fail(400, "Invalid settings fields.");
    }
    const { error } = await auth.db.from("site_settings").upsert({
      id: 1, banner_enabled: s.banner_enabled, banner_text, banner_url, features,
      updated_at: new Date().toISOString(),
    });
    if (error) return fail(502, error.message);
    await auditAdmin(auth.db, auth.email, action, { banner_enabled: s.banner_enabled, features }, request);
    return NextResponse.json({ ok: true }, { headers: HEADERS });
  }

  return fail(400, "Unknown action.");
}
