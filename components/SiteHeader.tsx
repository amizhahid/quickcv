"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import ThemeToggle from "@/components/ThemeToggle";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE_CHROME_STRINGS } from "@/lib/i18n";

export default function SiteHeader({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";
  const cleanPath = pathname.replace(/^\/(bn|pt|es|fr)(?=\/|$)/, "") || "/";
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onClick = (e: MouseEvent) => { if (!headerRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("keydown", onKey); document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [open]);
  useEffect(() => {
    if (!toolsOpen) return;
    const close = () => setToolsOpen(false);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const onClick = (e: MouseEvent) => { if (!toolsRef.current?.contains(e.target as Node)) close(); };
    document.addEventListener("keydown", onKey); document.addEventListener("mousedown", onClick);
    window.addEventListener("scroll", close, { passive: true });
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); window.removeEventListener("scroll", close); };
  }, [toolsOpen]);
  const { lang, localizedHref, pathLocale } = useLanguage();
  const t = SITE_CHROME_STRINGS[lang];
  const links = [
    { href: "/#how", key: "how", label: t.how },
    { href: "/templates", key: "templates", label: t.templates },
    { href: "/examples", key: "examples", label: t.examples },
    { href: "/guides", key: "guides", label: t.guides },
    { href: "/pricing", key: "pricing", label: t.pricing },
    { href: "/#faq", key: "faq", label: t.faq },
  ];
  const tools = [
    ...(lang === "bn" ? [
      { href: "/biodata", key: "biodata", label: t.biodata },
      { href: "/result-admit-card", key: "resultAdmit", label: t.resultAdmit },
      { href: "/circulars", key: "circulars", label: t.circulars },
      { href: "/govt-job-cv", key: "govtJobCv", label: t.govtJobCv },
    ] : []),
    { href: "/cv-score-checker", key: "cvScore", label: t.cvScore },
    { href: "/cover-letter-examples", key: "coverExamples", label: t.coverExamples },
    { href: "/photo-resizer", key: "photoResizer", label: t.photoResizer },
    { href: "/cover-letter", key: "coverLetter", label: t.coverLetter },
    { href: "/ats", key: "ats", label: t.ats },
  ];
  const derived = [...links, ...tools].find(i => !i.href.includes("#") && (cleanPath === i.href || cleanPath.startsWith(i.href + "/")))?.key;
  const current = active || derived;
  const toolsActive = tools.some(i => i.key === current);
  const linkClass = (key: string) => `rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors hover:bg-emerald-50 hover:text-emerald-800 ${current === key ? "bg-emerald-100 text-emerald-900 ring-1 ring-inset ring-emerald-300" : "text-slate-600"}`;
  return (
    <header className="qc-site-header" ref={headerRef}>
      <div className="qc-site-header-inner">
        <Link href={localizedHref("/")} aria-label={t.home} onClick={() => setOpen(false)} className="flex-none whitespace-nowrap"><Logo markSize={34} /></Link>
        <nav aria-label={t.siteNavigation} className="hidden items-center gap-1 min-[1440px]:flex">
          {links.map((item) => <Link key={item.key} href={localizedHref(item.href)} aria-current={current === item.key ? "page" : undefined} className={linkClass(item.key)}>{item.label}</Link>)}
          <div className="group relative" ref={toolsRef} onMouseEnter={() => setToolsOpen(true)} onMouseLeave={() => setToolsOpen(false)}>
            <button type="button" aria-haspopup="true" aria-expanded={toolsOpen} onClick={() => setToolsOpen(v => !v)} className={linkClass(toolsActive ? current! : "tools") + " inline-flex items-center gap-1"}>{t.tools} <ChevronDown size={14} className="transition-transform group-hover:rotate-180" /></button>
            <div className={`absolute left-0 top-full z-50 w-64 pt-2 transition ${toolsOpen ? "visible opacity-100" : "invisible opacity-0"}`}><div className="grid gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-indigo-100">
              {tools.map((item) => <Link key={item.key} href={localizedHref(item.href)} onClick={() => setToolsOpen(false)} aria-current={current === item.key ? "page" : undefined} className={linkClass(item.key)}>{item.label}</Link>)}
            </div></div>
          </div>
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="flex shrink-0 items-center min-[1440px]:hidden" aria-label="Language">
            {([["en", "EN"], ["bn", "BN"], ["pt", "PT"], ["es", "ES"], ["fr", "FR"]] as const).map(([code, label]) => (
              <Link key={code} href={code === "en" ? cleanPath : `/${code}${cleanPath === "/" ? "" : cleanPath}`} aria-current={(pathLocale || "en") === code ? "true" : undefined} className={`${(code === "es" || code === "fr") ? "hidden min-[430px]:inline-flex" : "inline-flex"} min-h-[44px] items-center px-1 text-[11px] font-extrabold ${((pathLocale || "en") === code) ? "text-emerald-700 underline underline-offset-4" : "text-slate-500"}`}>{label}</Link>
            ))}
          </div>
          <ThemeToggle compact />
          <div className="hidden min-[1440px]:block"><AuthNav /></div>
          <Link href={localizedHref("/builder")} className="qc-button-primary hidden whitespace-nowrap min-[1440px]:inline-flex">{t.create} <ArrowRight size={16} /></Link>
          <button type="button" className="qc-mobile-menu shrink-0 min-[1440px]:hidden" aria-label={open ? t.closeMenu : t.openMenu} aria-expanded={open} aria-controls="qc-mobile-navigation" onClick={() => setOpen(v => !v)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {open && <div id="qc-mobile-navigation" className="max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg min-[1440px]:hidden"><nav aria-label={t.mobileNavigation} className="mx-auto grid max-w-6xl gap-1">
        {links.map(item => <Link key={item.key} href={localizedHref(item.href)} onClick={() => setOpen(false)} aria-current={current === item.key ? "page" : undefined} className={linkClass(item.key) + " flex min-h-[44px] items-center"}>{item.label}</Link>)}
        <p className="px-3 pb-1 pt-3 text-xs font-bold uppercase tracking-wide text-slate-400">{t.tools}</p>
        {tools.map(item => <Link key={item.key} href={localizedHref(item.href)} onClick={() => setOpen(false)} aria-current={current === item.key ? "page" : undefined} className={linkClass(item.key) + " flex min-h-[44px] items-center"}>{item.label}</Link>)}
        <div className="mt-2 flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3"><AuthNav /><Link href={localizedHref("/builder")} onClick={() => setOpen(false)} className="qc-button-primary max-w-full whitespace-normal text-center">{t.create} <ArrowRight size={16} /></Link></div>
      </nav></div>}
    </header>
  );
}
