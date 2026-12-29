import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import AtsTool from "@/components/AtsTool";

export const metadata: Metadata = {
  title: "Free CV Job Match Checker | QuickCV.cv",
  description:
    "Free ATS checker: paste your CV and a job description to get a job-match estimate, missing keywords and specific fixes. No signup, nothing stored.",
  alternates: { canonical: "/ats" },
};

const HOW = [
  { title: "Paste your CV + the job advert", text: "Copy your CV text and the full job description. The more detail you paste, the more accurate the score." },
  { title: "Get your score + gaps", text: "Keyword match %, section scores (contact, experience evidence, skills), and exactly which terms are missing." },
  { title: "Fix, then re‑check", text: "Weave in the missing keywords where they’re true, quantify your bullets, and re‑run the scan in seconds." },
];

export default function AtsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "QuickCV ATS Checker",
    url: "https://quickcv.cv/ats",
    applicationCategory: "BusinessApplication",
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    description:
      "Free ATS checker: compare your CV text against a job description and get a match score, missing keywords and specific fixes.",
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" aria-label="QuickCV.cv home">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <Link href="/templates" className="hover:text-slate-900">Templates</Link>
            <Link href="/examples" className="hover:text-slate-900">Examples</Link>
            <Link href="/guides" className="hover:text-slate-900">Guides</Link>
            <Link href="/ats" className="text-slate-900">ATS Checker</Link>
          </nav>
          <div className="flex items-center gap-3">
            <AuthNav />
            <Link
              href="/builder"
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 sm:flex"
            >
              Create my CV
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-600">Free ATS checker</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-center text-3xl font-bold leading-tight sm:text-4xl">
          How closely does your CV match this job?
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
          Compare your CV with a job description, identify relevant missing terms and find practical ways to improve your application.
          This is a text-based estimate, not a prediction of any employer’s screening decision.
        </p>

        <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-8" id="check-score">
          <AtsTool />
        </div>

        <section className="mt-16">
          <h2 className="text-center text-2xl font-bold">How it works</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {HOW.map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-center text-2xl font-bold">What you get</h2>
          <ul className="mt-6 space-y-2.5">
            {[
              "Keyword gap analysis — the exact terms in the advert that your CV is missing",
              "Section‑by‑section breakdown (contact, experience evidence, skills, summary, education)",
              "Specific fixes tied to the job you pasted — not generic tips",
              "Private by design — analysis runs in your browser, nothing is uploaded or stored",
            ].map((b) => (
              <li key={b} className="flex items-start gap-2 text-slate-700">
                <Check size={17} className="mt-0.5 shrink-0 text-emerald-500" /> {b}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-sm text-slate-500">
            The score is a text-based estimate, not a measure of an employer’s ATS and not a guarantee of passing screening. Never add skills or experience you do not have.
          </p>
        </section>

        <div className="mt-14 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">Build an ATS‑ready CV from scratch</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">Standard headings, real selectable text, one‑page PDF — QuickCV templates are built to be parsed.</p>
          <Link href="/builder" className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
            Build my CV — free
          </Link>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-slate-500">
          <Logo markSize={28} />
          <p>Create · Share · Download — made with ♥ for job seekers everywhere.</p>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/privacy" className="hover:text-indigo-600">Privacy</Link>
            <Link href="/terms" className="hover:text-indigo-600">Terms</Link>
            <Link href="/contact" className="hover:text-indigo-600">Contact</Link>
            <Link href="/builder" className="font-semibold text-indigo-600 hover:text-indigo-500">Start your CV</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
