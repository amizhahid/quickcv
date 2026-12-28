"use client";

import Link from "next/link";
import {
  ArrowRight, CheckCircle2, Download, Link2, MousePointerClick,
  ShieldCheck, Sparkles, Wallet,
} from "lucide-react";
import CVPreview from "@/components/CVPreview";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import { TEMPLATES, sampleCV, type TemplateId } from "@/lib/cv";
import { useLanguage } from "@/components/LanguageProvider";
import { LANDING_STRINGS } from "@/lib/i18n";

const stepIcons = [MousePointerClick, Sparkles, Download];
const featureIcons = [Download, Link2, ShieldCheck, Wallet];

function TemplateMock({ id }: { id: TemplateId }) {
  if (id === "modern") {
    return (
      <div className="flex h-40 overflow-hidden rounded-lg border border-slate-200 bg-white text-left">
        <div className="w-1/3 space-y-2 bg-indigo-900 p-3">
          <div className="h-2.5 w-3/4 rounded bg-white/80" />
          <div className="h-1.5 w-1/2 rounded bg-white/40" />
          <div className="pt-3 space-y-1.5">
            <div className="h-1.5 w-full rounded bg-white/50" />
            <div className="h-1.5 w-5/6 rounded bg-white/50" />
            <div className="h-1.5 w-4/6 rounded bg-white/50" />
          </div>
        </div>
        <div className="flex-1 space-y-2 p-3">
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-2/3 rounded bg-slate-200" />
          <div className="pt-2 h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-5/6 rounded bg-slate-200" />
        </div>
      </div>
    );
  }
  if (id === "executive") {
    return (
      <div className="h-40 rounded-lg border border-slate-200 bg-white p-4 text-left">
        <div className="mx-auto h-3 w-1/2 rounded bg-slate-800" />
        <div className="mx-auto mt-2 h-1.5 w-1/3 rounded bg-slate-300" />
        <div className="mt-3 space-y-0.5">
          <div className="h-px w-full bg-indigo-700" />
          <div className="h-px w-full bg-slate-300" />
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-5/6 rounded bg-slate-200" />
          <div className="h-1.5 w-2/3 rounded bg-slate-200" />
        </div>
      </div>
    );
  }
  if (id === "creative") {
    return (
      <div className="h-40 overflow-hidden rounded-lg border border-slate-200 bg-white text-left">
        <div className="flex items-center gap-3 bg-indigo-700 p-3">
          <div className="h-9 w-9 shrink-0 rounded-full bg-white/70" />
          <div className="space-y-1.5">
            <div className="h-2.5 w-24 rounded bg-white/90" />
            <div className="h-1.5 w-16 rounded bg-white/50" />
          </div>
        </div>
        <div className="space-y-2 p-3">
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-2/3 rounded bg-slate-200" />
        </div>
      </div>
    );
  }
  if (id === "compact") {
    return (
      <div className="h-40 rounded-lg border border-slate-200 bg-white p-3 text-left">
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-1/3 rounded bg-slate-800" />
          <div className="h-6 w-6 rounded bg-slate-200" />
        </div>
        <div className="mt-1 h-px w-full bg-slate-300" />
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-4/5 rounded bg-slate-200" />
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-3/5 rounded bg-slate-200" />
          <div className="h-1.5 w-5/6 rounded bg-slate-200" />
        </div>
      </div>
    );
  }
  if (id === "minimal") {
    return (
      <div className="h-40 rounded-lg border border-slate-200 bg-white p-4 text-left">
        <div className="h-3 w-1/2 rounded bg-slate-700" />
        <div className="mt-2 h-1.5 w-1/3 rounded bg-slate-300" />
        <div className="mt-5 space-y-2">
          <div className="h-1.5 w-full rounded bg-slate-100 border border-slate-100" />
          <div className="h-1.5 w-full rounded bg-slate-100 border border-slate-100" />
          <div className="h-1.5 w-2/3 rounded bg-slate-100 border border-slate-100" />
        </div>
      </div>
    );
  }
  return (
    <div className="h-40 rounded-lg border border-slate-200 bg-white p-4 text-left">
      <div className="mx-auto h-3 w-1/2 rounded bg-slate-800" />
      <div className="mx-auto mt-2 h-1.5 w-1/3 rounded bg-indigo-300" />
      <div className="mx-auto mt-3 h-px w-full bg-indigo-600" />
      <div className="mt-4 space-y-2">
        <div className="h-1.5 w-full rounded bg-slate-200" />
        <div className="h-1.5 w-full rounded bg-slate-200" />
        <div className="h-1.5 w-2/3 rounded bg-slate-200" />
      </div>
    </div>
  );
}

export default function Home() {
  const { lang } = useLanguage();
  const L = LANDING_STRINGS[lang];
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" aria-label="QuickCV.cv home">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#how" className="hover:text-slate-900">{L.navHow}</a>
            <Link href="/templates" className="hover:text-slate-900">{L.navTemplates}</Link>
            <a href="#faq" className="hover:text-slate-900">{L.navFaq}</a>
          </nav>
          <div className="flex items-center gap-4">
            <AuthNav />
            <Link href="/builder" className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 sm:flex">
              {L.createMyCv} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 lg:grid-cols-2 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <CheckCircle2 size={14} /> {L.badge}
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {L.heroTitleA}{" "}
            <span className="text-indigo-600">{L.heroTitleAccent}</span> {L.heroTitleB}
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
            {L.heroBody}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/builder" className="flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-500">
              {L.heroCta} <ArrowRight size={18} />
            </Link>
            <a href="#templates" className="rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">
              {L.seeTemplates}
            </a>
          </div>
          <ul className="mt-6 space-y-1.5 text-sm text-slate-500">
            {L.bullets.map((t) => (
              <li key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="shrink-0 text-emerald-500" /> {t}</li>
            ))}
          </ul>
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
      <section id="how" className="scroll-mt-24 border-y border-slate-100 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">{L.howTitle}</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">{L.howSub}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {L.steps.map((s, i) => {
              const Icon = stepIcons[i] ?? Sparkles;
              return (
                <div key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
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
            <div key={t.id} className="rounded-2xl border border-slate-200 p-5 shadow-sm transition hover:shadow-md">
              <TemplateMock id={t.id} />
              <h3 className="mt-4 font-bold">{t.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{t.blurb}</p>
              <Link href={`/builder?template=${t.id}`} className="mt-4 inline-flex items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
                {L.useTemplate} <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center">
          <Link href="/templates" className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
            {L.navTemplates} — {L.useTemplate.toLowerCase()} <ArrowRight size={16} />
          </Link>
          <Link href="/examples" className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
            {L.examplesLink} <ArrowRight size={16} />
          </Link>
          <Link href="/guides" className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
            {L.guidesLink} <ArrowRight size={16} />
          </Link>
        </p>
      </section>

      {/* Features */}
      <section className="border-y border-slate-100 bg-slate-50 py-16">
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
          <Link href="/builder" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
            {L.ctaButton} <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-slate-500">
          <Logo markSize={28} />
          <p>{L.footerTagline}</p>
          <span className="flex items-center gap-4">
            <AuthNav />
            <Link href="/builder" className="font-semibold text-indigo-600 hover:text-indigo-500">{L.startCv}</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
