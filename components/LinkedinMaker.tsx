"use client";

import { useEffect, useState } from "react";
import { Copy, Check, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { LINKEDIN_STRINGS, linkedinAbout, linkedinHeadline, type LinkedinFields } from "@/lib/linkedin";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-400 sm:text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100";
const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300";

async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch { /* ignore */ } ta.remove(); return true;
  }
}

const EMPTY: LinkedinFields = { name: "", role: "", company: "", skills: "", highlights: "" };

export default function LinkedinMaker() {
  const { lang } = useLanguage();
  const t = LINKEDIN_STRINGS[lang];
  const [f, setF] = useState<LinkedinFields>(EMPTY);
  const [about, setAbout] = useState("");
  const [headline, setHeadline] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  // Template draft follows fields until the user edits the About box or uses AI.
  useEffect(() => {
    setHeadline(linkedinHeadline(f));
    if (!touched) setAbout(linkedinAbout(f, lang));
  }, [f, lang, touched]);

  function set(key: keyof LinkedinFields, value: string) { setF((p) => ({ ...p, [key]: value })); }

  async function improveWithAi() {
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch("/api/ai/write", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "write_summary", language: lang, title: f.role, role: f.role, company: f.company, skills: f.skills.split(",").map((s) => s.trim()).filter(Boolean), experience: f.highlights ? [f.highlights] : undefined }),
      });
      if (!res.ok) throw new Error("ai failed");
      const data = await res.json() as { text?: string };
      if (data.text?.trim()) { setAbout(data.text.trim()); setTouched(true); }
    } catch { /* keep template draft */ } finally { setBusy(false); }
  }

  async function onCopy(key: string, text: string) { await copyText(text); setCopied(key); window.setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800); }

  const field = (label: string, key: keyof LinkedinFields, hint?: string) => (
    <div>
      <label htmlFor={`li-${key}`} className={labelCls}>{label}</label>
      <input id={`li-${key}`} value={f[key]} onChange={(e) => set(key, e.target.value)} className={inputCls} placeholder={hint || ""} />
    </div>
  );

  const copyBtn = (key: string, text: string) => (
    <button type="button" onClick={() => void onCopy(key, text)} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
      {copied === key ? <Check size={15} /> : <Copy size={15} />} {copied === key ? t.copied : t.copy}
    </button>
  );

  return (
    <div>
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">{t.eyebrow}</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">{t.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{t.intro}</p>
      </div>
      <div className="mx-auto grid max-w-4xl gap-5 lg:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)] dark:border-slate-700 dark:bg-slate-900">
          {field(t.nameLabel, "name")}
          {field(t.roleLabel, "role")}
          {field(t.companyLabel, "company")}
          {field(t.skillsLabel, "skills", t.skillsHint)}
          <div>
            <label htmlFor="li-highlights" className={labelCls}>{t.highlightsLabel}</label>
            <textarea id="li-highlights" value={f.highlights} onChange={(e) => set("highlights", e.target.value)} rows={3} className={inputCls} placeholder={t.highlightsHint} />
          </div>
          <button type="button" onClick={() => void improveWithAi()} disabled={busy} className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-[#3157d5] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2446b7] disabled:opacity-60">
            <Sparkles size={16} /> {busy ? t.generating : t.generateAi}
          </button>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.aiNote}</p>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)] dark:border-slate-700 dark:bg-slate-900">
            <label htmlFor="li-headline" className={labelCls}>{t.headlineLabel}</label>
            <input id="li-headline" value={headline} onChange={(e) => setHeadline(e.target.value)} className={inputCls} />
            <div className="mt-3">{copyBtn("headline", headline)}</div>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)] dark:border-slate-700 dark:bg-slate-900">
            <label htmlFor="li-about" className={labelCls}>{t.aboutLabel}</label>
            <textarea id="li-about" value={about} onChange={(e) => { setAbout(e.target.value); setTouched(true); }} rows={9} className={inputCls + " leading-relaxed"} />
            <div className="mt-3">{copyBtn("about", about)}</div>
          </div>
        </div>
      </div>
      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-xl font-bold">{t.tipsHeading}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.tips.map((tip) => <li key={tip}>{tip}</li>)}
        </ul>
      </section>
    </div>
  );
}
