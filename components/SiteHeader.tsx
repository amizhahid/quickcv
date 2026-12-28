import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";

export interface SiteHeaderLabels {
  how?: string;
  templates?: string;
  examples?: string;
  guides?: string;
  ats?: string;
  pricing?: string;
  faq?: string;
  create?: string;
}

/** Shared marketing header (same nav everywhere): Templates · Examples · Guides · ATS Checker + auth + CTA. */
export default function SiteHeader({
  active,
  labels = {},
  showAnchors = false,
}: {
  active?: "templates" | "examples" | "guides" | "ats" | "pricing" | "home";
  labels?: SiteHeaderLabels;
  showAnchors?: boolean;
}) {
  const cls = (key: string) =>
    `hover:text-slate-900 ${active === key ? "text-slate-900" : "text-slate-600"}`;
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" aria-label="QuickCV.cv home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {showAnchors && (
            <a href="#how" className={cls("how")}>{labels.how ?? "How it works"}</a>
          )}
          <Link href="/templates" className={cls("templates")}>{labels.templates ?? "Templates"}</Link>
          <Link href="/examples" className={cls("examples")}>{labels.examples ?? "Examples"}</Link>
          <Link href="/guides" className={cls("guides")}>{labels.guides ?? "Guides"}</Link>
          <Link href="/ats" className={cls("ats")}>{labels.ats ?? "ATS Checker"}</Link>
          <Link href="/pricing" className={cls("pricing")}>{labels.pricing ?? "Pricing"}</Link>
          {showAnchors && (
            <a href="#faq" className={cls("faq")}>{labels.faq ?? "FAQ"}</a>
          )}
        </nav>
        <div className="flex items-center gap-3">
          <AuthNav />
          <Link
            href="/builder"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 sm:flex"
          >
            {labels.create ?? "Create my CV"} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}
