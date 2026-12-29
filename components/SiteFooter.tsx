"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import { useLanguage } from "@/components/LanguageProvider";

/** Shared footer for every page — fully translated and dark-mode safe. */
export default function SiteFooter({ showAuthNav = false }: { showAuthNav?: boolean }) {
  const { tr } = useLanguage();
  return (
    <footer className="border-t border-slate-100 py-8 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-slate-500">
        <Logo markSize={28} />
        <p>{tr("common.footerTagline")}</p>
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {showAuthNav && <AuthNav />}
          <Link href="/privacy" className="hover:text-indigo-600">{tr("common.privacy")}</Link>
          <Link href="/terms" className="hover:text-indigo-600">{tr("common.terms")}</Link>
          <Link href="/contact" className="hover:text-indigo-600">{tr("common.contact")}</Link>
          <Link href="/builder" className="font-semibold text-indigo-600 hover:text-indigo-500">{tr("common.startCv")}</Link>
        </span>
      </div>
    </footer>
  );
}
