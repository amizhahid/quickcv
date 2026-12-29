"use client";

import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Clock } from "lucide-react";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getGuide, GUIDES } from "@/lib/guides";
import { useLanguage } from "@/components/LanguageProvider";
import { guideCopy } from "@/lib/content-texts";

export default function GuideClient({ slug }: { slug: string }) {
  const { tr, lang } = useLanguage();
  const guide = getGuide(slug);
  if (!guide) return null;
  const copy = guideCopy(guide, lang);
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://quickcv.cv/" },
          { "@type": "ListItem", position: 2, name: "CV Guides", item: "https://quickcv.cv/guides" },
          { "@type": "ListItem", position: 3, name: copy.title, item: `https://quickcv.cv/guides/${guide.slug}` },
        ],
      },
      {
        "@type": "Article",
        headline: copy.title,
        description: copy.description,
        author: { "@type": "Organization", name: "QuickCV.cv", url: "https://quickcv.cv" },
        publisher: { "@type": "Organization", name: "QuickCV.cv", url: "https://quickcv.cv" },
        mainEntityOfPage: `https://quickcv.cv/guides/${guide.slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: copy.faqs.map(([q, a]) => ({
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
      <SiteHeader active="guides" />

      <main className="mx-auto max-w-3xl px-4 py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-900">{tr("common.home")}</Link>
          <ChevronRight size={14} />
          <Link href="/guides" className="hover:text-slate-900">{tr("nav.guides")}</Link>
          <ChevronRight size={14} />
          <span className="font-medium text-slate-900">{copy.title}</span>
        </nav>

        <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">{copy.title}</h1>
        <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-slate-400">
          <Clock size={14} /> {copy.minutes} · {tr("guideDetail.meta", { minutes: copy.minutes })}
        </p>

        <article className="mt-8 space-y-10">
          {copy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold">{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="mt-3 leading-relaxed text-slate-700">{p}</p>
              ))}
              {section.bullets && (
                <ul className="mt-3 space-y-1.5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" /> {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">{tr("guideDetail.faqTitle")}</h2>
          <div className="mt-6 space-y-3">
            {copy.faqs.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-slate-200 p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="min-h-[28px] cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-14 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">{tr("guideDetail.practiceTitle")}</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">{tr("guideDetail.practiceBody")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/builder" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
              {tr("guides.build")} <ArrowRight size={18} />
            </Link>
            <Link href="/examples" className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">
              {tr("guides.seeExamples")}
            </Link>
          </div>
        </div>

        <section className="mt-14">
          <h2 className="text-center text-2xl font-bold">{tr("guideDetail.more")}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {others.map((g) => {
              const gcopy = guideCopy(g, lang);
              return (
                <Link key={g.slug} href={`/guides/${g.slug}`} className="rounded-2xl border border-slate-200 p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md">
                  <span className="font-bold">{gcopy.title}</span>
                  <span className="mt-1 block text-sm text-slate-500">{gcopy.minutes}</span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
