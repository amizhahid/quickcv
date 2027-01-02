"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import ScaledPreview from "@/components/ScaledPreview";
import { useLanguage } from "@/components/LanguageProvider";
import { TEMPLATES, sampleBDEN, sampleBDBN, sampleCV, type TemplateId } from "@/lib/cv";
import { TEMPLATE_PAGE_STRINGS } from "@/lib/i18n";

const PRESETS: { template: TemplateId; accent: string }[] = [
  { template: "professional", accent: "#1e3a5f" },
  { template: "modern", accent: "#1d4ed8" },
  { template: "creative", accent: "#7f1d1d" },
  { template: "executive", accent: "#b45309" },
  { template: "minimal", accent: "#334155" },
  { template: "compact", accent: "#0f766e" },
];

export default function TemplatesPage() {
  const { lang, localizedHref } = useLanguage();
  const t = TEMPLATE_PAGE_STRINGS[lang];
  return (
    <div className="qc-page">
      <main className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-600">{t.eyebrow}</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-center text-3xl font-bold leading-tight sm:text-4xl">{t.title}</h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">{t.intro}</p>

        {(lang === "bn" ? (["international", "bd-asia"] as const) : (["international"] as const)).map((cat) => (
        <section key={cat} className="mt-12 first:mt-10">
          <h2 className="text-xl font-bold text-slate-900">{cat === "international" ? t.tplCatIntl : t.tplCatBdAsia}</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.filter((tpl) => tpl.category === cat).map((tpl) => {
            const translated = t.templates[tpl.id];
            return (
              <article key={tpl.id} className="flex flex-col overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(25,39,75,.05)] transition duration-200 hover:-translate-y-1 hover:shadow-xl">
                <div className="border-b border-slate-100 bg-slate-50"><ScaledPreview data={{ ...(cat === "bd-asia" ? (lang === "bn" ? sampleBDBN : sampleBDEN) : sampleCV), template: tpl.id }} heightClass="h-[220px] sm:h-[320px]" innerClassName="scale-[0.44] min-[400px]:scale-[0.52]" /></div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold">{translated.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{translated.description}</p>
                  <ul className="mt-3 space-y-1">
                    {translated.bestFor.map((item) => (
                      <li key={item} className="flex items-center gap-1.5 text-sm text-slate-600">
                        <Check size={14} className="shrink-0 text-emerald-500" /> {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                    <Link href={localizedHref(`/builder?template=${tpl.id}`)} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#3157d5] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2446b7]">
                      {t.useTemplate} <ArrowRight size={15} />
                    </Link>
                    <Link href={localizedHref(`/templates/${tpl.id}`)} className="inline-flex min-h-[44px] items-center px-2 font-semibold text-indigo-600 hover:text-indigo-500">{t.viewDetails}</Link>
                  </div>
                </div>
              </article>
            );
          })}
          </div>
        </section>
        ))}

        <section className="mt-16">
          <h2 className="text-center text-2xl font-bold">{t.popularStyles}</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">{t.popularStylesIntro}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRESETS.map((preset, index) => (
              <Link key={preset.template} href={localizedHref(`/builder?template=${preset.template}&accent=${encodeURIComponent(preset.accent)}`)} className="group overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(25,39,75,.05)] transition duration-200 hover:-translate-y-1 hover:shadow-xl">
                <div className="border-b border-slate-100 bg-slate-50"><ScaledPreview data={{ ...sampleCV, template: preset.template, accent: preset.accent }} heightClass="h-[220px] sm:h-[320px]" innerClassName="scale-[0.44] min-[400px]:scale-[0.52]" /></div>
                <span className="flex items-center justify-between p-4">
                  <span className="font-bold">{t.presets[index]}</span>
                  <ArrowRight size={16} className="text-indigo-600 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-14 rounded-[28px] bg-gradient-to-br from-[#203d9b] via-[#3157d5] to-[#5578e8] px-6 py-12 text-center text-white shadow-xl shadow-blue-200/50">
          <h2 className="text-2xl font-bold sm:text-3xl">{t.unsureTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">{t.unsureBody.replace("Professional", t.templates.professional.name)}</p>
          <Link href={localizedHref("/builder")} className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#2446b7] shadow-md transition hover:-translate-y-0.5 hover:bg-blue-50">
            {t.buildCta} <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    </div>
  );
}
