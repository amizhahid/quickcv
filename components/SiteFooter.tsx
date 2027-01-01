"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import { useLanguage } from "@/components/LanguageProvider";
import { JOB_PACK_STRINGS, SITE_CHROME_STRINGS } from "@/lib/i18n";

export default function SiteFooter() {
  const { lang, localizedHref } = useLanguage();
  const t = SITE_CHROME_STRINGS[lang];
  return <footer className="mt-auto border-t border-slate-200 bg-white py-9 text-sm text-slate-600">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-[1.3fr_1fr_1fr]">
      <div><Logo markSize={30} /><p className="mt-3 max-w-xs leading-relaxed">{t.tagline}</p></div>
      <div><h2 className="font-bold text-slate-900">{t.product}</h2><nav className="mt-3 grid gap-2"><Link href={localizedHref("/templates")}>{t.templates}</Link><Link href={localizedHref("/builder")}>{t.create}</Link><Link href={localizedHref("/govt-cv-format-bangladesh")}>BD Govt CV</Link><Link href={localizedHref("/govt-job-cv")}>Government Job CV</Link><Link href="/circulars">Job Circulars</Link><Link href="/result-admit-card">Result &amp; Admit Card</Link><Link href="/biodata">Biodata Maker</Link><Link href={localizedHref("/examples")}>{t.examples}</Link><Link href={localizedHref("/guides")}>{t.guides}</Link><Link href={localizedHref("/ats")}>{t.ats}</Link><Link href={localizedHref("/cv-score-checker")}>CV Score Checker</Link><Link href={localizedHref("/cover-letter-examples")}>Cover Letter Examples</Link><Link href={localizedHref("/photo-resizer")}>{t.photoResizer}</Link><Link href={localizedHref("/cover-letter")}>{t.coverLetter}</Link><Link href={localizedHref("/pricing")}>{t.pricing}</Link></nav></div>
      <div><h2 className="font-bold text-slate-900">{t.legal}</h2><nav className="mt-3 grid gap-2"><Link href={localizedHref("/privacy")}>{t.privacy}</Link><Link href={localizedHref("/terms")}>{t.terms}</Link><Link href={localizedHref("/contact")}>{t.contact}</Link></nav><div className="mt-4"><AuthNav /></div></div>
    </div>
    <div className="mx-auto mt-8 max-w-6xl border-t border-slate-100 px-4 pt-6">
      <h2 className="font-bold text-slate-900">{t.cvByJob}</h2>
      <nav aria-label={t.cvByJob} className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3 lg:grid-cols-5">
        {Object.keys(JOB_PACK_STRINGS.en.jobs).map((slug) => <Link key={slug} href={localizedHref(`/${slug}`)}>{(JOB_PACK_STRINGS[lang].jobs as Record<string,string>)[slug]}</Link>)}
      </nav>
    </div>
  </footer>;
}
