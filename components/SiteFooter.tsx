"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE_CHROME_STRINGS } from "@/lib/i18n";

export default function SiteFooter() {
  const { lang } = useLanguage();
  const t = SITE_CHROME_STRINGS[lang];
  return <footer className="mt-auto border-t border-slate-200 bg-white py-9 text-sm text-slate-600">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-[1.3fr_1fr_1fr]">
      <div><Logo markSize={30} /><p className="mt-3 max-w-xs leading-relaxed">{t.tagline}</p></div>
      <div><h2 className="font-bold text-slate-900">{t.product}</h2><nav className="mt-3 grid gap-2"><Link href="/templates">{t.templates}</Link><Link href="/govt-cv-format-bangladesh">BD Govt CV</Link><Link href="/examples">{t.examples}</Link><Link href="/guides">{t.guides}</Link><Link href="/ats">{t.ats}</Link><Link href="/photo-resizer">{t.photoResizer}</Link><Link href="/cover-letter">{t.coverLetter}</Link><Link href="/pricing">{t.pricing}</Link></nav></div>
      <div><h2 className="font-bold text-slate-900">{t.legal}</h2><nav className="mt-3 grid gap-2"><Link href="/privacy">{t.privacy}</Link><Link href="/terms">{t.terms}</Link><Link href="/contact">{t.contact}</Link></nav><div className="mt-4"><AuthNav /></div></div>
    </div>
  </footer>;
}
