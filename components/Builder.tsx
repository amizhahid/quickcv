"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check, Download, Eraser, Link2, Plus, Save, Sparkles, Trash2,
} from "lucide-react";
import CVPreview from "@/components/CVPreview";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import { useUser } from "@/components/useUser";
import { getCVBySlug, saveCVToCloud, slugify, updateCVInCloud } from "@/lib/cloud-cvs";
import { isSupabaseConfigured } from "@/lib/supabase";
import { downloadCVPdf, printCV } from "@/lib/download-pdf";
import {
  ACCENTS, TEMPLATES, completeness, emptyCV, emptyEducation, emptyExperience,
  emptyProject, encodeCV, sampleCV, uid,
  type CVData, type TemplateId,
} from "@/lib/cv";

const STORAGE_KEY = "quickcv-draft-v1";
const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-400";
const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500";

function parseList(text: string): string[] {
  return text.split(/[,;\n]/).map((s) => s.trim()).filter(Boolean);
}

export default function Builder() {
  const [data, setData] = useState<CVData>(emptyCV);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const { user } = useUser();
  const [slugInput, setSlugInput] = useState("");
  const [savedSlug, setSavedSlug] = useState("");
  const [cloudMsg, setCloudMsg] = useState("");
  const [cloudBusy, setCloudBusy] = useState(false);
  const [cloudCopied, setCloudCopied] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfMsg, setPdfMsg] = useState("");

  // Load draft + initial template (?template=modern) once on mount.
  // One-time sync from localStorage (external browser store) after mount;
  // a lazy useState initializer would cause SSR hydration mismatch.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tpl = params.get("template");
    const validTpl: TemplateId | null =
      tpl === "modern" || tpl === "minimal" || tpl === "professional" ? tpl : null;

    // Editing a cloud CV from the dashboard: /builder?load=<slug>
    const loadSlug = params.get("load");
    if (loadSlug && isSupabaseConfigured) {
      getCVBySlug(loadSlug)
        .then((row) => {
          if (row) {
            setData({ ...emptyCV(), ...row.data });
            setSlugInput(row.slug);
            setSavedSlug(row.slug);
          } else {
            setData(validTpl ? { ...sampleCV, template: validTpl } : sampleCV);
          }
        })
        .catch(() => setData(sampleCV))
        .finally(() => setLoaded(true));
      return;
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as CVData;
        setData({ ...emptyCV(), ...saved, ...(validTpl ? { template: validTpl } : {}) });
        setLoaded(true);
        return;
      }
    } catch {
      /* corrupted draft -> start fresh */
    }
    // First visit: show a filled example they can edit (in the requested template)
    setData(validTpl ? { ...sampleCV, template: validTpl } : sampleCV);
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Autosave
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* storage full/unavailable */
    }
  }, [data, loaded]);

  const set = (patch: Partial<CVData>) => setData((d) => ({ ...d, ...patch }));

  function updateItem<K extends "experience" | "education" | "projects">(key: K, id: string, patch: Partial<CVData[K][number]>) {
    setData((d) => ({ ...d, [key]: d[key].map((item) => (item.id === id ? { ...item, ...patch } : item)) }));
  }
  function removeItem<K extends "experience" | "education" | "projects">(key: K, id: string) {
    setData((d) => ({ ...d, [key]: d[key].filter((item) => item.id !== id) }));
  }

  async function share() {
    const url = `${window.location.origin}/s?d=${encodeCV(data)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy your QuickCV share link:", url);
    }
  }

  const effectiveSlug = slugify(slugInput || data.fullName) || "your-name";

  async function saveCloud() {
    setCloudMsg("");
    setCloudCopied(false);
    if (!isSupabaseConfigured) {
      setCloudMsg("Cloud accounts are being set up — guest Share/Download work meanwhile.");
      return;
    }
    if (!user) {
      setCloudMsg("Sign in first to save to the cloud (free account, top right).");
      return;
    }
    const slug = slugify(slugInput || data.fullName) || "my-cv";
    const title = [data.fullName, data.title].filter(Boolean).join(" — ") || "My CV";
    setCloudBusy(true);
    try {
      const existing = await getCVBySlug(slug).catch(() => null);
      if (existing && existing.user_id !== user.id) {
        throw new Error("That short link is already taken by another user — change the slug and try again.");
      }
      if (existing) {
        await updateCVInCloud({ id: existing.id, title, data });
        setCloudMsg(`Updated! Short link: quickcv.cv/c/${slug}`);
      } else {
        await saveCVToCloud({ userId: user.id, slug, title, data });
        setCloudMsg(`Saved! Short link: quickcv.cv/c/${slug}`);
      }
      setSlugInput(slug);
      setSavedSlug(slug);
    } catch (e) {
      setCloudMsg(e instanceof Error ? e.message : "Could not save to the cloud.");
    } finally {
      setCloudBusy(false);
    }
  }

  async function copyCloudLink() {
    if (!savedSlug) return;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/c/${savedSlug}`);
      setCloudCopied(true);
      setTimeout(() => setCloudCopied(false), 2500);
    } catch {
      window.prompt("Copy your short link:", `${window.location.origin}/c/${savedSlug}`);
    }
  }

  async function downloadPdf() {
    if (pdfBusy) return;
    setPdfBusy(true);
    setPdfMsg("");
    try {
      await downloadCVPdf(data);
    } catch {
      // Server PDF unavailable (offline etc.) — fall back to the print sheet,
      // which is tuned to print the same clean one-page A4.
      setPdfMsg("Opening the print dialog instead — choose “Save as PDF”, A4, margins: None.");
      printCV(data);
    } finally {
      setPdfBusy(false);
    }
  }

  const score = completeness(data);

  return (
    <div className="min-h-screen bg-slate-100 print:min-h-0">
      {/* Dedicated print copy (unscaled — see globals.css print rules) */}
      <div className="hidden print:block">
        <CVPreview data={data} printArea />
      </div>
      {/* Builder top bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-3 px-4 py-3">
          <Link href="/" aria-label="QuickCV.cv home">
            <Logo />
          </Link>

          <div className="mx-auto hidden items-center gap-2 md:flex" title="CV completeness">
            <div className="h-2 w-40 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${score}%` }} />
            </div>
            <span className="text-sm font-medium text-slate-600">{score}% complete</span>
          </div>

          <div className="ml-auto flex flex-wrap items-center gap-2">
            <AuthNav className="mr-1" />
            <button onClick={() => setData(sampleCV)} className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Sparkles size={16} /> Sample
            </button>
            <button onClick={() => setData(emptyCV())} className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Eraser size={16} /> Clear
            </button>
            <button onClick={() => void saveCloud()} disabled={cloudBusy} className="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60">
              <Save size={16} /> {cloudBusy ? "Saving…" : "Save"}
            </button>
            <button onClick={share} className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-white ${copied ? "bg-emerald-600" : "bg-slate-900 hover:bg-slate-800"}`}>
              {copied ? <Check size={16} /> : <Link2 size={16} />} {copied ? "Link copied!" : "Share"}
            </button>
            <button onClick={() => void downloadPdf()} disabled={pdfBusy} className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60">
              <Download size={16} /> {pdfBusy ? "Preparing PDF…" : "Download PDF"}
            </button>
          </div>
        </div>
        <p className="border-t border-slate-100 px-4 py-1.5 text-center text-xs text-slate-500 md:hidden">
          {score}% complete · PDF downloads as a clean one-page A4 file
        </p>
      </header>

      <main className="mx-auto grid max-w-[1600px] gap-6 p-4 lg:grid-cols-[520px_1fr] print:hidden">
        {/* ---------- FORM ---------- */}
        <div className="space-y-5">
          {/* Template + accent */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-slate-900">Template & colour</h2>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => set({ template: t.id })}
                  className={`rounded-xl border px-2 py-2.5 text-sm font-semibold transition ${data.template === t.id ? "border-indigo-600 bg-indigo-50 text-indigo-700" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}
                >
                  {t.name}
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-sm text-slate-600">Accent:</span>
              {ACCENTS.map((a) => (
                <button
                  key={a.id}
                  title={a.label}
                  onClick={() => set({ accent: a.value })}
                  className={`h-8 w-8 rounded-full border-2 transition ${data.accent === a.value ? "scale-110 border-slate-900" : "border-transparent hover:scale-105"}`}
                  style={{ backgroundColor: a.value }}
                />
              ))}
            </div>
          </section>

          {/* Cloud save (Phase 3) */}
          <section className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-slate-900">Cloud save &amp; short link</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              With a free account, save this CV online and share a clean link like{" "}
              <span className="font-mono font-semibold text-indigo-600">quickcv.cv/c/{effectiveSlug}</span>.
              Guests can still use Share/Download below without an account.
            </p>
            <label className={labelCls} htmlFor="cloudSlug">Short link slug</label>
            <div className="flex items-center gap-2">
              <span className="shrink-0 font-mono text-sm text-slate-400">/c/</span>
              <input
                id="cloudSlug"
                className={inputCls}
                value={slugInput}
                onChange={(e) => { setSlugInput(e.target.value); setSavedSlug(""); }}
                placeholder={effectiveSlug}
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={() => void saveCloud()}
                disabled={cloudBusy}
                className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
              >
                <Save size={15} /> {cloudBusy ? "Saving…" : savedSlug ? "Update cloud copy" : "Save to cloud"}
              </button>
              {savedSlug && (
                <button onClick={() => void copyCloudLink()} className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white ${cloudCopied ? "bg-emerald-600" : "bg-slate-900 hover:bg-slate-800"}`}>
                  {cloudCopied ? <Check size={15} /> : <Link2 size={15} />} {cloudCopied ? "Short link copied!" : "Copy short link"}
                </button>
              )}
            </div>
            {cloudMsg && (
              <p className={`mt-3 rounded-lg px-3 py-2 text-sm font-medium ${cloudMsg.startsWith("Saved") || cloudMsg.startsWith("Updated") ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>
                {cloudMsg}
              </p>
            )}
            {isSupabaseConfigured && !user && (
              <p className="mt-3 text-sm text-slate-600">
                <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">Sign in / create a free account</Link>{" "}
                to enable cloud saving.
              </p>
            )}
            {user && (
              <p className="mt-3 text-sm text-slate-600">
                Signed in as <span className="font-medium text-slate-800">{user.email}</span> —{" "}
                <Link href="/dashboard" className="font-semibold text-indigo-600 hover:text-indigo-500">open your Dashboard</Link>{" "}
                to manage all saved CVs.
              </p>
            )}
            {!isSupabaseConfigured && (
              <p className="mt-3 text-sm text-slate-500">Cloud accounts are being connected — the builder works fully as a guest meanwhile.</p>
            )}
          </section>

          {/* Personal */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-slate-900">Personal details</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="fullName">Full name</label>
                <input id="fullName" className={inputCls} value={data.fullName} onChange={(e) => set({ fullName: e.target.value })} placeholder="Ana Silva" />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="title">Job title</label>
                <input id="title" className={inputCls} value={data.title} onChange={(e) => set({ title: e.target.value })} placeholder="Marketing Specialist" />
              </div>
              <div>
                <label className={labelCls} htmlFor="email">Email</label>
                <input id="email" type="email" className={inputCls} value={data.email} onChange={(e) => set({ email: e.target.value })} placeholder="you@email.com" />
              </div>
              <div>
                <label className={labelCls} htmlFor="phone">Phone</label>
                <input id="phone" className={inputCls} value={data.phone} onChange={(e) => set({ phone: e.target.value })} placeholder="+238 991 00 00" />
              </div>
              <div>
                <label className={labelCls} htmlFor="location">Location</label>
                <input id="location" className={inputCls} value={data.location} onChange={(e) => set({ location: e.target.value })} placeholder="Praia, Cabo Verde" />
              </div>
              <div>
                <label className={labelCls} htmlFor="website">Website / LinkedIn</label>
                <input id="website" className={inputCls} value={data.website} onChange={(e) => set({ website: e.target.value })} placeholder="linkedin.com/in/you" />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="summary">Professional summary</label>
                <textarea id="summary" rows={4} className={inputCls} value={data.summary} onChange={(e) => set({ summary: e.target.value })} placeholder="2–4 sentences: who you are, your experience, and your biggest strengths…" />
              </div>
            </div>
          </section>

          {/* Experience */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Work experience</h2>
              <button onClick={() => set({ experience: [...data.experience, emptyExperience(uid())] })} className="flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">
                <Plus size={15} /> Add
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">One achievement per line in “Details” — each line becomes a bullet point.</p>
            <div className="mt-4 space-y-4">
              {data.experience.map((e) => (
                <div key={e.id} className="rounded-xl border border-slate-100 bg-slate-50/60 p-3">
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input className={inputCls} value={e.role} onChange={(ev) => updateItem("experience", e.id, { role: ev.target.value })} placeholder="Job title" />
                    <input className={inputCls} value={e.company} onChange={(ev) => updateItem("experience", e.id, { company: ev.target.value })} placeholder="Company" />
                    <input className={inputCls} value={e.start} onChange={(ev) => updateItem("experience", e.id, { start: ev.target.value })} placeholder="Start (e.g. 2022)" />
                    {!e.current && (
                      <input className={inputCls} value={e.end} onChange={(ev) => updateItem("experience", e.id, { end: ev.target.value })} placeholder="End (e.g. 2024)" />
                    )}
                  </div>
                  <label className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                    <input type="checkbox" checked={e.current} onChange={(ev) => updateItem("experience", e.id, { current: ev.target.checked })} className="h-4 w-4 accent-indigo-600" />
                    I currently work here
                  </label>
                  <textarea rows={3} className={`${inputCls} mt-2`} value={e.description} onChange={(ev) => updateItem("experience", e.id, { description: ev.target.value })} placeholder={"Key achievements, one per line…\nGrew sales by 30%"} />
                  <button onClick={() => removeItem("experience", e.id)} className="mt-2 flex items-center gap-1 text-sm font-medium text-rose-600 hover:text-rose-500">
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Education</h2>
              <button onClick={() => set({ education: [...data.education, emptyEducation(uid())] })} className="flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">
                <Plus size={15} /> Add
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {data.education.map((e) => (
                <div key={e.id} className="rounded-xl border border-slate-100 bg-slate-50/60 p-3">
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input className={inputCls} value={e.school} onChange={(ev) => updateItem("education", e.id, { school: ev.target.value })} placeholder="School / University" />
                    <input className={inputCls} value={e.field} onChange={(ev) => updateItem("education", e.id, { field: ev.target.value })} placeholder="Field of study" />
                    <input className={inputCls} value={e.degree} onChange={(ev) => updateItem("education", e.id, { degree: ev.target.value })} placeholder="Degree (Bachelor, Master…)" />
                    <div className="grid grid-cols-2 gap-2">
                      <input className={inputCls} value={e.start} onChange={(ev) => updateItem("education", e.id, { start: ev.target.value })} placeholder="Start" />
                      <input className={inputCls} value={e.end} onChange={(ev) => updateItem("education", e.id, { end: ev.target.value })} placeholder="End" />
                    </div>
                  </div>
                  <textarea rows={2} className={`${inputCls} mt-2`} value={e.description} onChange={(ev) => updateItem("education", e.id, { description: ev.target.value })} placeholder="Optional notes (thesis, honours…)" />
                  <button onClick={() => removeItem("education", e.id)} className="mt-2 flex items-center gap-1 text-sm font-medium text-rose-600 hover:text-rose-500">
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Projects <span className="text-sm font-normal text-slate-400">(optional)</span></h2>
              <button onClick={() => set({ projects: [...data.projects, emptyProject(uid())] })} className="flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">
                <Plus size={15} /> Add
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {data.projects.map((p) => (
                <div key={p.id} className="rounded-xl border border-slate-100 bg-slate-50/60 p-3">
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input className={inputCls} value={p.name} onChange={(ev) => updateItem("projects", p.id, { name: ev.target.value })} placeholder="Project name" />
                    <input className={inputCls} value={p.link} onChange={(ev) => updateItem("projects", p.id, { link: ev.target.value })} placeholder="Link (optional)" />
                  </div>
                  <textarea rows={2} className={`${inputCls} mt-2`} value={p.description} onChange={(ev) => updateItem("projects", p.id, { description: ev.target.value })} placeholder="What was it? What was the result?" />
                  <button onClick={() => removeItem("projects", p.id)} className="mt-2 flex items-center gap-1 text-sm font-medium text-rose-600 hover:text-rose-500">
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Skills & languages */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-slate-900">Skills & languages</h2>
            <div className="mt-4 grid gap-3">
              <div>
                <label className={labelCls} htmlFor="skills">Skills (separated by commas)</label>
                <textarea id="skills" rows={2} className={inputCls} value={data.skills.join(", ")} onChange={(e) => set({ skills: parseList(e.target.value) })} placeholder="Excel, Customer service, Photoshop…" />
              </div>
              <div>
                <label className={labelCls} htmlFor="languages">Languages</label>
                <input id="languages" className={inputCls} value={data.languages.join(", ")} onChange={(e) => set({ languages: parseList(e.target.value) })} placeholder="Portuguese (Native), English (Fluent)" />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Your draft auto-saves in this browser. Use <strong>Sample</strong> to refill the example, <strong>Clear</strong> to start blank.
            </p>
            <p className="mt-1 text-xs text-slate-400">Tip: download your PDF before closing a private/incognito window — drafts are saved in this browser only (cloud accounts arrive in Phase 3).</p>
          </section>
        </div>

        {/* ---------- PREVIEW ---------- */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <p className="print:hidden mb-2 text-center text-xs font-medium uppercase tracking-wide text-slate-400">
            Live preview — A4 — updates as you type
          </p>
          {/* Scaled A4 preview: outer box reserves the scaled height (297mm ≈ 1123px × scale) */}
          <div className="relative mx-auto h-[472px] w-full max-w-[210mm] overflow-hidden sm:h-[764px] lg:h-[842px] xl:h-[1033px] 2xl:h-[1123px]">
            <div className="absolute left-1/2 top-0 w-[210mm] origin-top -translate-x-1/2 scale-[0.42] sm:scale-[0.68] lg:scale-[0.75] xl:scale-[0.92] 2xl:scale-100">
              <CVPreview data={data} />
            </div>
          </div>
          <div className="print:hidden mx-auto mt-6 flex max-w-md flex-wrap justify-center gap-2">
            <button onClick={share} className="flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800">
              <Link2 size={16} /> {copied ? "Link copied — paste anywhere!" : "Copy share link"}
            </button>
            <button onClick={() => void downloadPdf()} disabled={pdfBusy} className="flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60">
              <Download size={16} /> {pdfBusy ? "Preparing PDF…" : "Download PDF"}
            </button>
          </div>
          <p className="print:hidden mx-auto mt-3 max-w-md text-center text-xs text-slate-400">
            {pdfMsg || "Your PDF is generated as a clean A4 file — one page for a typical CV, with a second page only if the content doesn't fit."}
          </p>
        </div>
      </main>
    </div>
  );
}
