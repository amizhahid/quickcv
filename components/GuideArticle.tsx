"use client";

import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Clock } from "lucide-react";
import { GUIDES, getGuide } from "@/lib/guides";
import { useLanguage } from "@/components/LanguageProvider";
import { EXAMPLE_CARD_STRINGS, GUIDE_CARD_STRINGS } from "@/lib/i18n";

const UI = {
  en: { home:"Home", guides:"CV Guides", author:"QuickCV.cv guides", faq:"Frequently asked questions", practice:"Put this into practice — free", practiceBody:"Open the builder, apply the guide, download your PDF.", build:"Build my CV", examples:"See examples", more:"More guides" },
  pt: { home:"Início", guides:"Guias de CV", author:"Guias QuickCV.cv", faq:"Perguntas frequentes", practice:"Ponha isto em prática — grátis", practiceBody:"Abra o editor, aplique o guia e descarregue o seu PDF.", build:"Criar o meu CV", examples:"Ver exemplos", more:"Mais guias" },
  es: { home:"Inicio", guides:"Guías de CV", author:"Guías de QuickCV.cv", faq:"Preguntas frecuentes", practice:"Ponlo en práctica — gratis", practiceBody:"Abre el editor, aplica la guía y descarga tu PDF.", build:"Crear mi CV", examples:"Ver ejemplos", more:"Más guías" },
  fr: { home:"Accueil", guides:"Guides CV", author:"Guides QuickCV.cv", faq:"Questions fréquentes", practice:"Mettez ces conseils en pratique — gratuitement", practiceBody:"Ouvrez l’éditeur, appliquez le guide et téléchargez votre PDF.", build:"Créer mon CV", examples:"Voir les exemples", more:"Autres guides" },
  bn: { home:"হোম", guides:"CV গাইড", author:"QuickCV.cv গাইড", faq:"সাধারণ জিজ্ঞাসা", practice:"বিনামূল্যে পরামর্শগুলো কাজে লাগান", practiceBody:"বিল্ডার খুলুন, গাইড অনুসরণ করুন এবং PDF ডাউনলোড করুন।", build:"আমার CV তৈরি করুন", examples:"নমুনা দেখুন", more:"আরও গাইড" },
} as const;

export default function GuideArticle({ slug }: { slug: string }) {
  const { lang, localizedHref } = useLanguage();
  const guide = getGuide(slug);
  if (!guide) return null;
  const t = UI[lang];
  const body = lang === "en" ? guide : (guide.bodyTranslations?.[lang] ?? guide);
  const card = GUIDE_CARD_STRINGS[lang][slug as keyof typeof GUIDE_CARD_STRINGS.en] ?? { title: guide.title, description: guide.description, minutes: String(guide.minutes ?? "4").replace(/\s*min read/i,""), readTimeLabel: lang === "bn" ? "মিনিট পড়তে" : "min read" };
  const others = GUIDES.filter((g) => g.slug !== guide.slug);
  const relatedByGuide: Record<string, string[]> = {
    "cv-summary": ["marketing", "teacher", "developer"],
    "ats-keywords": ["developer", "marketing", "accountant"],
    "one-page-cv": ["manager", "student", "driver"],
    "cover-letter": ["student", "marketing", "sales"],
    "cv-mistakes": ["teacher", "accountant", "administrator"],
    "career-change-cv": ["manager", "electrician", "nurse"],
    "no-experience-cv": ["student", "receptionist", "cashier"],
  };
  const relatedExamples = (relatedByGuide[slug] ?? ["student", "developer"]).map((exampleSlug) => ({
    slug: exampleSlug,
    title: EXAMPLE_CARD_STRINGS[lang][exampleSlug as keyof typeof EXAMPLE_CARD_STRINGS.en]?.title ?? exampleSlug,
  }));
  const title = card.title;
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
        <Link href={localizedHref("/")} className="hover:text-slate-900">{t.home}</Link>
        <ChevronRight size={14} />
        <Link href={localizedHref("/guides")} className="hover:text-slate-900">{t.guides}</Link>
        <ChevronRight size={14} />
        <span className="font-medium text-slate-900">{title}</span>
      </nav>
      <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
      <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-slate-400"><Clock size={14} /> {card.minutes} {card.readTimeLabel} · {t.author}</p>
      <p className="mt-3 leading-relaxed text-slate-600">{card.description}</p>
      <article className="mt-8 space-y-10">
        {body.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-bold">{section.heading}</h2>
            {section.paragraphs.map((p, i) => <p key={i} className="mt-3 leading-relaxed text-slate-700">{p}</p>)}
            {section.bullets && <ul className="mt-3 space-y-1.5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              {section.bullets.map((b) => <li key={b} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700"><Check size={16} className="mt-0.5 shrink-0 text-emerald-500" /> {b}</li>)}
            </ul>}
          </section>
        ))}
      </article>
      <section className="mt-14">
        <h2 className="text-2xl font-bold">{t.faq}</h2>
        <div className="mt-6 space-y-3">{body.faqs.map(([q, a]) => <details key={q} className="group rounded-2xl border border-slate-200 p-5 [&_summary::-webkit-details-marker]:hidden"><summary className="min-h-[28px] cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-sm leading-relaxed text-slate-600">{a}</p></details>)}</div>
      </section>
      <div className="mt-14 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-bold sm:text-3xl">{t.practice}</h2>
        <p className="mx-auto mt-2 max-w-md text-indigo-100">{t.practiceBody}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href={localizedHref("/builder")} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">{t.build} <ArrowRight size={18} /></Link>
          <Link href={localizedHref("/examples")} className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">{t.examples}</Link><Link href={localizedHref("/templates")} className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">Free CV templates</Link>
          <Link href={localizedHref("/cv-score-checker")} className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">CV Score Checker</Link>
          <Link href={localizedHref("/cover-letter-examples")} className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">Cover Letter Examples</Link>
          {lang === "bn" && <Link href={localizedHref("/govt-job-cv")} className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">Government Job CV</Link>}
        </div>
      </div>
      <section className="mt-14">
        <h2 className="text-center text-2xl font-bold">{t.examples}</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">{relatedExamples.map((e) => (
          <Link key={e.slug} href={localizedHref(`/examples/${e.slug}`)} className="rounded-2xl border border-slate-200 p-5 text-center shadow-sm transition hover:border-indigo-300 hover:shadow-md"><span className="font-bold">{e.title}</span></Link>
        ))}</div>
      </section>
      <section className="mt-14">
        <h2 className="text-center text-2xl font-bold">{t.more}</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">{others.map((g) => {
          const other = GUIDE_CARD_STRINGS[lang][g.slug as keyof typeof GUIDE_CARD_STRINGS.en] ?? { title: g.title, minutes: String(g.minutes ?? "4").replace(/\s*min read/i,""), readTimeLabel: lang === "bn" ? "মিনিট পড়তে" : "min read" };
          return <Link key={g.slug} href={localizedHref(`/guides/${g.slug}`)} className="rounded-2xl border border-slate-200 p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"><span className="font-bold">{other.title}</span><span className="mt-1 block text-sm text-slate-500">{other.minutes} {other.readTimeLabel}</span></Link>;
        })}</div>
      </section>
    </main>
  );
}
