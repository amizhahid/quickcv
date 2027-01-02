"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { EMAIL_KINDS, EMAIL_STRINGS, EMAIL_TEMPLATES, fillEmail, type EmailKind } from "@/lib/email-templates";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 sm:text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100";
const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300";

async function copyText(text: string): Promise<void> {
  try { await navigator.clipboard.writeText(text); } catch {
    const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch { /* ignore */ } ta.remove();
  }
}

export default function EmailTemplatesMaker() {
  const { lang } = useLanguage();
  const t = EMAIL_STRINGS[lang];
  const [kind, setKind] = useState<EmailKind>("application");
  const [f, setF] = useState({ name: "", role: "", company: "", manager: "" });
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [copied, setCopied] = useState(false);
  const [touched, setTouched] = useState(false);

  function filledFor(k: EmailKind, fields: typeof f) {
    const tpl = EMAIL_TEMPLATES[lang][k];
    return { subject: fillEmail(tpl.subject, fields), body: fillEmail(tpl.body, fields) };
  }

  useEffect(() => {
    if (touched) return;
    const next = filledFor(kind, f);
    setSubject(next.subject); setBody(next.body);
  }, [kind, f, lang, touched]); // eslint-disable-line react-hooks/exhaustive-deps

  function pickKind(k: EmailKind) {
    setKind(k); setTouched(false);
    const next = filledFor(k, f);
    setSubject(next.subject); setBody(next.body);
  }

  function setField(key: keyof typeof f, value: string) { setF((p) => ({ ...p, [key]: value })); }

  async function onCopy() { await copyText(`Subject: ${subject}\n\n${body}`); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }

  const mailto = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const field = (label: string, key: keyof typeof f) => (
    <div>
      <label htmlFor={`em-${key}`} className={labelCls}>{label}</label>
      <input id={`em-${key}`} value={f[key]} onChange={(e) => setField(key, e.target.value)} className={inputCls} />
    </div>
  );

  return (
    <div>
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">{t.eyebrow}</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">{t.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{t.intro}</p>
      </div>
      <div className="mx-auto grid max-w-4xl gap-5 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)] dark:border-slate-700 dark:bg-slate-900">
          <fieldset>
            <legend className={labelCls}>{t.typeLabel}</legend>
            <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {EMAIL_KINDS.map((k) => (
                <button key={k} type="button" aria-pressed={kind === k} onClick={() => pickKind(k)} className={`min-h-11 rounded-xl border px-2 py-2 text-xs font-semibold transition ${kind === k ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40" : "border-slate-200 text-slate-600 hover:border-slate-300 dark:border-slate-600 dark:text-slate-200"}`}>{t.types[k]}</button>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-3 sm:grid-cols-2">
            {field(t.nameLabel, "name")}
            {field(t.roleLabel, "role")}
            {field(t.companyLabel, "company")}
            {field(t.managerLabel, "manager")}
          </div>
        </div>
        <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)] dark:border-slate-700 dark:bg-slate-900">
          <div>
            <label htmlFor="em-subject" className={labelCls}>{t.subjectLabel}</label>
            <input id="em-subject" value={subject} onChange={(e) => { setSubject(e.target.value); setTouched(true); }} className={inputCls} />
          </div>
          <div>
            <label htmlFor="em-body" className={labelCls}>{t.bodyLabel}</label>
            <textarea id="em-body" value={body} onChange={(e) => { setBody(e.target.value); setTouched(true); }} rows={12} className={inputCls + " leading-relaxed"} />
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => void onCopy()} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#3157d5] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2446b7]">
              {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? t.copied : t.copy}
            </button>
            <a href={mailto} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
              <Mail size={16} /> {t.writeEmail}
            </a>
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
