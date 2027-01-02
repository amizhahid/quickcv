"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight, Briefcase, CheckCircle2, ChevronDown, Download, FileText, IdCard, Link2, MousePointerClick,
  Newspaper, ShieldCheck, Sparkles, Trophy, Wallet,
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
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <ScaledPreview data={{ ...sampleCV, template: id }} heightClass="h-[210px]" innerClassName="scale-[0.34] min-[400px]:scale-[0.42]" />
    </div>
  );
}

export default function HomeClient() {
  const { lang, localizedHref } = useLanguage();
  const L = LANDING_STRINGS[lang];
  const t = SITE_CHROME_STRINGS[lang];
  const templateCopy = TEMPLATE_PAGE_STRINGS[lang].templates;
  const tplPage = TEMPLATE_PAGE_STRINGS[lang];
  const [cat, setCat] = useState<"international"|"bd-asia">("bd-asia");
  return (
    <div className="qc-page overflow-x-clip">
      {/* Nav */}
{/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:gap-12 lg:grid-cols-[1.02fr_.98fr] lg:pb-20 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-100">
            <CheckCircle2 size={14} /> {L.badge}
          </span>
          <h1 className="qc-heading mt-5 text-[2.55rem] leading-[1.05] sm:text-6xl">
            {L.heroTitleA}{" "}
            <span className="text-emerald-700">{L.heroTitleAccent}</span> {L.heroTitleB}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
            {L.heroBody}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href={localizedHref("/builder")} className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#047857] px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-200 transition hover:-translate-y-0.5 hover:bg-[#065f46] active:scale-[.98]">
              {L.heroCta} <ArrowRight size={18} />
            </Link>
            <a href="#templates" className="flex min-h-[52px] items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 active:scale-[.98]">
              {L.seeTemplates}
            </a>
          </div>
          <ul className="mt-6 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
            {L.bullets.map((t) => (
              <li key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="shrink-0 text-emerald-500" /> {t}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {L.stats.map((s) => (
              <span key={s} className="qc-trust-chip">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Live product preview */}
        <div className="relative" aria-hidden>
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-emerald-100 via-amber-50 to-teal-50" />
          <div className="relative h-[410px] overflow-hidden sm:h-[540px]">
            <div className="absolute left-1/2 top-0 w-[210mm] origin-top -translate-x-1/2 scale-[0.36] sm:scale-[0.5]">
              <CVPreview data={sampleCV} />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent" />
          </div>
          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-slate-100 bg-white px-4 py-2 text-sm font-semibold shadow-lg">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" /> {L.liveBadge}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-24 border-y border-slate-200/70 bg-[#f0f3fa] py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">{L.howTitle}</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">{L.howSub}</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {L.steps.map((s, i) => {
              const Icon = stepIcons[i] ?? Sparkles;
              return (
                <div key={s.title} className="qc-card p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon size={22} /></span>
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
        <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">{L.templatesTitle}</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">{L.templatesSub}</p>
        <div className="mt-8 flex justify-center gap-2" role="tablist" aria-label="Template category">
          {(["bd-asia","international"] as const).map((c)=>(
            <button key={c} role="tab" aria-selected={cat===c} onClick={()=>setCat(c)} className={`min-h-[48px] rounded-full px-5 text-sm font-bold transition active:scale-[.98] ${cat===c?"bg-emerald-700 text-white shadow-lg shadow-emerald-200":"bg-white text-slate-700 ring-1 ring-slate-200"}`}>{c==="bd-asia"?tplPage.tplCatBdAsia:tplPage.tplCatIntl}</button>
          ))}
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.filter((t)=>t.category===cat).map((t) => (
            <div key={t.id} className="qc-card flex flex-col p-5 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
              <TemplateMock id={t.id} />
              <h3 className="mt-4 font-bold">{templateCopy[t.id].name}</h3>
              <p className="mt-1 text-sm text-slate-600">{templateCopy[t.id].description}</p>
              <Link href={localizedHref(`/builder?template=${t.id}`)} className="mt-auto inline-flex min-h-[44px] items-center gap-1.5 pt-3 font-semibold text-emerald-700 hover:text-emerald-500">
                {L.useTemplate} <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center">
          <Link href={localizedHref("/templates")} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-500">
            {L.navTemplates} — {L.useTemplate.toLowerCase()} <ArrowRight size={16} />
          </Link>
          <Link href={localizedHref("/examples")} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-500">
            {L.examplesLink} <ArrowRight size={16} />
          </Link>
          <Link href={localizedHref("/guides")} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-500">
            {L.guidesLink} <ArrowRight size={16} />
          </Link>
          <Link href={localizedHref("/govt-job-cv")} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-500">
            {t.govtJobCv} <ArrowRight size={16} />
          </Link>
          <Link href={localizedHref("/cv-score-checker")} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-500">
            {t.cvScore} <ArrowRight size={16} />
          </Link>
          <Link href={localizedHref("/cover-letter-examples")} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-500">
            {t.coverExamples} <ArrowRight size={16} />
          </Link>
        </p>
      </section>

      {/* Tools */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">{t.tools}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/photo-resizer", label: t.photoResizer, plain: false, Icon: IdCard, benefit: lang==="bn" ? "ছবি ও signature exact pixel + KB সাইজে" : "Photo & signature at exact pixel + KB size" },
            { href: "/cover-letter", label: t.coverLetter, plain: false, Icon: FileText, benefit: lang==="bn" ? "বাংলা / English, PDF + Word" : "Bangla / English, PDF + Word" },
            { href: "/biodata", label: t.biodata, plain: true, Icon: IdCard, benefit: lang==="bn" ? "বিয়ের বায়োডাটা ছবিসহ, সাথে সাথে PDF" : "Marriage biodata with photo, instant PDF" },
            { href: "/circulars", label: t.circulars, plain: true, Icon: Newspaper, benefit: lang==="bn" ? "BCS, ব্যাংক, সরকারি — deadline সহ" : "BCS, bank, govt — with deadlines" },
            { href: "/cv-score-checker", label: t.cvScore, plain: false, Icon: Sparkles, benefit: lang==="bn" ? "Circular অনুযায়ী CV score ও missing keyword" : "CV score & missing keywords vs the circular" },
            { href: "/govt-job-cv", label: t.govtJobCv, plain: false, Icon: Briefcase, benefit: lang==="bn" ? "সরকারি ফরম্যাটে CV, declaration সহ" : "Govt-format CV with declaration" },
            { href: "/result-admit-card", label: t.resultAdmit, plain: true, Icon: Trophy, benefit: lang==="bn" ? "Official admit card ও result link" : "Official admit card & result links" },
            { href: "/cover-letter-examples", label: t.coverExamples, plain: false, Icon: FileText, benefit: lang==="bn" ? "Bank, govt, teacher উদাহরণ" : "Bank, govt & teacher examples" },
          ].map((c) => (
            <Link key={c.href} href={c.plain ? c.href : localizedHref(c.href)} className="qc-card group flex min-h-[132px] flex-col p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><c.Icon size={22} /></span>
              <span className="mt-4 flex items-center justify-between gap-3"><h3 className="font-bold">{c.label}</h3><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-700 group-hover:text-white"><ArrowRight size={16} /></span></span>
              <span className="mt-1 text-sm text-slate-600">{c.benefit}</span>
            </Link>
          ))}
        </div>
        <div className="qc-circ-strip mt-6">
          <div>
            <h3 className="text-xl font-bold">{lang==="bn" ? "চলমান সার্কুলার — deadline মিস করবেন না" : "Running circulars — don't miss the deadline"}</h3>
            <p className="mt-1 text-sm opacity-90">{lang==="bn" ? "Official source যাচাই করে আবেদন করুন, CV বানান এখানেই ফ্রিতে।" : "Verify on the official source, make your CV here free."}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="qc-circ-chip">52nd BCS · <b>31 Jan</b></span>
              <span className="qc-circ-chip">Bangladesh Bank AD · <b>17 Jan</b></span>
              <span className="qc-circ-chip">BPSC Non-Cadre · <b>20 Jan</b></span>
            </div>
          </div>
          <Link href="/circulars" className="qc-btn-amber">{lang==="bn" ? "সব সার্কুলার →" : "All circulars →"}</Link>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-slate-200/70 bg-[#f0f3fa] py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">{L.featuresTitle}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {L.features.map((f, i) => {
              const Icon = featureIcons[i] ?? ShieldCheck;
              return (
                <div key={f.title} className="qc-card p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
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
        <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">{L.faqTitle}</h2>
        <div className="mt-8 space-y-3">
          {L.faqs.map(([q, a]) => (
            <details key={q} className="qc-card group px-5 py-2 [&_summary::-webkit-details-marker]:hidden">
              <summary className="cursor-pointer list-none justify-between gap-3 py-2 font-semibold">{q}<ChevronDown size={18} className="shrink-0 text-emerald-700 transition-transform group-open:rotate-180" /></summary>
              <p className="pb-3 text-sm leading-relaxed text-slate-600">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 rounded-3xl bg-gradient-to-br from-[#047857] to-[#065f46] px-6 py-10 text-center text-white shadow-xl shadow-emerald-200">
          <h2 className="text-2xl font-bold sm:text-3xl">{L.ctaTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-emerald-100">{L.ctaBody}</p>
          <Link href={localizedHref("/builder")} className="mt-6 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 py-3 text-base font-semibold text-emerald-800 shadow transition hover:bg-emerald-50 active:scale-[.98]">
            {L.ctaButton} <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      
    </div>
  );
}
