"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, FileText, Save } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { ACCENTS } from "@/lib/cv";
import { COVER_LETTER_STRINGS } from "@/lib/i18n";
import {
  COVER_LETTER_DRAFT_KEY,
  COVER_LETTER_TEMPLATES,
  CV_DRAFT_KEY,
  applyCoverLetterTemplate,
  coverLetterFilename,
  coverLetterSubject,
  coverLetterYourName,
  defaultCoverLetter,
  sanitizeCoverLetter,
  type CoverLetterData,
  type CoverLetterLanguage,
  type CoverLetterTemplateId,
} from "@/lib/cover-letter";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-400 sm:text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100";
const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300";

function readCvPrefill(): { name: string; contact: string } {
  try {
    const raw = localStorage.getItem(CV_DRAFT_KEY);
    if (!raw) return { name: "", contact: "" };
    const cv = JSON.parse(raw) as Record<string, unknown>;
    const name = typeof cv.fullName === "string" ? cv.fullName.trim() : "";
    const contact = [cv.email, cv.phone, cv.location, cv.website]
      .filter((v): v is string => typeof v === "string" && v.trim().length > 0)
      .map((v) => v.trim())
      .join("\n");
    return { name, contact };
  } catch {
    return { name: "", contact: "" };
  }
}

export default function CoverLetterMaker() {
  const { lang } = useLanguage();
  const t = COVER_LETTER_STRINGS[lang];
  const [data, setData] = useState<CoverLetterData>(() => ({ ...defaultCoverLetter("en", ""), date: "" }));
  const [loaded, setLoaded] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [docxBusy, setDocxBusy] = useState(false);
  const [pdfMsg, setPdfMsg] = useState("");
  const [paneW, setPaneW] = useState(794);
  const paneRef = useRef<HTMLDivElement | null>(null);
  const [previewH, setPreviewH] = useState(1123);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const appliedRef = useRef<{ greeting: string; body: string; closing: string } | null>(null);

  /* eslint-disable react-hooks/set-state-in-effect */
  // Load draft once + prefill name/contact from CV draft (name/contact only).
  useEffect(() => {
    let next: CoverLetterData | null = null;
    try {
      const raw = localStorage.getItem(COVER_LETTER_DRAFT_KEY);
      if (raw) next = sanitizeCoverLetter(JSON.parse(raw));
    } catch {
      next = null;
    }
    const cv = readCvPrefill();
    if (!next) {
      const letterLang: CoverLetterLanguage = lang;
      const base = defaultCoverLetter(letterLang);
      const withCv = { ...base, signatureName: cv.name, contact: cv.contact };
      const parts = applyCoverLetterTemplate(withCv.template, withCv);
      appliedRef.current = parts;
      next = { ...withCv, ...parts };
    } else {
      if (!next.signatureName.trim() && cv.name) next = { ...next, signatureName: cv.name };
      if (!next.contact.trim() && cv.contact) next = { ...next, contact: cv.contact };
    }
    setData(next);
    setLoaded(true);
  }, [lang]);

  // Autosave
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(COVER_LETTER_DRAFT_KEY, JSON.stringify(data));
    } catch {
      /* storage unavailable */
    }
    const timer = window.setTimeout(() => setSavedAt(Date.now()), 300);
    return () => window.clearTimeout(timer);
  }, [data, loaded]);

  // If the user hasn't edited the template-filled fields, keep placeholders in sync.
  useEffect(() => {
    if (!loaded) return;
    const applied = appliedRef.current;
    if (!applied) return;
    if (data.greeting !== applied.greeting || data.body !== applied.body || data.closing !== applied.closing) return;
    const parts = applyCoverLetterTemplate(data.template, data);
    if (parts.greeting === data.greeting && parts.body === data.body && parts.closing === data.closing) return;
    appliedRef.current = parts;
    setData((d) => ({ ...d, ...parts }));
  }, [data, loaded]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setPreviewH(el.offsetHeight || 1123));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const el = paneRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setPaneW(el.clientWidth || 794));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const set = useCallback((patch: Partial<CoverLetterData>) => setData((d) => ({ ...d, ...patch })), []);

  function applyTemplate(id: CoverLetterTemplateId) {
    setData((d) => {
      const parts = applyCoverLetterTemplate(id, d);
      appliedRef.current = parts;
      return { ...d, template: id, ...parts };
    });
  }

  function changeLetterLanguage(next: CoverLetterLanguage) {
    setData((d) => {
      const withLang = { ...d, language: next, date: d.language !== next ? defaultDate(next) : d.date };
      const parts = applyCoverLetterTemplate(withLang.template, withLang);
      appliedRef.current = parts;
      return { ...withLang, ...parts };
    });
  }

  async function downloadPdf() {
    if (pdfBusy) return;
    setPdfBusy(true);
    setPdfMsg("");
    try {
      const res = await fetch("/api/cover-letter/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`PDF failed (${res.status})`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const cd = res.headers.get("Content-Disposition") || "";
      const m = cd.match(/filename="([^"]+)"/);
      a.download = m ? m[1] : coverLetterFilename(data);
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      setPdfMsg(t.pdfReady);
    } catch {
      setPdfMsg(t.pdfError);
    } finally {
      setPdfBusy(false);
    }
  }

  async function downloadWord() {
    if (docxBusy) return;
    setDocxBusy(true);
    try {
      const { downloadCoverLetterDocx } = await import("@/lib/cover-letter-docx");
      await downloadCoverLetterDocx(data);
    } catch {
      setPdfMsg(t.pdfError);
    } finally {
      setDocxBusy(false);
    }
  }

  // Fit the 210mm (794px) sheet inside its container at any width —
  // viewport breakpoints clipped the preview on phones.
  const pScale = Math.min(1, paneW / 794);
  const subject = coverLetterSubject(data);
  const contactLines = data.contact.split("\n").map((l) => l.trim()).filter(Boolean);
  const recipientLines = [data.recipientName, data.company, data.address].map((l) => l.trim()).filter(Boolean);
  const paragraphs = data.body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const savedLabel = savedAt ? new Date(savedAt).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" }) : null;

  return (
    <div>
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">{t.eyebrow}</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">{t.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{t.intro}</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] print:block">
        {/* Form */}
        <div className="space-y-4 print:hidden">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_5px_22px_rgba(25,39,75,.045)] sm:p-5">
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => void downloadPdf()} disabled={pdfBusy} className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#3157d5] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#2446b7] disabled:opacity-60">
                <Download size={16} /> {pdfBusy ? t.preparingPdf : t.downloadPdf}
              </button>
              <button type="button" onClick={() => void downloadWord()} disabled={docxBusy} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
                <FileText size={16} /> {docxBusy ? t.preparingWord : t.downloadWord}
              </button>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-300">
              <Save size={13} /> {t.autosave}{savedLabel ? ` · ${savedLabel}` : ""}
            </p>
            {pdfMsg && <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">{pdfMsg}</p>}
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_5px_22px_rgba(25,39,75,.045)] sm:p-5">
            <fieldset>
              <legend className={labelCls}>{t.templateLabel}</legend>
              <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {COVER_LETTER_TEMPLATES.map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={data.template === id}
                    onClick={() => applyTemplate(id)}
                    className={`rounded-xl border px-3 py-2 text-left transition ${data.template === id ? "border-indigo-600 bg-indigo-50 text-indigo-700" : "border-slate-200 text-slate-600 hover:border-slate-300 dark:border-slate-600 dark:text-slate-200"}`}
                  >
                    <span className="block text-sm font-semibold">{t.templates[id].label}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug opacity-75">{t.templates[id].hint}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className={labelCls + " mb-0"}>{t.letterLanguage}:</span>
              {(["en", "bn", "pt", "es", "fr"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  aria-pressed={data.language === l}
                  onClick={() => changeLetterLanguage(l)}
                  className={`min-h-9 rounded-full border px-3 text-xs font-semibold ${data.language === l ? "border-indigo-600 bg-indigo-50 text-indigo-700" : "border-slate-200 text-slate-600 dark:border-slate-600 dark:text-slate-200"}`}
                >
                  {{ en: t.english, bn: t.bangla, pt: "Português", es: "Español", fr: "Français" }[l]}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-300">{t.fromCvNote}</p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_5px_22px_rgba(25,39,75,.045)] sm:p-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelCls} htmlFor="cl-job-title">{t.jobTitle}</label>
                <input id="cl-job-title" className={inputCls} value={data.jobTitle} onChange={(e) => set({ jobTitle: e.target.value })} />
              </div>
              <div>
                <label className={labelCls} htmlFor="cl-company">{t.company}</label>
                <input id="cl-company" className={inputCls} value={data.company} onChange={(e) => set({ company: e.target.value })} />
              </div>
              <div>
                <label className={labelCls} htmlFor="cl-recipient">{t.recipientName}</label>
                <input id="cl-recipient" className={inputCls} value={data.recipientName} onChange={(e) => set({ recipientName: e.target.value })} />
              </div>
              <div>
                <label className={labelCls} htmlFor="cl-date">{t.date}</label>
                <input id="cl-date" className={inputCls} value={data.date} onChange={(e) => set({ date: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="cl-address">{t.address}</label>
                <input id="cl-address" className={inputCls} value={data.address} onChange={(e) => set({ address: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="cl-signature">{t.signatureName}</label>
                <input id="cl-signature" className={inputCls} value={data.signatureName} onChange={(e) => set({ signatureName: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="cl-contact">{t.contact}</label>
                <textarea id="cl-contact" rows={3} className={inputCls} value={data.contact} onChange={(e) => set({ contact: e.target.value })} placeholder={t.contactHint} />
              </div>
            </div>
            <div className="mt-4">
              <span className={labelCls}>{t.accent}</span>
              <div className="flex flex-wrap gap-1.5">
                {ACCENTS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    title={a.label}
                    aria-label={`${t.accent}: ${a.label}`}
                    onClick={() => set({ accent: a.value })}
                    className={`h-8 w-8 rounded-full border-2 transition ${data.accent === a.value ? "scale-110 border-slate-900" : "border-transparent hover:scale-105"}`}
                    style={{ backgroundColor: a.value }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_5px_22px_rgba(25,39,75,.045)] sm:p-5">
            <label className={labelCls} htmlFor="cl-greeting">{t.greeting}</label>
            <input id="cl-greeting" className={inputCls} value={data.greeting} onChange={(e) => set({ greeting: e.target.value })} />
            <label className={`${labelCls} mt-3`} htmlFor="cl-body">{t.body}</label>
            <textarea id="cl-body" rows={12} className={inputCls} value={data.body} onChange={(e) => set({ body: e.target.value })} />
            <label className={`${labelCls} mt-3`} htmlFor="cl-closing">{t.closing}</label>
            <input id="cl-closing" className={inputCls} value={data.closing} onChange={(e) => set({ closing: e.target.value })} />
          </div>
        </div>

        {/* Preview */}
        <div ref={paneRef} className="min-w-0 lg:sticky lg:top-20 lg:self-start">
          <p className="mb-2 text-center text-xs font-medium uppercase tracking-wide text-slate-400 print:hidden">{t.livePreview}</p>
          <div className="qc-preview-pane relative mx-auto w-full overflow-hidden print:hidden" style={{ height: Math.max(1123, previewH) * pScale, maxWidth: 794 * pScale }} tabIndex={0} role="region" aria-label={t.livePreview}>
            <div ref={measureRef} className="absolute left-0 top-0 w-[210mm] origin-top-left" style={{ transform: `scale(${pScale})` }}>
              <article className="min-h-[297mm] bg-white qc-cv-paper p-14 text-left text-slate-800 shadow-xl" style={{ width: "210mm" }}>
                <p className="text-[24px] font-bold leading-tight text-slate-900">{data.signatureName.trim() || coverLetterYourName(data.language)}</p>
                {contactLines.length > 0 && <p className="mt-1.5 text-[10.5px] leading-relaxed text-slate-500">{contactLines.join("  ·  ")}</p>}
                <div className="mt-3 h-[2px] w-full" style={{ backgroundColor: data.accent }} />
                {data.date.trim() && <p className="mt-4 text-right text-[11px] text-slate-500">{data.date.trim()}</p>}
                {recipientLines.length > 0 && (
                  <div className="mt-3 space-y-0.5 text-[11.5px] leading-relaxed text-slate-700">
                    {recipientLines.map((line, i) => (
                      <p key={i} className={i === 0 ? "font-bold text-slate-900" : undefined}>{line}</p>
                    ))}
                  </div>
                )}
                {subject && <p className="mt-4 text-[12px] font-bold" style={{ color: data.accent }}>{subject}</p>}
                {data.greeting.trim() && <p className="mt-4 text-[12px] text-slate-800">{data.greeting.trim()}</p>}
                <div className="mt-2.5 space-y-3 text-[12px] leading-relaxed text-slate-700">
                  {paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {data.closing.trim() && <p className="mt-4 text-[12px] text-slate-700">{data.closing.trim()}</p>}
                <p className="mt-6 text-[12.5px] font-bold text-slate-900">{data.signatureName.trim() || coverLetterYourName(data.language)}</p>
              </article>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-14 print:hidden">
        <h2 className="text-center text-2xl font-bold">{t.howTitle}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {t.howSteps.map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
              <h3 className="font-bold text-slate-900">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-3xl print:hidden">
        <h2 className="text-center text-2xl font-bold">{t.faqTitle}</h2>
        <div className="mt-4 space-y-3">
          {t.faqs.map(([q, a]) => (
            <details key={q} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700">
              <summary className="cursor-pointer font-semibold text-slate-900 dark:text-slate-100">{q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

function defaultDate(language: CoverLetterLanguage): string {
  try {
    return new Date().toLocaleDateString({ en: "en-GB", bn: "bn-BD", pt: "pt-PT", es: "es-ES", fr: "fr-FR" }[language], { day: "numeric", month: "long", year: "numeric" });
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}
