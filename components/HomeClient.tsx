"use client";

import Link from "next/link";
import {
  ArrowRight, CheckCircle2, Download, Link2, MousePointerClick,
  ShieldCheck, Sparkles, Wallet,
} from "lucide-react";
import CVPreview from "@/components/CVPreview";
import ScaledPreview from "@/components/ScaledPreview";
import { TEMPLATES, sampleCV, type TemplateId } from "@/lib/cv";
import { useLanguage } from "@/components/LanguageProvider";
import { LANDING_STRINGS, SITE_CHROME_STRINGS, TEMPLATE_PAGE_STRINGS } from "@/lib/i18n";

const stepIcons = [MousePointerClick, Sparkles, Download];
const featureIcons = [Download, Link2, ShieldCheck, Wallet];

function TemplateMock({ id }: { id: TemplateId }) {
  return (
    <div className="overflow-hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <ScaledPreview data={{ ...sampleCV, template: id }} heightClass="h-[168px]" innerClassName="scale-[0.34] min-[400px]:scale-[0.42]" />
    </div>
  );
}

export default function HomeClient() {
  const { lang, localizedHref } = useLanguage();
  const L = LANDING_STRINGS[lang];
  const t = SITE_CHROME_STRINGS[lang];
  const templateCopy = TEMPLATE_PAGE_STRINGS[lang].templates;
  return (
    <div className="qc-page overflow-x-clip">
      {/* Nav */}
{/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-12 lg:grid-cols-[1.02fr_.98fr] lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <CheckCircle2 size={14} /> {L.badge}
          </span>
          <h1 className="qc-heading mt-5 text-4xl sm:text-6xl">
            {L.heroTitleA}{" "}
            <span className="text-indigo-600">{L.heroTitleAccent}</span> {L.heroTitleB}
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
            {L.heroBody}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={localizedHref("/builder")} className="flex items-center gap-2 rounded-xl bg-[#3157d5] px-6 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-[#2446b7]">
              {L.heroCta} <ArrowRight size={18} />
            </Link>
            <a href="#templates" className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50">
              {L.seeTemplates}
            </a>
          </div>
          <ul className="mt-6 space-y-1.5 text-sm text-slate-500">
            {L.bullets.map((t) => (
              <li key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="shrink-0 text-emerald-500" /> {t}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {L.stats.map((s) => (
              <span key={s} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Live product preview */}
        <div className="relative" aria-hidden>
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-indigo-100 via-white to-emerald-50" />
          <div className="relative h-[410px] overflow-hidden sm:h-[540px]">
            <div className="absolute left-1/2 top-0 w-[210mm] origin-top -translate-x-1/2 scale-[0.36] sm:scale-[0.5]">
              <CVPreview data={sampleCV} />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent" />
          </div>
          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-lg">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" /> {L.liveBadge}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-24 border-y border-slate-200/70 bg-[#f0f3fa] py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">{L.howTitle}</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">{L.howSub}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {L.steps.map((s, i) => {
              const Icon = stepIcons[i] ?? Sparkles;
              return (
                <div key={s.title} className="qc-card p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon size={22} /></span>
                  <h3 className="mt-4 font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
        <h2 className="text-center text-3xl font-bold">{L.templatesTitle}</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">{L.templatesSub}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TEMPLATES.map((t) => (
            <div key={t.id} className="qc-card p-5 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
              <TemplateMock id={t.id} />
              <h3 className="mt-4 font-bold">{templateCopy[t.id].name}</h3>
              <p className="mt-1 text-sm text-slate-600">{templateCopy[t.id].description}</p>
              <Link href={localizedHref(`/builder?template=${t.id}`)} className="mt-4 inline-flex items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
                {L.useTemplate} <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center">
          <Link href={localizedHref("/templates")} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
            {L.navTemplates} — {L.useTemplate.toLowerCase()} <ArrowRight size={16} />
          </Link>
          <Link href={localizedHref("/examples")} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
            {L.examplesLink} <ArrowRight size={16} />
          </Link>
          <Link href={localizedHref("/guides")} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
            {L.guidesLink} <ArrowRight size={16} />
          </Link>
          <Link href={localizedHref("/govt-job-cv")} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
            {t.govtJobCv} <ArrowRight size={16} />
          </Link>
          <Link href={localizedHref("/cv-score-checker")} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
            {t.cvScore} <ArrowRight size={16} />
          </Link>
          <Link href={localizedHref("/cover-letter-examples")} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
            {t.coverExamples} <ArrowRight size={16} />
          </Link>
        </p>
      </section>

      {/* Tools */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">{t.tools}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/biodata", label: t.biodata, plain: true },
            { href: "/result-admit-card", label: t.resultAdmit, plain: true },
            { href: "/circulars", label: t.circulars, plain: true },
            { href: "/govt-job-cv", label: t.govtJobCv, plain: false },
            { href: "/cv-score-checker", label: t.cvScore, plain: false },
            { href: "/cover-letter-examples", label: t.coverExamples, plain: false },
          ].map((c) => (
            <Link key={c.href} href={c.plain ? c.href : localizedHref(c.href)} className="qc-card group p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
              <h3 className="font-bold">{c.label}</h3>
              <span className="mt-3 inline-flex items-center gap-1.5 font-semibold text-indigo-600 group-hover:text-indigo-500">{c.label} <ArrowRight size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-slate-200/70 bg-[#f0f3fa] py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">{L.featuresTitle}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {L.features.map((f, i) => {
              const Icon = featureIcons[i] ?? ShieldCheck;
              return (
                <div key={f.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600"><Icon size={20} /></span>
                  <h3 className="mt-3 font-bold">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-16">
        <h2 className="text-center text-3xl font-bold">{L.faqTitle}</h2>
        <div className="mt-8 space-y-3">
          {L.faqs.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-slate-200 p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">{L.ctaTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">{L.ctaBody}</p>
          <Link href={localizedHref("/builder")} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
            {L.ctaButton} <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      
    </div>
  );
}
