import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import ScaledPreview from "@/components/ScaledPreview";
import { TEMPLATES, sampleCV } from "@/lib/cv";

export const metadata: Metadata = {
  title: "Free CV Templates — Professional, Modern, Executive & More | QuickCV.cv",
  description:
    "Free CV templates to download as PDF: Professional, Modern, Minimal, Executive, Creative and Compact. Optional photo, 10 colours, EN/PT/ES/FR headings. No signup, no watermark.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" aria-label="QuickCV.cv home">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <Link href="/#how" className="hover:text-slate-900">How it works</Link>
            <Link href="/templates" className="text-slate-900">Templates</Link>
          </nav>
          <div className="flex items-center gap-3">
            <AuthNav />
            <Link
              href="/builder"
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 sm:flex"
            >
              Create my CV <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-600">Free CV templates</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-center text-3xl font-bold leading-tight sm:text-4xl">
          CV templates for every job — download free as PDF
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
          Six templates, ten accent colours and an optional photo. Every template generates a clean one‑page A4 PDF —
          no signup, no watermark. Switch anytime; your words stay the same.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((tpl) => (
            <article key={tpl.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
              <ScaledPreview data={{ ...sampleCV, template: tpl.id }} heightClass="h-[240px]" innerClassName="scale-[0.34] min-[400px]:scale-[0.42]" />
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg font-bold">{tpl.name}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{tpl.blurb}</p>
                <ul className="mt-3 space-y-1">
                  {tpl.bestFor.map((b) => (
                    <li key={b} className="flex items-center gap-1.5 text-sm text-slate-600">
                      <Check size={14} className="shrink-0 text-emerald-500" /> {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                  <Link
                    href={`/builder?template=${tpl.id}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
                  >
                    Use this template <ArrowRight size={15} />
                  </Link>
                  <Link href={`/templates/${tpl.id}`} className="font-semibold text-indigo-600 hover:text-indigo-500">
                    View details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">Not sure which template fits?</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">
            Start with Professional — it’s safe everywhere. You can switch templates anytime without retyping a word.
          </p>
          <Link href="/builder" className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
            Build my CV — it’s free <ArrowRight size={18} />
          </Link>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-slate-500">
          <Logo markSize={28} />
          <p>Create · Share · Download — made with ♥ for job seekers everywhere.</p>
          <Link href="/builder" className="font-semibold text-indigo-600 hover:text-indigo-500">Start your CV</Link>
        </div>
      </footer>
    </div>
  );
}
