"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, BookOpen, Briefcase, Building2, ChevronDown, FileText, Gauge, GraduationCap, HelpCircle, IdCard, Image as ImageIcon, LayoutTemplate, Mail, Menu, PenLine, Sparkles, Tag, Target, X, type LucideIcon } from "lucide-react";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE_CHROME_STRINGS } from "@/lib/i18n";
import { CALC_STRINGS } from "@/lib/calculator";
import { LINKEDIN_STRINGS } from "@/lib/linkedin";
import { EMAIL_STRINGS } from "@/lib/email-templates";
import { LETTER_STRINGS } from "@/lib/letters";
import { LOCAL_HUBS } from "@/lib/local-hubs";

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
    const onClick = (e: MouseEvent) => { const t=e.target as HTMLElement; if (!headerRef.current?.contains(t) && !t.closest?.("#qc-mobile-navigation")) setOpen(false); };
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
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { const mq = window.matchMedia("(min-width: 1024px)"); const on = () => { if (mq.matches) setOpen(false); }; mq.addEventListener("change", on); return () => mq.removeEventListener("change", on); }, []);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.body.style.overflow = prev; };
  }, [open]);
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
    { href: "/salary-calculator", key: "salaryCalc", label: CALC_STRINGS[lang].title.split("—")[0].trim() },
    { href: "/linkedin-summary-generator", key: "linkedin", label: LINKEDIN_STRINGS[lang].title.split("—")[0].trim() },
    { href: "/email-templates", key: "emailTemplates", label: EMAIL_STRINGS[lang].title.split("—")[0].trim() },
    { href: "/resignation-letter", key: "resignation", label: LETTER_STRINGS[lang].resignation.nav },
    { href: "/reference-letter", key: "reference", label: LETTER_STRINGS[lang].reference.nav },
    { href: "/ats", key: "ats", label: t.ats },
    ...(lang === "pt" ? [{ href: "/concurso", key: "concurso", label: LOCAL_HUBS.concurso.nav }] : []),
    ...(lang === "es" ? [{ href: "/oposiciones", key: "oposiciones", label: LOCAL_HUBS.oposiciones.nav }] : []),
    ...(lang === "fr" ? [{ href: "/concours", key: "concours", label: LOCAL_HUBS.concours.nav }] : []),
  ];
  const derived = [...links, ...tools].find(i => !i.href.includes("#") && (cleanPath === i.href || cleanPath.startsWith(i.href + "/")))?.key;
  const current = active || derived;
  const toolsActive = tools.some(i => i.key === current);
  const icons: Record<string, LucideIcon> = { how: Sparkles, templates: LayoutTemplate, examples: FileText, guides: BookOpen, pricing: Tag, faq: HelpCircle, biodata: IdCard, resultAdmit: GraduationCap, circulars: Briefcase, govtJobCv: Building2, cvScore: Gauge, coverExamples: Mail, photoResizer: ImageIcon, coverLetter: PenLine, ats: Target };
  const tile = (item: { href: string; key: string; label: string }) => {
    const Icon = icons[item.key] || FileText;
    const activeTile = current === item.key;
    return (
      <Link key={item.key} href={localizedHref(item.href)} onClick={() => setOpen(false)} aria-current={activeTile ? "page" : undefined}
        className={`flex min-h-[54px] items-center gap-2.5 rounded-2xl border px-3 py-2 text-[13px] font-semibold leading-tight transition active:scale-[.98] ${activeTile ? "border-emerald-600 bg-emerald-600 text-white shadow-md shadow-emerald-600/25" : "hover:border-emerald-300"}`}
        style={activeTile ? undefined : { background: "var(--qc-surface2)", borderColor: "var(--qc-line)", color: "var(--qc-ink)" }}>
        <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-xl ${activeTile ? "bg-white/20 text-white" : "bg-emerald-600/10 text-emerald-700 dark:text-emerald-300"}`}><Icon size={16} /></span>
        <span className="min-w-0 break-words">{item.label}</span>
      </Link>
    );
  };
  const linkClass = (key: string) => `whitespace-nowrap rounded-xl px-2 py-2.5 text-[13px] font-semibold transition-colors hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 xl:px-3 xl:text-sm dark:hover:bg-emerald-900/40 dark:hover:text-emerald-200 ${current === key ? "bg-emerald-100 text-emerald-900 ring-1 ring-inset ring-emerald-300 dark:bg-emerald-900/50 dark:text-emerald-100" : "text-slate-600 dark:text-slate-300"}`;
  return (
    <header className="qc-site-header" ref={headerRef}>
      <div className="qc-site-header-inner">
        <Link href={localizedHref("/")} aria-label={t.home} onClick={() => setOpen(false)} className="flex-none whitespace-nowrap"><Logo markSize={34} /></Link>
        <nav aria-label={t.siteNavigation} className="hidden items-center gap-1 lg:flex">
          {links.map((item) => <Link key={item.key} href={localizedHref(item.href)} aria-current={current === item.key ? "page" : undefined} className={linkClass(item.key)}>{item.label}</Link>)}
          <div className="group relative" ref={toolsRef} onMouseEnter={() => setToolsOpen(true)} onMouseLeave={() => setToolsOpen(false)}>
            <button type="button" aria-haspopup="true" aria-expanded={toolsOpen} onClick={() => setToolsOpen(v => !v)} className={linkClass(toolsActive ? current! : "tools") + " inline-flex items-center gap-1"}>{t.tools} <ChevronDown size={14} className="transition-transform group-hover:rotate-180" /></button>
            <div className={`absolute right-0 top-full z-50 w-64 pt-2 transition ${toolsOpen ? "visible opacity-100" : "invisible opacity-0"}`}><div className="grid gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-indigo-100 dark:border-slate-700 dark:shadow-black/40">
              {tools.map((item) => <Link key={item.key} href={localizedHref(item.href)} onClick={() => setToolsOpen(false)} aria-current={current === item.key ? "page" : undefined} className={linkClass(item.key)}>{item.label}</Link>)}
            </div></div>
          </div>
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <ThemeToggle compact />
          <div className="hidden lg:block"><AuthNav /></div>
          <Link href={localizedHref("/builder")} className="qc-button-primary hidden whitespace-nowrap min-[1440px]:inline-flex">{t.create} <ArrowRight size={16} /></Link>
          <button type="button" className="qc-mobile-menu shrink-0 lg:hidden" aria-label={open ? t.closeMenu : t.openMenu} aria-expanded={open} aria-controls="qc-mobile-navigation" onClick={() => setOpen(v => !v)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {open && createPortal(<>
        <div aria-hidden onClick={() => setOpen(false)} className="qc-drawer-backdrop fixed inset-0 z-[60] bg-emerald-950/40 backdrop-blur-[2px] lg:hidden" />
        <div id="qc-mobile-navigation" role="dialog" aria-modal="true" aria-label={t.mobileNavigation}
          className="qc-drawer fixed bottom-3 right-3 top-3 z-[61] flex w-[min(86vw,340px)] flex-col overflow-hidden rounded-[26px] border shadow-2xl lg:hidden"
          style={{ background: "var(--qc-surface)", borderColor: "var(--qc-line)", color: "var(--qc-ink)" }}>
          <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-4">
            <Logo markSize={30} />
            <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label={t.closeMenu}
              className="flex h-11 w-11 flex-none items-center justify-center rounded-full border transition active:scale-95"
              style={{ background: "var(--qc-surface2)", borderColor: "var(--qc-line)", color: "var(--qc-ink)" }}><X size={19} /></button>
          </div>
          <nav aria-label={t.mobileNavigation} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4">
            <Link href={localizedHref("/builder")} onClick={() => setOpen(false)} className="qc-button-primary mb-4 flex w-full !min-h-[52px] text-[15px]">{t.create} <ArrowRight size={17} /></Link>
            <div className="grid grid-cols-2 gap-2">{links.map(tile)}</div>
            <p className="px-1 pb-2 pt-5 text-[11px] font-extrabold uppercase tracking-[.14em]" style={{ color: "var(--qc-muted)" }}>{t.tools}</p>
            <div className="grid grid-cols-2 gap-2">{tools.map(tile)}</div>
          </nav>
          <div className="border-t px-4 py-3" style={{ borderColor: "var(--qc-line)", background: "var(--qc-surface2)" }}>
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1 rounded-full border py-0.5 pl-3 pr-1" style={{ background: "var(--qc-surface)", borderColor: "var(--qc-line)" }}><LanguageSwitcher /></span>
              <ThemeToggle compact />
            </div>
            <div onClick={() => setOpen(false)} className="mt-2 flex min-h-[44px] items-center border-t pt-2" style={{ borderColor: "var(--qc-line)" }}><AuthNav className="w-full justify-between" /></div>
          </div>
        </div>
      </>, document.body)}
    </header>
  );
}
