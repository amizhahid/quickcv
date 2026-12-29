import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import ScaledPreview from "@/components/ScaledPreview";
import { JOB_EXAMPLES } from "@/lib/examples";

export const metadata: Metadata = {
  title: "CV Examples by Job — Marketing, Teacher, Developer & More | QuickCV.cv",
  description:
    "Free CV examples for real jobs: marketing, teacher, developer, administrator, designer and sales. Preview each CV, then edit it as your own and download the PDF free.",
  alternates: { canonical: "/examples" },
};

export default function ExamplesPage() {
  return (
    <div className="qc-page">
      <SiteHeader active="examples" />

      <main className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-600">CV examples by job</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-center text-3xl font-bold leading-tight sm:text-4xl">
          CV examples you can edit as your own
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
          Pick the example closest to your job, open it in the builder, and replace the words with yours.
          Download a clean one‑page PDF when you’re done — free, no signup.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {JOB_EXAMPLES.map((ex) => (
            <article key={ex.slug} className="flex flex-col overflow-hidden overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(25,39,75,.05)] transition duration-200 hover:-translate-y-1 hover:shadow-xl">
              <ScaledPreview data={ex.data} heightClass="h-[240px]" innerClassName="scale-[0.34] min-[400px]:scale-[0.42]" />
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg font-bold">{ex.heading}</h2>
                <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-slate-600">{ex.description}</p>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                  <Link
                    href={`/builder?example=${ex.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
                  >
                    Edit this CV <ArrowRight size={15} />
                  </Link>
                  <Link href={`/examples/${ex.slug}`} className="font-semibold text-indigo-600 hover:text-indigo-500">
                    View example
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">Your job not listed?</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">
            Start from a template instead — Professional is safe for every industry, and you can switch styles anytime.
          </p>
          <Link href="/templates" className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
            Browse CV templates <ArrowRight size={18} />
          </Link>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-slate-500">
          <Logo markSize={28} />
          <p>Create · Share · Download — made with ♥ for job seekers everywhere.</p>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1"><Link href="/privacy" className="hover:text-indigo-600">Privacy</Link><Link href="/terms" className="hover:text-indigo-600">Terms</Link><Link href="/contact" className="hover:text-indigo-600">Contact</Link><Link href="/builder" className="font-semibold text-indigo-600 hover:text-indigo-500">Start your CV</Link></span>
        </div>
      </footer>
    </div>
  );
}
