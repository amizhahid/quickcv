import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "CV Guides — Write a Better CV | QuickCV.cv",
  description:
    "Free CV guides: how to write a CV summary, ATS keywords that get interviews, and how to fit your CV on one page. Practical, example‑filled, and free.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" aria-label="QuickCV.cv home">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <Link href="/templates" className="hover:text-slate-900">Templates</Link>
            <Link href="/examples" className="hover:text-slate-900">Examples</Link>
            <Link href="/guides" className="text-slate-900">Guides</Link>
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
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-600">CV guides</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-center text-3xl font-bold leading-tight sm:text-4xl">
          Write a CV that gets interviews
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
          Short, practical guides with copy‑paste formulas and real examples. Read one, then open the builder.
        </p>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
          {GUIDES.map((g) => (
            <article key={g.slug} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <h2 className="text-lg font-bold leading-snug">{g.title}</h2>
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-slate-400">
                <Clock size={12} /> {g.minutes}
              </p>
              <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-slate-600">{g.description}</p>
              <Link href={`/guides/${g.slug}`} className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
                Read the guide <ArrowRight size={15} />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">Ready to write yours?</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">Start from a template or a job example — download the PDF free.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/builder" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
              Build my CV <ArrowRight size={18} />
            </Link>
            <Link href="/examples" className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">
              See examples
            </Link>
          </div>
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
