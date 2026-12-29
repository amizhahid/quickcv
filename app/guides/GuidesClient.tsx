"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { GUIDES } from "@/lib/guides";
import { useLanguage } from "@/components/LanguageProvider";
import { guideCopy } from "@/lib/content-texts";

export default function GuidesClient() {
  const { tr, lang } = useLanguage();
  return (
    <div className="qc-page">
      <SiteHeader active="guides" />

      <main className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-600">
          {tr("guides.eyebrow")}
        </p>
        <h1 className="mx-auto mt-2 max-w-2xl text-center text-3xl font-bold leading-tight sm:text-4xl">
          {tr("guides.title")}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
          {tr("guides.subtitle")}
        </p>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
          {GUIDES.map((g) => {
            const copy = guideCopy(g, lang);
            return (
              <article key={g.slug} className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_22px_rgba(25,39,75,.045)] transition hover:-translate-y-1 hover:shadow-lg">
                <h2 className="text-lg font-bold leading-snug">{copy.title}</h2>
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-slate-400">
                  <Clock size={12} /> {copy.minutes}
                </p>
                <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-slate-600">{copy.description}</p>
                <Link href={`/guides/${g.slug}`} className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
                  {tr("guides.read")} <ArrowRight size={15} />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-14 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">{tr("guides.ready")}</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">{tr("guides.readySub")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/builder" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
              {tr("guides.build")} <ArrowRight size={18} />
            </Link>
            <Link href="/examples" className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">
              {tr("guides.seeExamples")}
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
