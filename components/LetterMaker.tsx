"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, FileText, Save } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { COVER_LETTER_STRINGS } from "@/lib/i18n";
import {
  LETTER_DRAFT_KEY, LETTER_STRINGS, fillLetterText, letterSubjectLine, letterTemplate, letterTemplateIds,
  todayLetterDateForLang, toCoverLetterData, type LetterFields, type LetterKind,
} from "@/lib/letters";
import { CV_DRAFT_KEY } from "@/lib/cover-letter";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-400 sm:text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100";
const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300";

const EMPTY: LetterFields = { name: "", candidate: "", recipient: "", company: "", role: "", contact: "", address: "", date: "" };

function readCvPrefill(): { name: string; contact: string } {
  try {
    const raw = localStorage.getItem(CV_DRAFT_KEY);
    if (!raw) return { name: "", contact: "" };
    const cv = JSON.parse(raw) as Record<string, unknown>;
    const name = typeof cv.fullName === "string" ? cv.fullName.trim() : "";
    const contact = [cv.email, cv.phone, cv.location, cv.website]
      .filter((v): v is string => typeof v === "string" && v.trim().length > 0)
      .join(" · ");
    return { name, contact };
  } catch { return { name: "", contact: "" }; }
}

interface Draft { fields: LetterFields; templateId: string; greeting: string; body: string; closing: string }

export default function LetterMaker({ kind }: { kind: LetterKind }) {
  const { lang } = useLanguage();
  const s = LETTER_STRINGS[lang][kind];
  const c = LETTER_STRINGS[lang].common;
  const ct = COVER_LETTER_STRINGS[lang];
  const templates = letterTemplateIds(kind, lang);
  const [fields, setFields] = useState<LetterFields>(EMPTY);
  const [templateId, setTemplateId] = useState(templates[0].id);
  const [greeting, setGreeting] = useState("");
  const [body, setBody] = useState("");
  const [closing, setClosing] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [docxBusy, setDocxBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const appliedRef = useRef<{ greeting: string; body: string; closing: string } | null>(null);

  const filledParts = useCallback((tplId: string, f: LetterFields) => {
    const t = letterTemplate(kind, lang, tplId);
    return { greeting: fillLetterText(t.greeting, f), body: fillLetterText(t.body, f), closing: t.closing };
  }, [kind, lang]);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    let draft: Draft | null = null;
    try {
      const raw = localStorage.getItem(LETTER_DRAFT_KEY(kind));
      if (raw) draft = JSON.parse(raw) as Draft;
    } catch { draft = null; }
    if (draft && draft.fields && typeof draft.fields === "object") {
      const f = { ...EMPTY, ...draft.fields, date: draft.fields.date || todayLetterDateForLang(lang) };
      setFields(f);
      setTemplateId(draft.templateId || templates[0].id);
      setGreeting(draft.greeting || ""); setBody(draft.body || ""); setClosing(draft.closing || "");
      appliedRef.current = { greeting: draft.greeting || "", body: draft.body || "", closing: draft.closing || "" };
    } else {
      const cv = readCvPrefill();
      const f: LetterFields = { ...EMPTY, name: cv.name, contact: cv.contact, date: todayLetterDateForLang(lang) };
      const parts = filledParts(templates[0].id, f);
      appliedRef.current = parts;
      setFields(f); setTemplateId(templates[0].id);
      setGreeting(parts.greeting); setBody(parts.body); setClosing(parts.closing);
    }
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, lang]);

  useEffect(() => {
    if (!loaded) return;
    const draft: Draft = { fields, templateId, greeting, body, closing };
    try { localStorage.setItem(LETTER_DRAFT_KEY(kind), JSON.stringify(draft)); } catch { /* storage unavailable */ }
    const timer = window.setTimeout(() => setSavedAt(Date.now()), 300);
    return () => window.clearTimeout(timer);
  }, [fields, templateId, greeting, body, closing, loaded, kind]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function updateFields(patch: Partial<LetterFields>) {
    setFields((prev) => {
      const next = { ...prev, ...patch };
      const applied = appliedRef.current;
      if (applied && greeting === applied.greeting && body === applied.body && closing === applied.closing) {
        const parts = filledParts(templateId, next);
        appliedRef.current = parts;
        setGreeting(parts.greeting); setBody(parts.body); setClosing(parts.closing);
      }
      return next;
    });
  }

  function applyTemplate(id: string) {
    const parts = filledParts(id, fields);
    appliedRef.current = parts;
    setTemplateId(id); setGreeting(parts.greeting); setBody(parts.body); setClosing(parts.closing);
  }

  function buildData() {
    return toCoverLetterData(kind, lang, templateId, fields, { greeting, body, closing });
  }

  async function downloadPdf() {
    if (pdfBusy) return;
    setPdfBusy(true); setMsg("");
    try {
      const res = await fetch("/api/cover-letter/pdf", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(buildData()) });
      if (!res.ok) throw new Error(`PDF failed (${res.status})`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const cd = res.headers.get("Content-Disposition") || "";
      const m = cd.match(/filename="([^"]+)"/);
      a.download = m ? m[1] : "letter.pdf";
      document.body.appendChild(a); a.click(); a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      setMsg(ct.pdfReady);
    } catch { setMsg(ct.pdfError); } finally { setPdfBusy(false); }
  }

  async function downloadWord() {
    if (docxBusy) return;
    setDocxBusy(true);
    try {
      const { downloadCoverLetterDocx } = await import("@/lib/cover-letter-docx");
      await downloadCoverLetterDocx(buildData());
    } catch { setMsg(ct.pdfError); } finally { setDocxBusy(false); }
  }

  const contactLines = fields.contact.split("\n").map((l) => l.trim()).filter(Boolean);
  const recipientLines = [fields.recipient, fields.company, fields.address].map((l) => l.trim()).filter(Boolean);
  const paragraphs = body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const subject = letterSubjectLine(kind, lang, templateId, fields);
  const savedLabel = savedAt ? new Date(savedAt).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" }) : null;

  const field = (label: string, key: keyof LetterFields) => (
    <div>
      <label htmlFor={`letter-${key}`} className={labelCls}>{label}</label>
      <input id={`letter-${key}`} value={fields[key]} onChange={(e) => updateFields({ [key]: e.target.value } as Partial<LetterFields>)} className={inputCls} />
    </div>
  );

  return (
    <div>
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">{ct.eyebrow}</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">{s.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{s.intro}</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_5px_22px_rgba(25,39,75,.045)] sm:p-5 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => void downloadPdf()} disabled={pdfBusy} className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#3157d5] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#2446b7] disabled:opacity-60">
                <Download size={16} /> {pdfBusy ? ct.preparingPdf : ct.downloadPdf}
              </button>
              <button type="button" onClick={() => void downloadWord()} disabled={docxBusy} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
                <FileText size={16} /> {docxBusy ? ct.preparingWord : ct.downloadWord}
              </button>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-300"><Save size={13} /> {ct.autosave}{savedLabel ? ` · ${savedLabel}` : ""}</p>
            {msg && <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">{msg}</p>}
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_5px_22px_rgba(25,39,75,.045)] sm:p-5 dark:border-slate-700 dark:bg-slate-900">
            <fieldset>
              <legend className={labelCls}>{c.templateLabel}</legend>
              <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {templates.map((t) => (
                  <button key={t.id} type="button" aria-pressed={templateId === t.id} onClick={() => applyTemplate(t.id)}
                    className={`rounded-xl border px-3 py-2 text-left transition ${templateId === t.id ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40" : "border-slate-200 text-slate-600 hover:border-slate-300 dark:border-slate-600 dark:text-slate-200"}`}>
                    <span className="block text-sm font-semibold">{t.label}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug opacity-75">{t.hint}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {field(s.nameLabel, "name")}
              {kind === "reference" ? field(c.candidateLabel, "candidate") : null}
              {field(c.recipientLabel, "recipient")}
              {field(c.companyLabel, "company")}
              <div className="sm:col-span-2">
                <label htmlFor="letter-role" className={labelCls}>{s.roleLabel}</label>
                <input id="letter-role" value={fields.role} onChange={(e) => updateFields({ role: e.target.value })} className={inputCls} placeholder={s.roleHint} />
              </div>
              {field(c.contactLabel, "contact")}
              {field(c.dateLabel, "date")}
              <div className="sm:col-span-2">{field(c.addressLabel, "address")}</div>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="letter-greeting" className={labelCls}>{c.greetingLabel}</label>
                <input id="letter-greeting" value={greeting} onChange={(e) => setGreeting(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label htmlFor="letter-body" className={labelCls}>{c.bodyLabel}</label>
                <textarea id="letter-body" value={body} onChange={(e) => setBody(e.target.value)} rows={10} className={inputCls + " leading-relaxed"} />
              </div>
              <div>
                <label htmlFor="letter-closing" className={labelCls}>{c.closingLabel}</label>
                <input id="letter-closing" value={closing} onChange={(e) => setClosing(e.target.value)} className={inputCls} />
              </div>
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <div className="mx-auto w-full max-w-[794px] overflow-hidden rounded-sm bg-white shadow-[0_10px_40px_rgba(25,39,75,.12)] ring-1 ring-slate-200 dark:ring-slate-700">
            <div className="px-6 py-8 text-slate-800 sm:px-10 sm:py-10" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
              <p className="text-lg font-bold text-slate-900">{fields.name.trim() || "Your name"}</p>
              {contactLines.length > 0 && <p className="mt-1 text-xs text-slate-500">{contactLines.join("  ·  ")}</p>}
              <div className="mt-3 h-0.5 bg-[#1e3a5f]" />
              {fields.date.trim() && <p className="mt-4 text-right text-xs text-slate-500">{fields.date.trim()}</p>}
              {recipientLines.length > 0 && (
                <div className="mt-4 space-y-0.5 text-sm">
                  {recipientLines.map((line, i) => <p key={i} className={i === 0 ? "font-bold text-slate-900" : "text-slate-600"}>{line}</p>)}
                </div>
              )}
              <p className="mt-4 text-sm font-bold text-[#1e3a5f]">{subject}</p>
              {greeting.trim() && <p className="mt-4 text-sm">{greeting.trim()}</p>}
              {paragraphs.map((p, i) => <p key={i} className="mt-3 whitespace-pre-wrap text-sm leading-relaxed">{p}</p>)}
              {closing.trim() && <p className="mt-4 text-sm">{closing.trim()}</p>}
              <p className="mt-6 text-sm font-bold text-slate-900">{fields.name.trim() || "Your name"}</p>
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto mt-12 grid max-w-4xl gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold">{s.tipsHeading}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {s.tips.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold">{s.stepsHeading}</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {s.steps.map((t) => <li key={t}>{t}</li>)}
          </ol>
        </div>
      </section>
    </div>
  );
}
