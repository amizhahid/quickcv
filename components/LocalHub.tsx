"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { LOCAL_HUBS, type LocalHubKind } from "@/lib/local-hubs";

export default function LocalHub({ kind }: { kind: LocalHubKind }) {
  const { localizedHref } = useLanguage();
  const h = LOCAL_HUBS[kind];
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">{h.eyebrow}</p>
      <h1 className="mt-2 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">{h.title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{h.intro}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a href={h.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#3157d5] px-5 py-3 font-semibold text-white hover:bg-[#2446b7]">
          {h.officialCta} <ExternalLink size={16} />
        </a>
        <Link href={localizedHref("/builder")} className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
          {h.prepare[0].label} <ArrowRight size={16} />
        </Link>
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{h.officialLabel}</p>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">{h.prepareHeading}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {h.prepare.map((item) => (
            <Link key={item.href} href={localizedHref(item.href)} className="qc-card flex min-h-[52px] items-center justify-between gap-3 px-5 py-4 font-semibold text-slate-800 hover:border-indigo-300 dark:text-slate-100">
              <span>{item.label}</span><ArrowRight size={17} className="shrink-0 text-indigo-600" />
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
        <h2 className="text-xl font-bold">{h.tipsHeading}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {h.tips.map((tip) => <li key={tip}>{tip}</li>)}
        </ul>
        <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500 dark:border-slate-700 dark:text-slate-400">{h.verifyNote}</p>
      </section>
    </div>
  );
}
