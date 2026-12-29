import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import ScaledPreview from "@/components/ScaledPreview";
import { TEMPLATES, sampleCV, type TemplateId } from "@/lib/cv";

const PRESETS: { template: TemplateId; accent: string; label: string }[] = [
  { template: "professional", accent: "#1e3a5f", label: "Professional · Navy" },
  { template: "modern", accent: "#1d4ed8", label: "Modern · Royal Blue" },
  { template: "creative", accent: "#7f1d1d", label: "Creative · Burgundy" },
  { template: "executive", accent: "#b45309", label: "Executive · Bronze" },
  { template: "minimal", accent: "#334155", label: "Minimal · Slate" },
  { template: "compact", accent: "#0f766e", label: "Compact · Teal" },
];

export const metadata: Metadata = {
  title: "Free CV Templates — Professional, Modern, Executive & More | QuickCV.cv",
  description:
    "Free CV templates to download as PDF: Professional, Modern, Minimal, Executive, Creative and Compact. Optional photo, 10 colours, EN/PT/ES/FR headings. No signup, no watermark.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesPage() {
  return (
    <div className="qc-page">
      <SiteHeader active="templates" />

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
            <article key={tpl.id} className="flex flex-col overflow-hidden overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(25,39,75,.05)] transition duration-200 hover:-translate-y-1 hover:shadow-xl">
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#3157d5] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2446b7]"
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

        <section className="mt-16">
          <h2 className="text-center text-2xl font-bold">Popular styles</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">
            Every template × colour combination is one click away in the builder. Start with a preset, change anything later.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRESETS.map((p) => (
              <Link
                key={p.label}
                href={`/builder?template=${p.template}&accent=${encodeURIComponent(p.accent)}`}
                className="group overflow-hidden overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_8px_28px_rgba(25,39,75,.05)] transition duration-200 hover:-translate-y-1 hover:shadow-xl"
              >
                <ScaledPreview data={{ ...sampleCV, template: p.template, accent: p.accent }} heightClass="h-[240px]" innerClassName="scale-[0.34] min-[400px]:scale-[0.42]" />
                <span className="flex items-center justify-between p-4">
                  <span className="font-bold">{p.label}</span>
                  <ArrowRight size={16} className="text-indigo-600 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-14 rounded-[28px] bg-gradient-to-br from-[#203d9b] via-[#3157d5] to-[#5578e8] px-6 py-12 text-center text-white shadow-xl shadow-blue-200/50">
          <h2 className="text-2xl font-bold sm:text-3xl">Not sure which template fits?</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">
            Start with Professional — it’s safe everywhere. You can switch templates anytime without retyping a word.
          </p>
          <Link href="/builder" className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#2446b7] shadow-md transition hover:-translate-y-0.5 hover:bg-blue-50">
            Build my CV — it’s free <ArrowRight size={18} />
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
