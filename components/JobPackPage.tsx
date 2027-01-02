"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, CheckCircle2, ChevronRight, Copy } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { EXAMPLE_CARD_STRINGS, GUIDE_CARD_STRINGS, JOB_PACK_STRINGS } from "@/lib/i18n";
import { getJobPack, getJobPackCopy, jobPackJsonLd } from "@/lib/job-packs";
import { getGuide } from "@/lib/guides";

async function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      /* fall back to execCommand below */
    }
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  document.body.removeChild(area);
}

export default function JobPackPage({ slug }: { slug: string }) {
  const { lang, localizedHref } = useLanguage();
  const pack = getJobPack(slug);
  const [copied, setCopied] = useState<string | null>(null);
  if (!pack) return null;

  const t = JOB_PACK_STRINGS[lang];
  const copy = getJobPackCopy(pack, lang);
  const jsonLd = jobPackJsonLd(slug);
  const exampleCard = (EXAMPLE_CARD_STRINGS as any)[lang]?.[pack.exampleSlug] as {title:string;description:string}|undefined;
  const guideCard = (GUIDE_CARD_STRINGS as any)[lang]?.[pack.guideSlug] as {title:string;description:string}|undefined;
  const builderHref = localizedHref(`/builder?job=${pack.slug}`);

  async function handleCopy(key: string, text: string) {
    try {
      await copyText(text);
      setCopied(key);
      window.setTimeout(() => setCopied((current) => (current === key ? null : current)), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div className="qc-page">
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <main className="mx-auto max-w-4xl px-4 py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href={localizedHref("/")} className="hover:text-slate-900">{t.home}</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="font-medium text-slate-900">{t.jobs[pack.slug as keyof typeof t.jobs]}</span>
        </nav>

        <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-indigo-600">{copy.eyebrow}</p>
        <h1 className="mt-2 break-words text-3xl font-bold leading-tight sm:text-4xl">{copy.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">{copy.intro}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={builderHref} className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-xl bg-[#3157d5] px-5 py-3 font-semibold text-white hover:bg-[#2446b7]">
            <span className="min-w-0 break-words">{t.ctaButton}</span> <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">{t.whatToInclude}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {copy.include.map((item) => (
              <li key={item} className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" /> <span className="min-w-0 break-words">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="text-2xl font-bold">{t.readyLines}</h2>
          <div className="mt-5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">{t.objective}</h3>
            <div className="mt-2 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="min-w-0 flex-1 break-words text-sm leading-relaxed text-slate-800">{copy.objective}</p>
              <button type="button" onClick={() => void handleCopy("objective", copy.objective)} aria-label={`${t.copy}: ${t.objective}`} className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                {copied === "objective" ? <Check size={14} className="text-emerald-600" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copied === "objective" ? t.copied : t.copy}</span>
              </button>
            </div>
          </div>
          <div className="mt-5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">{t.duties}</h3>
            <ul className="mt-2 space-y-2">
              {copy.duties.map((duty, index) => (
                <li key={duty} className="flex items-start gap-3 rounded-xl border border-slate-200 p-3">
                  <p className="min-w-0 flex-1 break-words text-sm leading-relaxed text-slate-700">{duty}</p>
                  <button type="button" onClick={() => void handleCopy(`duty-${index}`, duty)} aria-label={`${t.copy}: ${duty}`} className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                    {copied === `duty-${index}` ? <Check size={14} className="text-emerald-600" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                    <span>{copied === `duty-${index}` ? t.copied : t.copy}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">{t.structure}</h2>
          <ol className="mt-4 space-y-3">
            {copy.structure.map((item, index) => (
              <li key={item.label} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-700">{index + 1}</span>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900">{item.label}</h3>
                  <p className="mt-1 break-words text-sm leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {copy.interview && copy.interview.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">{{ en: "Interview questions for this role", bn: "এই পদের ইন্টারভিউ প্রশ্ন", pt: "Perguntas de entrevista para esta função", es: "Preguntas de entrevista para este puesto", fr: "Questions d'entretien pour ce poste" }[lang] ?? "Interview questions for this role"}</h2>
            <div className="mt-4 space-y-3">
              {copy.interview.map(([question, answer]) => (
                <details key={question} className="rounded-xl border border-slate-200 bg-white p-4">
                  <summary className="cursor-pointer font-semibold text-slate-900">{question}</summary>
                  <p className="mt-2 break-words text-sm leading-relaxed text-slate-600">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12 grid gap-4 sm:grid-cols-2">
          <Link href={localizedHref(`/examples/${pack.exampleSlug}`)} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md">
            <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">{t.relatedExample}</span>
            <span className="mt-1 block font-bold text-slate-900 group-hover:text-indigo-700">{exampleCard?.title ?? pack.exampleSlug.replace(/-/g, " ")}</span>
          </Link>
          <Link href={localizedHref(`/guides/${pack.guideSlug}`)} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md">
            <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">{t.relatedGuide}</span>
            <span className="mt-1 block font-bold text-slate-900 group-hover:text-indigo-700">{guideCard?.title ?? getGuide(pack.guideSlug)?.title ?? pack.guideSlug.replace(/-/g, " ")}</span>
          </Link>
          <Link href={localizedHref("/cv-score-checker")} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md">
            <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Free tool</span>
            <span className="mt-1 block font-bold text-slate-900 group-hover:text-indigo-700">CV Score Checker</span>
          </Link>
          <Link href={localizedHref("/cover-letter-examples")} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md">
            <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Free tool</span>
            <span className="mt-1 block font-bold text-slate-900 group-hover:text-indigo-700">Cover Letter Examples</span>
          </Link>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">{t.faq}</h2>
          <div className="mt-4 space-y-3">
            {copy.faqs.map(([question, answer]) => (
              <details key={question} className="rounded-xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-slate-900">{question}</summary>
                <p className="mt-2 break-words text-sm leading-relaxed text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-12 rounded-[24px] bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold">{t.ctaTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">{t.ctaBody}</p>
          <Link href={builderHref} className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
            {t.ctaButton} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </main>
    </div>
  );
}
