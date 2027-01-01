"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import ThemeToggle from "@/components/ThemeToggle";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE_CHROME_STRINGS } from "@/lib/i18n";

export default function SiteHeader({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);
  const { lang, localizedHref } = useLanguage();
  const t = SITE_CHROME_STRINGS[lang];
  const links = [
    { href: "/#how", key: "how", label: t.how },
    { href: "/templates", key: "templates", label: t.templates },
    { href: "/examples", key: "examples", label: t.examples },
    { href: "/guides", key: "guides", label: t.guides },
    { href: "/ats", key: "ats", label: t.ats },
    { href: "/photo-resizer", key: "photoResizer", label: t.photoResizer },
    { href: "/cover-letter", key: "coverLetter", label: t.coverLetter },
    { href: "/pricing", key: "pricing", label: t.pricing },
    { href: "/#faq", key: "faq", label: t.faq },
  ];
  const linkClass = (key: string) => `rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-slate-50 hover:text-[#3157d5] ${active === key ? "bg-[#edf2ff] text-[#3157d5]" : "text-slate-600"}`;
  return (
    <header className="qc-site-header">
      <div className="qc-site-header-inner">
        <Link href={localizedHref("/")} aria-label={t.home} onClick={() => setOpen(false)} className="flex-none whitespace-nowrap"><Logo markSize={34} /></Link>
        <nav aria-label={t.siteNavigation} className="hidden items-center gap-1 xl:flex">
          {links.map((item) => <Link key={item.key} href={localizedHref(item.href)} aria-current={active === item.key ? "page" : undefined} className={linkClass(item.key)}>{item.label}</Link>)}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle compact />
          <div className="hidden xl:block"><AuthNav /></div>
          <Link href={localizedHref("/builder")} className="qc-button-primary hidden whitespace-nowrap xl:inline-flex">{t.create} <ArrowRight size={16} /></Link>
          <button type="button" className="qc-mobile-menu shrink-0 xl:hidden" aria-label={open ? t.closeMenu : t.openMenu} aria-expanded={open} aria-controls="qc-mobile-navigation" onClick={() => setOpen(v => !v)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {open && <div id="qc-mobile-navigation" className="border-t border-slate-100 bg-white px-4 pb-4 pt-3 shadow-lg xl:hidden"><nav aria-label={t.mobileNavigation} className="mx-auto grid max-w-6xl gap-1">
        {links.map(item => <Link key={item.key} href={localizedHref(item.href)} onClick={() => setOpen(false)} aria-current={active === item.key ? "page" : undefined} className={linkClass(item.key)}>{item.label}</Link>)}
        <div className="mt-2 flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3"><AuthNav /><Link href={localizedHref("/builder")} onClick={() => setOpen(false)} className="qc-button-primary max-w-full whitespace-normal text-center">{t.create} <ArrowRight size={16} /></Link></div>
      </nav></div>}
    </header>
  );
}
