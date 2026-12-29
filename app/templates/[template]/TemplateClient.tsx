"use client";

import Link from "next/link";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScaledPreview from "@/components/ScaledPreview";
import { ACCENTS, TEMPLATES, isTemplateId, sampleCV, type TemplateId } from "@/lib/cv";
import { useLanguage } from "@/components/LanguageProvider";
import { templateCopy, accentLabel } from "@/lib/content-texts";

const INCLUDED_KEYS = [
  "templateDetail.included1",
  "templateDetail.included2",
  "templateDetail.included3",
  "templateDetail.included4",
  "templateDetail.included5",
  "templateDetail.included6",
] as const;

export default function TemplateClient({ template }: { template: string }) {
  const { tr, lang } = useLanguage();
  if (!isTemplateId(template)) return null;
  const id = template as TemplateId;
  const tpl = TEMPLATES.find((t) => t.id === id)!;
  const others = TEMPLATES.filter((t) => t.id !== id);
  const copy = templateCopy(tpl, lang);

  const faqs: [string, string][] = [
    [
      tr("templateDetail.faqFreeQ", { name: tpl.name }),
      tr("templateDetail.faqFreeA"),
    ],
    [
      tr("templateDetail.faqPhotoQ", { name: tpl.name }),
      tr("templateDetail.faqPhotoA"),
    ],
    [
      tr("templateDetail.faqAtsQ", { name: tpl.name }),
      tr("templateDetail.faqAtsA"),
    ],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://quickcv.cv/" },
          { "@type": "ListItem", position: 2, name: "CV Templates", item: "https://quickcv.cv/templates" },
          { "@type": "ListItem", position: 3, name: `${tpl.name} CV Template`, item: `https://quickcv.cv/templates/${tpl.id}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader active="templates" />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-900">{tr("common.home")}</Link>
          <ChevronRight size={14} />
          <Link href="/templates" className="hover:text-slate-900">{tr("nav.templates")}</Link>
          <ChevronRight size={14} />
          <span className="font-medium text-slate-900">{tpl.name}</span>
        </nav>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
              {tr("templateDetail.title", { name: tpl.name })}
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-slate-600">{copy.blurb}</p>
            <p className="mt-3 leading-relaxed text-slate-600">{tpl.seoDescription}</p>

            <h2 className="mt-7 font-bold">{tr("templateDetail.bestFor")}</h2>
            <ul className="mt-2 space-y-1.5">
              {copy.bestFor.map((b) => (
                <li key={b} className="flex items-center gap-2 text-slate-700">
                  <Check size={16} className="shrink-0 text-emerald-500" /> {b}
                </li>
              ))}
            </ul>

            <h2 className="mt-7 font-bold">{tr("templateDetail.included")}</h2>
            <ul className="mt-2 space-y-1.5">
              {INCLUDED_KEYS.map((key) => (
                <li key={key} className="flex items-center gap-2 text-slate-700">
                  <Check size={16} className="shrink-0 text-emerald-500" /> {tr(key)}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/builder?template=${tpl.id}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-500"
              >
                {tr("templateDetail.use", { name: tpl.name })} <ArrowRight size={18} />
              </Link>
              <Link
                href="/templates"
                className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                {tr("templateDetail.all")}
              </Link>
            </div>

            <h2 className="mt-8 text-sm font-bold uppercase tracking-wide text-slate-500">
              {tr("templateDetail.accentColours")}
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {ACCENTS.map((a) => {
                const label = accentLabel(a.id, a.label, lang);
                return (
                  <Link
                    key={a.id}
                    href={`/builder?template=${tpl.id}&accent=${a.value}`}
                    title={label}
                    aria-label={tr("templateDetail.accentAria", { name: tpl.name, accent: label })}
                    className="h-9 w-9 rounded-full border-2 border-transparent transition hover:scale-110 hover:border-slate-900"
                    style={{ backgroundColor: a.value }}
                  />
                );
              })}
            </div>
            <p className="mt-2 text-sm text-slate-500">
              {tr("templateDetail.tenColours")}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
            <p className="mb-3 text-center text-xs font-medium uppercase tracking-wide text-slate-400">
              {tr("templateDetail.livePreview", { name: tpl.name })}
            </p>
            <ScaledPreview
              data={{ ...sampleCV, template: tpl.id }}
              heightClass="h-[337px] min-[400px]:h-[404px] sm:h-[640px] lg:h-[696px]"
              innerClassName="scale-[0.30] min-[400px]:scale-[0.36] sm:scale-[0.57] lg:scale-[0.62]"
            />
            <p className="mt-3 text-center text-sm text-slate-500">
              {tr("templateDetail.previewNote")}
            </p>
          </div>
        </div>

        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-center text-2xl font-bold">{tr("templateDetail.faqTitle")}</h2>
          <div className="mt-6 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-slate-200 p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="min-h-[28px] cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-center text-2xl font-bold">{tr("templateDetail.more")}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link
                key={o.id}
                href={`/templates/${o.id}`}
                className="rounded-2xl border border-slate-200 p-4 text-center shadow-sm transition hover:border-indigo-300 hover:shadow-md"
              >
                <span className="font-bold">{o.name}</span>
                <span className="mt-1 block text-sm text-slate-500">{o.bestFor[0]}</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-16 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">{tr("templateDetail.ctaTitle")}</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">{tr("templateDetail.ctaBody")}</p>
          <Link
            href={`/builder?template=${tpl.id}`}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50"
          >
            {tr("templateDetail.startWith", { name: tpl.name })} <ArrowRight size={18} />
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
