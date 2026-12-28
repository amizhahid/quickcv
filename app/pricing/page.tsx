import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import WaitlistForm from "@/components/WaitlistForm";

export const metadata: Metadata = {
  title: "Pricing — Free Forever, Pro Coming Soon | QuickCV.cv",
  description:
    "QuickCV.cv is free: unlimited CVs, PDF downloads, share links and ATS checks. Join the Pro waitlist for AI summaries, job tailoring and premium templates.",
  alternates: { canonical: "/pricing" },
};

const FREE = [
  "Unlimited CVs (guest + cloud)",
  "All 6 templates × 10 colours",
  "Photo upload with drag‑to‑crop",
  "Unlimited one‑page PDF downloads — no watermark",
  "Share links + QR codes",
  "Cloud saving, dashboard & view counts",
  "ATS Match checker in the Builder",
  "20 job examples + CV guides",
];

const PRO = [
  "AI summary & bullet‑point writer",
  "AI job tailoring (match any advert in minutes)",
  "Unlimited ATS deep‑checks vs job descriptions",
  "Premium templates (exclusive layouts & fonts)",
  "Custom short‑link slug of your choice",
  "Priority support",
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader active="pricing" />
      <main className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-600">Pricing</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-center text-3xl font-bold leading-tight sm:text-4xl">
          Free forever. Pro when you need superpowers.
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
          Everything you need to build and send a professional CV is free — no credit card, no watermark, no limits.
          Pro will add AI help for people applying to many jobs.
        </p>

        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
          <article className="flex flex-col rounded-3xl border-2 border-indigo-600 bg-white p-7 shadow-sm">
            <h2 className="text-lg font-bold">Free</h2>
            <p className="mt-2 text-4xl font-bold">
              €0 <span className="text-base font-medium text-slate-500">forever</span>
            </p>
            <p className="mt-1 text-sm text-slate-500">No credit card. Start instantly as a guest.</p>
            <ul className="mt-5 flex-1 space-y-2">
              {FREE.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                  <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" /> {f}
                </li>
              ))}
            </ul>
            <Link
              href="/builder"
              className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-500"
            >
              Start building free
            </Link>
          </article>

          <article className="flex flex-col rounded-3xl border border-slate-200 bg-slate-50 p-7 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Pro</h2>
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">COMING SOON</span>
            </div>
            <p className="mt-2 text-4xl font-bold">
              From €6<span className="text-base font-medium text-slate-500">/month planned</span>
            </p>
            <p className="mt-1 text-sm text-slate-500">Founding members lock launch pricing. Cancel anytime.</p>
            <ul className="mt-5 flex-1 space-y-2">
              {PRO.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                  <Check size={16} className="mt-0.5 shrink-0 text-indigo-500" /> {f}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm font-medium text-slate-600">Join the waitlist for launch updates:</p>
            <div className="mt-3">
              <WaitlistForm />
            </div>
          </article>
        </div>

        <section className="mx-auto mt-14 max-w-3xl">
          <h2 className="text-center text-2xl font-bold">Pricing FAQ</h2>
          <div className="mt-6 space-y-3">
            {(
              [
                ["Is QuickCV really free?", "Yes — building, downloading PDFs, sharing links and ATS checks are free with no watermark and no account required. Cloud saving needs a free account."],
                ["When does Pro launch?", "We’re building the AI features now (summary/bullet writing and job tailoring). Join the waitlist above and we’ll email you at launch — founding members get the launch price locked."],
                ["Will my CVs stay safe if I don’t upgrade?", "Always. Free CVs are never deleted for billing reasons, and your data stays yours — private by default unless you share a public link."],
                ["Why charge at all?", "Hosting, PDF generation and AI APIs cost money. Pro funds those while keeping the core builder free forever."],
              ] as [string, string][]
            ).map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-slate-200 p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="min-h-[28px] cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>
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
