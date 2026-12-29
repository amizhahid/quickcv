"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import ThemeToggle from "@/components/ThemeToggle";
import { useLanguage } from "@/components/LanguageProvider";

export interface SiteHeaderLabels {
  how?: string; templates?: string; examples?: string; guides?: string;
  ats?: string; pricing?: string; faq?: string; create?: string;
}

/** Responsive shared navigation for every public QuickCV page. */
export default function SiteHeader({
  active, labels = {}, showAnchors = false,
}: {
  active?: "templates" | "examples" | "guides" | "ats" | "pricing" | "home";
  labels?: SiteHeaderLabels;
  showAnchors?: boolean;
}) {
  const { tr } = useLanguage();
  const [open, setOpen] = useState(false);
  const links = [
    ...(showAnchors ? [{ href: "#how", key: "how", label: labels.how ?? tr("nav.how") }] : []),
    { href: "/templates", key: "templates", label: labels.templates ?? tr("nav.templates") },
    { href: "/examples", key: "examples", label: labels.examples ?? tr("nav.examples") },
    { href: "/guides", key: "guides", label: labels.guides ?? tr("nav.guides") },
    { href: "/ats", key: "ats", label: labels.ats ?? tr("nav.ats") },
    { href: "/pricing", key: "pricing", label: labels.pricing ?? tr("nav.pricing") },
    ...(showAnchors ? [{ href: "#faq", key: "faq", label: labels.faq ?? tr("nav.faq") }] : []),
  ];
  const linkClass = (key: string) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-slate-50 hover:text-[#3157d5] ${active === key ? "bg-[#edf2ff] text-[#3157d5]" : "text-slate-600"}`;

  return (
    <header className="qc-site-header">
      <div className="qc-site-header-inner">
        <Link href="/" aria-label={tr("common.quickcvHome")} onClick={() => setOpen(false)}>
          <Logo markSize={34} />
        </Link>

        <nav aria-label={tr("nav.main")} className="hidden items-center gap-1 lg:flex">
          {links.map((item) => item.href.startsWith("#") ? (
            <a key={item.key} href={item.href} className={linkClass(item.key)}>{item.label}</a>
          ) : (
            <Link key={item.key} href={item.href} className={linkClass(item.key)}>{item.label}</Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <ThemeToggle compact />
          <div className="hidden sm:block"><AuthNav /></div>
          <span className="hidden sm:inline-flex">
            <Link href="/builder" className="qc-button-primary whitespace-nowrap">
              {labels.create ?? tr("nav.createMyCv")} <ArrowRight size={16} />
            </Link>
          </span>
          <button
            type="button"
            className="qc-mobile-menu lg:hidden"
            aria-label={open ? tr("nav.close") : tr("nav.open")}
            aria-expanded={open}
            aria-controls="qc-mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="qc-mobile-navigation" className="border-t border-slate-100 bg-white px-4 pb-4 pt-3 shadow-lg dark:border-slate-800 dark:bg-[#171c31] lg:hidden">
          <nav aria-label={tr("nav.mobile")} className="mx-auto grid max-w-6xl gap-1">
            {links.map((item) => item.href.startsWith("#") ? (
              <a key={item.key} href={item.href} onClick={() => setOpen(false)} className={linkClass(item.key)}>{item.label}</a>
            ) : (
              <Link key={item.key} href={item.href} onClick={() => setOpen(false)} className={linkClass(item.key)}>{item.label}</Link>
            ))}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800 sm:hidden">
              <AuthNav />
              <Link href="/builder" onClick={() => setOpen(false)} className="qc-button-primary whitespace-nowrap">
                {labels.create ?? tr("nav.createMyCv")} <ArrowRight size={16} />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
