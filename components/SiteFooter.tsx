"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import { useLanguage } from "@/components/LanguageProvider";
import { JOB_PACK_STRINGS, SITE_CHROME_STRINGS } from "@/lib/i18n";
import { CALC_STRINGS } from "@/lib/calculator";
import { LINKEDIN_STRINGS } from "@/lib/linkedin";
import { EMAIL_STRINGS } from "@/lib/email-templates";
import { LETTER_STRINGS } from "@/lib/letters";
import { LOCAL_HUBS } from "@/lib/local-hubs";

type FooterLink = { href: string; label: string };

export default function SiteFooter() {
  const { lang, localizedHref } = useLanguage();
  const t = SITE_CHROME_STRINGS[lang];

  const columns: { heading: string; links: FooterLink[] }[] = [
    {
      heading: t.product,
      links: [
        { href: "/builder", label: t.create },
        { href: "/templates", label: t.templates },
        { href: "/examples", label: t.examples },
        { href: "/pricing", label: t.pricing },
      ],
    },
    {
      heading: t.tools,
      links: [
        { href: "/ats", label: t.ats },
        { href: "/cv-score-checker", label: t.cvScore },
        { href: "/cover-letter", label: t.coverLetter },
        { href: "/salary-calculator", label: CALC_STRINGS[lang].title.split("—")[0].trim() },
        { href: "/linkedin-summary-generator", label: LINKEDIN_STRINGS[lang].title.split("—")[0].trim() },
        { href: "/email-templates", label: EMAIL_STRINGS[lang].title.split("—")[0].trim() },
        { href: "/resignation-letter", label: LETTER_STRINGS[lang].resignation.nav },
        { href: "/reference-letter", label: LETTER_STRINGS[lang].reference.nav },
        { href: "/photo-resizer", label: t.photoResizer },
      ],
    },
    {
      heading: t.resources,
      links: [
        { href: "/guides", label: t.guides },
        { href: "/cover-letter-examples", label: t.coverExamples },
        { href: "/#how", label: t.how },
        { href: "/#faq", label: t.faq },
        ...(lang === "bn"
          ? [
              { href: "/govt-job-cv", label: t.govtJobCv },
              { href: "/circulars", label: t.circulars },
              { href: "/result-admit-card", label: t.resultAdmit },
              { href: "/biodata", label: t.biodata },
            ]
          : []),
        ...(lang === "pt" ? [{ href: "/concurso", label: LOCAL_HUBS.concurso.nav }] : []),
        ...(lang === "es" ? [{ href: "/oposiciones", label: LOCAL_HUBS.oposiciones.nav }] : []),
        ...(lang === "fr" ? [{ href: "/concours", label: LOCAL_HUBS.concours.nav }] : []),
      ],
    },
    {
      heading: t.legal,
      links: [
        { href: "/privacy", label: t.privacy },
        { href: "/terms", label: t.terms },
        { href: "/contact", label: t.contact },
      ],
    },
  ];

  const linkClass =
    "block rounded-md py-1.5 leading-snug transition-colors hover:text-[var(--qc-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--qc-primary)]";

  return (
    <footer className="mt-auto border-t border-[var(--qc-border)] bg-[var(--qc-surface)] text-sm text-[var(--qc-muted)]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-12 lg:grid-cols-[1.5fr_repeat(4,1fr)] lg:gap-x-10">
        <div className="col-span-2 lg:col-span-1">
          <Logo markSize={30} />
          <p className="mt-3 max-w-xs leading-relaxed">{t.tagline}</p>
          <Link href={localizedHref("/builder")} className="qc-button-primary mt-5">
            {t.create}
          </Link>
        </div>
        {columns.map((column) => (
          <nav key={column.heading} aria-label={column.heading}>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--qc-ink)]">{column.heading}</h2>
            <ul className="mt-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={localizedHref(link.href)} className={linkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-[var(--qc-border)]">
        <div className="mx-auto max-w-6xl px-4">
          <details className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-[var(--qc-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--qc-primary)] [&::-webkit-details-marker]:hidden">
              {t.cvByJob}
              <span aria-hidden="true" className="text-base leading-none transition-transform group-open:rotate-180">▾</span>
            </summary>
            <nav aria-label={t.cvByJob} className="grid grid-cols-2 gap-x-6 pb-6 sm:grid-cols-3 lg:grid-cols-5">
              {Object.keys(JOB_PACK_STRINGS.en.jobs).map((slug) => (
                <Link key={slug} href={localizedHref(`/${slug}`)} className={linkClass}>
                  {(JOB_PACK_STRINGS[lang].jobs as Record<string, string>)[slug]}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>

      <div className="border-t border-[var(--qc-border)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs">
          <p>© QuickCV.cv</p>
          <Link href={localizedHref("/contact")} className="rounded-md py-1 hover:text-[var(--qc-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--qc-primary)]">
            {t.contact}
          </Link>
        </div>
      </div>
    </footer>
  );
}
