"use client";

import Link from "next/link";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScaledPreview from "@/components/ScaledPreview";
import { getJobExample, JOB_EXAMPLES } from "@/lib/examples";
import { useLanguage } from "@/components/LanguageProvider";
import { exampleCopy } from "@/lib/content-texts";

export default function JobExampleClient({ job }: { job: string }) {
  const { tr, lang } = useLanguage();
  const ex = getJobExample(job);
  if (!ex) return null;
  const others = ex ? /* filtered in server, recompute here */ [] : [];
  const copy = exampleCopy(ex, lang);

  const faqs: [string, string][] = [
    [
      tr("exampleDetail.faqFreeQ", { job: copy.jobLabel }),
      tr("exampleDetail.faqFreeA"),
    ],
    [
      tr("exampleDetail.faqChangeQ"),
      tr("exampleDetail.faqChangeA"),
    ],
    [
      tr("exampleDetail.faqPhotoQ"),
      tr("exampleDetail.faqPhotoA"),
    ],
  ];

  const otherExamples = JOB_EXAMPLES.filter((e) => e.slug !== ex.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://quickcv.cv/" },
          { "@type": "ListItem", position: 2, name: "CV Examples", item: "https://quickcv.cv/examples" },
          { "@type": "ListItem", position: 3, name: copy.heading, item: `https://quickcv.cv/examples/${ex.slug}` },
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
      <SiteHeader active="examples" />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-900">{tr("common.home")}</Link>
          <ChevronRight size={14} />
          <Link href="/examples" className="hover:text-slate-900">{tr("nav.examples")}</Link>
          <ChevronRight size={14} />
          <span className="font-medium text-slate-900">{copy.jobLabel}</span>
        </nav>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{copy.heading}</h1>
            <p className="mt-3 text-lg leading-relaxed text-slate-600">{copy.description}</p>

            <h2 className="mt-7 font-bold">{tr("exampleDetail.why")}</h2>
            <ul className="mt-2 space-y-1.5">
              {copy.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-slate-700">
                  <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" /> {h}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/builder?example=${ex.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-500"
              >
                {tr("exampleDetail.edit")} <ArrowRight size={18} />
              </Link>
              <Link
                href="/examples"
                className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                {tr("exampleDetail.all")}
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              {tr("exampleDetail.opensNote")}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
            <p className="mb-3 text-center text-xs font-medium uppercase tracking-wide text-slate-400">
              {tr("exampleDetail.livePreview")}
            </p>
            <ScaledPreview
              data={ex.data}
              heightClass="h-[337px] min-[400px]:h-[404px] sm:h-[640px] lg:h-[696px]"
              innerClassName="scale-[0.30] min-[400px]:scale-[0.36] sm:scale-[0.57] lg:scale-[0.62]"
            />
            <p className="mt-3 text-center text-sm text-slate-500">
              {tr("exampleDetail.swapNote")}
            </p>
          </div>
        </div>

        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-center text-2xl font-bold">{tr("exampleDetail.faqTitle")}</h2>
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
          <h2 className="text-center text-2xl font-bold">{tr("exampleDetail.more")}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {otherExamples.map((o: { slug: string; jobLabel: string }) => (
              <Link
                key={o.slug}
                href={`/examples/${o.slug}`}
                className="rounded-2xl border border-slate-200 p-4 text-center shadow-sm transition hover:border-indigo-300 hover:shadow-md"
              >
                <span className="font-bold">{o.jobLabel}</span>
                <span className="mt-1 block text-sm text-slate-500">{tr("exampleDetail.exampleLabel")}</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-16 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">{tr("exampleDetail.ctaTitle")}</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">{tr("exampleDetail.ctaBody")}</p>
          <Link
            href={`/builder?example=${ex.slug}`}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50"
          >
            {tr("exampleDetail.start")} <ArrowRight size={18} />
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
