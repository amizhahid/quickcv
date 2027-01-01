"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { BarChart3, Loader2, Megaphone, Newspaper, Pencil, Plus, ShieldAlert, ToggleLeft, Trash2 } from "lucide-react";
import { signOut, useUser } from "@/components/useUser";
import { isSupabaseConfigured } from "@/lib/supabase-config";
import {
  DEFAULT_SETTINGS,
  FEATURE_KEYS,
  createCircular,
  deleteCircular,
  getSiteSettings,
  isAdminEmail,
  isMissingTableError,
  listCirculars,
  saveSiteSettings,
  updateCircular,
  verifyAdmin,
  type Circular,
  type CircularCategory,
  type CircularInput,
  type SiteSettings,
} from "@/lib/admin";

const EMPTY_FORM: CircularInput = {
  title: "",
  organization: "",
  category: "govt",
  deadline: null,
  vacancy: "",
  apply_url: "",
  source_url: "",
  description: "",
  is_published: true,
};

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-900 sm:text-sm";
const labelCls = "block text-xs font-semibold uppercase tracking-wide text-slate-500";

function errText(e: unknown): string {
  if (isMissingTableError(e)) {
    return "Tables not found — run supabase/migration-circulars.sql in the Supabase SQL Editor first.";
  }
  return e instanceof Error ? e.message : "Something went wrong.";
}

export default function AdminPage() {
  const { user, loading } = useUser();
  const isAdmin = isAdminEmail(user?.email);
  const [circulars, setCirculars] = useState<Circular[] | null>(null);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [form, setForm] = useState<CircularInput>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const [rows, s] = await Promise.all([listCirculars(), getSiteSettings()]);
      setCirculars(rows);
      setSettings(s);
    } catch (e) {
      setError(errText(e));
      setCirculars([]);
    }
  }, []);

  const [serverVerified, setServerVerified] = useState(false);
  useEffect(() => {
    if (!isAdmin) return;
    // UI email check is not security: /api/admin re-verifies the JWT,
    // allowlist, rate limit and session age server-side on every call.
    verifyAdmin()
      .then(() => { setServerVerified(true); void load(); })
      .catch((e) => setError(errText(e)));
  }, [isAdmin, load]);

  async function submitCircular() {
    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      if (editingId) await updateCircular(editingId, form);
      else await createCircular(form);
      setForm(EMPTY_FORM);
      setEditingId(null);
      setNotice(editingId ? "Circular updated." : "Circular added.");
      await load();
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusy(false);
    }
  }

  async function removeCircular(row: Circular) {
    if (!window.confirm(`Delete "${row.title}"?`)) return;
    try {
      await deleteCircular(row.id);
      setNotice("Circular deleted.");
      await load();
    } catch (e) {
      setError(errText(e));
    }
  }

  async function saveSettings(next: SiteSettings, msg: string) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await saveSiteSettings(next);
      setSettings(next);
      setNotice(msg);
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusy(false);
    }
  }

  const shell = (children: React.ReactNode) => (
    <div className="qc-page">
      <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-6">
        <p className="qc-eyebrow">QuickCV admin</p>
        <h1 className="qc-heading mt-1.5 text-[26px] leading-tight sm:text-4xl">Admin panel</h1>
        {children}
      </main>
    </div>
  );

  if (!isSupabaseConfigured) {
    return shell(
      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
        <h2 className="font-bold">Supabase not configured</h2>
        <p className="mt-1 text-sm">Set the Supabase env vars to use the admin panel.</p>
      </div>,
    );
  }
  if (loading) {
    return shell(
      <p className="mt-10 flex items-center gap-2 text-slate-500">
        <Loader2 size={18} className="animate-spin" /> Loading…
      </p>,
    );
  }
  if (!user) {
    return shell(
      <div className="mt-6 qc-card px-5 py-7 text-center sm:px-8">
        <ShieldAlert className="mx-auto text-indigo-500" size={28} />
        <h2 className="mt-3 text-lg font-bold text-slate-900">Sign in required</h2>
        <p className="mx-auto mt-1 max-w-sm text-sm text-slate-600">
          Sign in with the admin account, then come back to /admin.
        </p>
        <Link
          href="/login"
          className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-500"
        >
          Go to login
        </Link>
      </div>,
    );
  }
  if (!isAdmin) {
    return shell(
      <div className="mt-6 qc-card px-5 py-7 text-center sm:px-8">
        <ShieldAlert className="mx-auto text-rose-500" size={28} />
        <h2 className="mt-3 text-lg font-bold text-slate-900">Not an admin account</h2>
        <p className="mx-auto mt-1 max-w-sm text-sm text-slate-600">
          {user.email} does not have admin access.
        </p>
        <button
          onClick={() => void signOut()}
          className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700"
        >
          Sign out
        </button>
      </div>,
    );
  }

  const published = (circulars ?? []).filter((c) => c.is_published).length;

  return shell(
    <>
      <p className="mt-1.5 text-sm text-slate-600">
        Signed in as {user.email}{serverVerified ? " (server-verified)" : ""} · Admin sessions
        expire 24h after sign-in; sign out when done.{" "}
        <button onClick={() => void signOut()} className="font-medium text-indigo-600 hover:underline">
          Sign out
        </button>{" "}
        ·{" "}
        <Link href="/circulars" className="font-medium text-indigo-600 hover:underline">
          View public circulars page
        </Link>
      </p>
      {error && <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 font-medium text-rose-700">{error}</p>}
      {notice && <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 font-medium text-emerald-700">{notice}</p>}

      {/* Stats (placeholder — wire analytics later) */}
      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <BarChart3 size={19} className="text-indigo-600" /> Stats
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Circulars", value: circulars === null ? "…" : String(circulars.length) },
            { label: "Published", value: circulars === null ? "…" : String(published) },
            { label: "Banner", value: settings.banner_enabled ? "On" : "Off" },
            { label: "Visitors / CVs", value: "—" },
          ].map((s) => (
            <div key={s.label} className="qc-card px-4 py-4">
              <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Visitor/CV stats are a placeholder — connect Vercel Analytics or a Supabase stats query later.
        </p>
      </section>

      {/* Circular CRUD */}
      <section className="mt-10">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <Newspaper size={19} className="text-indigo-600" /> Job circulars
        </h2>
        <div className="qc-card mt-3 space-y-3 px-4 py-4 sm:px-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelCls}>Title *</label>
              <input className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. 47th BCS Circular" />
            </div>
            <div>
              <label className={labelCls}>Organization</label>
              <input className={inputCls} value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} placeholder="e.g. BPSC" />
            </div>
            <div>
              <label className={labelCls}>Category</label>
              <select className={inputCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as CircularCategory })}>
                <option value="bcs">BCS</option>
                <option value="bank">Bank</option>
                <option value="govt">Govt</option>
                <option value="teacher">Teacher</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Deadline</label>
              <input type="date" className={inputCls} value={form.deadline ?? ""} onChange={(e) => setForm({ ...form, deadline: e.target.value || null })} />
            </div>
            <div>
              <label className={labelCls}>Vacancy</label>
              <input className={inputCls} value={form.vacancy} onChange={(e) => setForm({ ...form, vacancy: e.target.value })} placeholder="e.g. 1,500 posts" />
            </div>
            <div>
              <label className={labelCls}>Apply URL</label>
              <input className={inputCls} value={form.apply_url} onChange={(e) => setForm({ ...form, apply_url: e.target.value })} placeholder="https://…" />
            </div>
            <div>
              <label className={labelCls}>Source URL</label>
              <input className={inputCls} value={form.source_url} onChange={(e) => setForm({ ...form, source_url: e.target.value })} placeholder="https://…" />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Description</label>
              <textarea className={inputCls} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} />
            Published (visible on /circulars)
          </label>
          <div className="flex gap-2">
            <button onClick={() => void submitCircular()} disabled={busy} className="flex min-h-[44px] items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500 disabled:opacity-60">
              <Plus size={16} /> {editingId ? "Save changes" : "Add circular"}
            </button>
            {editingId && (
              <button onClick={() => { setEditingId(null); setForm(EMPTY_FORM); }} className="min-h-[44px] rounded-xl border border-slate-200 px-5 py-2.5 font-semibold text-slate-700">
                Cancel edit
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {circulars === null ? (
            <p className="flex items-center gap-2 text-slate-500"><Loader2 size={16} className="animate-spin" /> Loading circulars…</p>
          ) : circulars.length === 0 ? (
            <p className="text-sm text-slate-500">No circulars yet — add the first one above.</p>
          ) : (
            circulars.map((row) => (
              <div key={row.id} className="qc-card flex flex-wrap items-center gap-3 px-4 py-3.5 sm:px-5">
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900">
                    {row.title}{" "}
                    <span className={`ml-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${row.is_published ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                      {row.is_published ? "Published" : "Draft"}
                    </span>
                  </p>
                  <p className="text-sm text-slate-500">
                    {[row.organization, row.category.toUpperCase(), row.deadline ? `Deadline ${row.deadline}` : "", row.vacancy].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <button
                  onClick={() => { setEditingId(row.id); setForm({ title: row.title, organization: row.organization, category: row.category, deadline: row.deadline, vacancy: row.vacancy, apply_url: row.apply_url, source_url: row.source_url, description: row.description, is_published: row.is_published }); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className="flex min-h-[40px] items-center gap-1 rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-semibold text-indigo-700"
                >
                  <Pencil size={14} /> Edit
                </button>
                <button onClick={() => void removeCircular(row)} className="flex min-h-[40px] items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-rose-600">
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Announcement banner */}
      <section className="mt-10">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <Megaphone size={19} className="text-indigo-600" /> Announcement banner
        </h2>
        <div className="qc-card mt-3 space-y-3 px-4 py-4 sm:px-5">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input type="checkbox" checked={settings.banner_enabled} onChange={(e) => setSettings({ ...settings, banner_enabled: e.target.checked })} />
            Show banner on the site
          </label>
          <div>
            <label className={labelCls}>Banner text</label>
            <input className={inputCls} value={settings.banner_text} onChange={(e) => setSettings({ ...settings, banner_text: e.target.value })} placeholder="e.g. New: Govt Job CV format added" />
          </div>
          <div>
            <label className={labelCls}>Banner link (optional)</label>
            <input className={inputCls} value={settings.banner_url} onChange={(e) => setSettings({ ...settings, banner_url: e.target.value })} placeholder="/govt-job-cv or https://…" />
          </div>
          <button onClick={() => void saveSettings(settings, "Banner saved.")} disabled={busy} className="min-h-[44px] rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500 disabled:opacity-60">
            Save banner
          </button>
        </div>
      </section>

      {/* Feature toggles */}
      <section className="mt-10 pb-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <ToggleLeft size={19} className="text-indigo-600" /> Feature toggles
        </h2>
        <div className="qc-card mt-3 space-y-3 px-4 py-4 sm:px-5">
          {FEATURE_KEYS.map(({ key, label }) => (
            <label key={key} className="flex items-center justify-between gap-3 text-sm font-medium text-slate-700">
              {label}
              <input
                type="checkbox"
                className="h-5 w-5 accent-indigo-600"
                checked={settings.features[key] !== false}
                onChange={(e) =>
                  void saveSettings(
                    { ...settings, features: { ...settings.features, [key]: e.target.checked } },
                    `${label} ${e.target.checked ? "enabled" : "disabled"}.`,
                  )
                }
              />
            </label>
          ))}
          <p className="text-xs text-slate-500">
            Toggles are saved to site_settings. They are not enforced site-wide yet — enforcement is a follow-up.
          </p>
        </div>
      </section>
    </>,
  );
}
