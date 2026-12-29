"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Copy, ExternalLink, Eye, Files, FileText, Globe, Loader2, Lock, Menu, Pencil, Plus, Tag, Trash2, X } from "lucide-react";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AuthNav from "@/components/AuthNav";
import ThemeToggle from "@/components/ThemeToggle";
import { useUser } from "@/components/useUser";
import { useLanguage } from "@/components/LanguageProvider";
import { deleteCV, getCVBySlug, listUserCVs, saveCVToCloud, setCVVisibility, slugify, updateCVMetadata, type SavedCVRow } from "@/lib/cloud-cvs";
import { isSupabaseConfigured } from "@/lib/supabase";

export default function DashboardPage() {
  const { tr, lang } = useLanguage();
  const { user, loading } = useUser();
  const router = useRouter();
  const [rows, setRows] = useState<SavedCVRow[] | null>(null);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editSlug, setEditSlug] = useState("");
  const [editBusy, setEditBusy] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (isSupabaseConfigured && !loading && !user) router.replace("/login");
  }, [loading, user, router]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      try {
        const result = await listUserCVs(user.id);
        if (!cancelled) setRows(result);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : tr("dashboard.loadError"));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);

  async function copyLink(slug: string, id: string) {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/c/${slug}`);
      setCopiedId(id);
      setTimeout(() => setCopiedId(""), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  function startEdit(row: SavedCVRow) {
    setError("");
    setEditingId(row.id);
    setEditTitle(row.title);
    setEditSlug(row.slug);
  }

  async function saveEdit(row: SavedCVRow) {
    const title = editTitle.trim() || row.title;
    const slug = slugify(editSlug);
    if (!slug) {
      setError(tr("dashboard.errorSlugEmpty"));
      return;
    }
    setEditBusy(true);
    try {
      if (slug !== row.slug) {
        const existing = await getCVBySlug(slug).catch(() => null);
        if (existing && existing.id !== row.id) {
          throw new Error(tr("dashboard.errorSlugTaken"));
        }
      }
      await updateCVMetadata({ id: row.id, title, slug });
      setRows((rs) => (rs ? rs.map((r) => (r.id === row.id ? { ...r, title, slug, updated_at: new Date().toISOString() } : r)) : rs));
      setEditingId(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : tr("dashboard.errorSave"));
    } finally {
      setEditBusy(false);
    }
  }

  async function toggleVisibility(row: SavedCVRow) {
    const next = !row.is_public;
    try {
      await setCVVisibility(row.id, next);
      setRows((rs) => (rs ? rs.map((r) => (r.id === row.id ? { ...r, is_public: next } : r)) : rs));
    } catch (e) {
      setError(e instanceof Error ? e.message : tr("dashboard.errorVisibility"));
    }
  }

  async function duplicate(row: SavedCVRow) {
    if (!user) return;
    try {
      let candidate = `${row.slug}-copy`;
      let n = 2;
      while (await getCVBySlug(candidate).catch(() => null)) {
        candidate = `${row.slug}-copy-${n}`;
        n += 1;
        if (n > 20) throw new Error(tr("dashboard.errorDuplicateSlug"));
      }
      const saved = await saveCVToCloud({
        userId: user.id,
        slug: candidate,
        title: `${row.title} ${tr("dashboard.copySuffix")}`,
        data: JSON.parse(JSON.stringify(row.data)),
        isPublic: row.is_public,
      });
      setRows((rs) => [saved, ...(rs ?? [])]);
    } catch (e) {
      setError(e instanceof Error ? e.message : tr("dashboard.errorDuplicate"));
    }
  }

  async function remove(row: SavedCVRow) {
    if (!window.confirm(tr("dashboard.deleteConfirm", { title: row.title, slug: row.slug }))) return;
    try {
      await deleteCV(row.id);
      setRows((r) => (r ?? []).filter((x) => x.id !== row.id));
    } catch (e) {
      setError(e instanceof Error ? e.message : tr("dashboard.errorDelete"));
    }
  }

  return (
    <div className="qc-page">
      <header className="qc-site-header">
        <div className="qc-site-header-inner">
          <Link href="/" aria-label={tr("common.quickcvHome")}><Logo /></Link>
          {/* Desktop actions */}
          <div className="hidden items-center gap-2 sm:flex sm:gap-4">
            <ThemeToggle compact />
            <AuthNav />
            <Link href="/builder" className="flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#3157d5] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#2446b7] sm:px-4">
              <Plus size={16} /> <span className="hidden min-[430px]:inline">{tr("dashboard.newCv")}</span>
            </Link>
          </div>
          {/* Mobile actions: theme + menu */}
          <div className="flex items-center gap-2 sm:hidden">
            <ThemeToggle compact />
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? tr("dashboard.closeMenu") : tr("dashboard.openMenu")}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 py-4 dark:border-slate-800 dark:bg-[#171c31] sm:hidden">
            <Link
              href="/builder"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-[#3157d5] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2446b7]"
            >
              <Plus size={17} /> {tr("dashboard.createNewCv")}
            </Link>
            <div className="mt-4 flex items-center justify-between gap-3">
              <AuthNav />
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-6">
        <p className="qc-eyebrow">{tr("dashboard.eyebrow")}</p>
        <h1 className="qc-heading mt-1.5 text-[26px] leading-tight sm:text-4xl">{tr("dashboard.title")}</h1>
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-600">
          {tr("dashboard.subtitle")}
        </p>

        {!isSupabaseConfigured ? (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
            <h2 className="font-bold">{tr("dashboard.notSetUpTitle")}</h2>
            <p className="mt-1 text-sm">{tr("dashboard.notSetUpBody")}</p>
          </div>
        ) : loading || (user && rows === null) ? (
          <p className="mt-10 flex items-center gap-2 text-slate-500"><Loader2 size={18} className="animate-spin" /> {tr("dashboard.loading")}</p>
        ) : error && rows === null ? (
          <p className="mt-6 rounded-xl bg-rose-50 px-4 py-3 font-medium text-rose-700">{error}</p>
        ) : rows && rows.length === 0 ? (
          <div className="mt-6 qc-card px-5 py-7 text-center sm:px-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500">
              <FileText size={24} />
            </div>
            <h2 className="mt-3 text-lg font-bold text-slate-900">{tr("dashboard.emptyTitle")}</h2>
            <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-slate-600">
              {tr("dashboard.emptyBody")}
            </p>
            <Link href="/builder" className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500 sm:w-auto">
              {tr("dashboard.createFirst")}
            </Link>
          </div>
        ) : (
          <>
            {error && <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 font-medium text-rose-700">{error}</p>}
            <div className="mt-6 space-y-3">
              {(rows ?? []).map((row) => (
                <div key={row.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-[0_4px_18px_rgba(25,39,75,.04)] sm:px-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><FileText size={19} /></span>
                  {editingId === row.id ? (
                    <div className="min-w-0 flex-1 space-y-2">
                      <input
                        aria-label={tr("dashboard.cvTitleAria")}
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-base font-medium text-slate-900 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 sm:text-sm"
                      />
                      <div className="flex items-center gap-1.5">
                        <span className="shrink-0 font-mono text-sm text-slate-400">/c/</span>
                        <input
                          aria-label={tr("dashboard.slugAria")}
                          value={editSlug}
                          onChange={(e) => setEditSlug(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-base text-slate-900 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 sm:text-sm"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-2 font-bold text-slate-900">
                        <span className="max-w-full truncate">{row.title}</span>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            row.is_public ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {row.is_public ? <Globe size={11} /> : <Lock size={11} />}
                          {row.is_public ? tr("dashboard.public") : tr("dashboard.private")}
                        </span>
                      </p>
                      <p className="text-sm text-slate-500">
                        <span className="block truncate font-mono text-indigo-600 sm:inline">quickcv.cv/c/{row.slug}</span>
                        <span className="mt-0.5 block text-xs sm:mt-0 sm:inline">
                          {row.template} · {tr("dashboard.updated")} {new Date(row.updated_at).toLocaleDateString(lang === "bn" ? "bn-BD" : undefined)}
                          {" · "}<Eye size={12} className="inline -mt-0.5" /> {row.views ?? 0} {tr("dashboard.views")}
                        </span>
                      </p>
                    </div>
                  )}
                  {editingId === row.id ? (
                    <div className="flex w-full gap-2 sm:w-auto">
                      <button
                        onClick={() => void saveEdit(row)}
                        disabled={editBusy}
                        className="flex min-h-[40px] flex-1 items-center justify-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60 sm:flex-initial"
                      >
                        <Check size={14} /> {editBusy ? tr("dashboard.saving") : tr("dashboard.save")}
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        disabled={editBusy}
                        className="flex min-h-[40px] flex-1 items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 sm:flex-initial"
                      >
                        {tr("dashboard.cancel")}
                      </button>
                    </div>
                  ) : (
                    <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
                      <Link href={`/c/${row.slug}`} className="flex min-h-[40px] items-center justify-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                      <ExternalLink size={14} /> {tr("dashboard.view")}
                    </Link>
                    <button onClick={() => void copyLink(row.slug, row.id)} className="flex min-h-[40px] items-center justify-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                      {copiedId === row.id ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                      {copiedId === row.id ? tr("dashboard.copied") : tr("dashboard.copyLink")}
                    </button>
                    <Link href={`/builder?load=${row.slug}`} className="flex min-h-[40px] items-center justify-center gap-1 rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">
                      <Pencil size={14} /> {tr("dashboard.edit")}
                    </Link>
                    <button onClick={() => void duplicate(row)} className="flex min-h-[40px] items-center justify-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                      <Files size={14} /> {tr("dashboard.duplicate")}
                    </button>
                    <button
                      onClick={() => void toggleVisibility(row)}
                      title={row.is_public ? tr("dashboard.privateHint") : tr("dashboard.publicHint")}
                      className="flex min-h-[40px] items-center justify-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      {row.is_public ? <Lock size={14} /> : <Globe size={14} />}
                      {row.is_public ? tr("dashboard.makePrivate") : tr("dashboard.makePublic")}
                    </button>
                    <button onClick={() => startEdit(row)} className="flex min-h-[40px] items-center justify-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                      <Tag size={14} /> {tr("dashboard.rename")}
                    </button>
                    <button onClick={() => void remove(row)} className="flex min-h-[40px] items-center justify-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-rose-600 hover:bg-rose-50">
                      <Trash2 size={14} /> {tr("dashboard.delete")}
                    </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      <SiteFooter showAuthNav />
    </div>
  );
}
