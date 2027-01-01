"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScaledPreview from "@/components/ScaledPreview";
import { getJobExample, JOB_EXAMPLES } from "@/lib/examples";
import { useLanguage } from "@/components/LanguageProvider";
import { EXAMPLES_INDEX_STRINGS, EXAMPLE_CARD_STRINGS } from "@/lib/i18n";

export default function ExamplesPage() {
  const { lang, localizedHref } = useLanguage();
  const t = EXAMPLES_INDEX_STRINGS[lang];
  const cards = EXAMPLE_CARD_STRINGS[lang];
  return (
    <div className="qc-page">
      <main className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-600">{t.eyebrow}</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-center text-3xl font-bold leading-tight sm:text-4xl">{t.title}</h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">{t.intro}</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {JOB_EXAMPLES.map((ex) => { const card = cards[ex.slug as keyof typeof cards] ?? { title: ex.slug, description: '' }; return (
            <article key={ex.slug} className="flex flex-col overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(25,39,75,.05)] transition duration-200 hover:-translate-y-1 hover:shadow-xl">
              <ScaledPreview data={getJobExample(ex.slug, lang)?.data ?? ex.data} heightClass="h-[240px]" innerClassName="scale-[0.34] min-[400px]:scale-[0.42]" />
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg font-bold">{card.title}</h2>
                <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-slate-600">{card.description}</p>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                  <Link href={localizedHref(`/builder?example=${ex.slug}`)} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">{t.edit} <ArrowRight size={15} /></Link>
                  <Link href={localizedHref(`/examples/${ex.slug}`)} className="font-semibold text-indigo-600 hover:text-indigo-500">{t.view}</Link>
                </div>
              </div>
            </article>
          ); })}
        </div>
        <div className="mt-14 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">{t.ctaTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">{t.ctaBody}</p>
          <Link href={localizedHref("/templates")} className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">{t.ctaButton} <ArrowRight size={18} /></Link>
        </div>
      </main>
    </div>
  );
}
