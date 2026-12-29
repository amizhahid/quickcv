"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WaitlistForm from "@/components/WaitlistForm";
import { useLanguage } from "@/components/LanguageProvider";

export default function PricingClient() {
  const { tr } = useLanguage();
  const FREE = [
    tr("pricing.free1"),
    tr("pricing.free2"),
    tr("pricing.free3"),
    tr("pricing.free4"),
    tr("pricing.free5"),
    tr("pricing.free6"),
    tr("pricing.free7"),
    tr("pricing.free8"),
  ];
  const PRO = [
    tr("pricing.pro1"),
    tr("pricing.pro2"),
    tr("pricing.pro3"),
    tr("pricing.pro4"),
    tr("pricing.pro5"),
    tr("pricing.pro6"),
  ];
  const FAQS: [string, string][] = [
    [tr("pricing.faq1Q"), tr("pricing.faq1A")],
    [tr("pricing.faq2Q"), tr("pricing.faq2A")],
    [tr("pricing.faq3Q"), tr("pricing.faq3A")],
    [tr("pricing.faq4Q"), tr("pricing.faq4A")],
  ];

  return (
    <div className="qc-page">
      <SiteHeader active="pricing" />
      <main className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-600">
          {tr("pricing.eyebrow")}
        </p>
        <h1 className="mx-auto mt-2 max-w-2xl text-center text-3xl font-bold leading-tight sm:text-4xl">
          {tr("pricing.title")}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
          {tr("pricing.subtitle")}
        </p>

        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
          <article className="flex flex-col rounded-3xl border-2 border-indigo-600 bg-white p-7 shadow-sm">
            <h2 className="text-lg font-bold">{tr("pricing.free")}</h2>
            <p className="mt-2 text-4xl font-bold">
              €0 <span className="text-base font-medium text-slate-500">{tr("pricing.forever")}</span>
            </p>
            <p className="mt-1 text-sm text-slate-500">{tr("pricing.noCard")}</p>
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
              {tr("pricing.startFree")}
            </Link>
          </article>

          <article className="flex flex-col rounded-3xl border border-slate-200 bg-slate-50 p-7 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">{tr("pricing.pro")}</h2>
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
                {tr("pricing.comingSoon")}
              </span>
            </div>
            <p className="mt-2 text-4xl font-bold">
              {tr("pricing.proPrice")}
            </p>
            <p className="mt-1 text-sm text-slate-500">{tr("pricing.founding")}</p>
            <ul className="mt-5 flex-1 space-y-2">
              {PRO.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                  <Check size={16} className="mt-0.5 shrink-0 text-indigo-500" /> {f}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm font-medium text-slate-600">{tr("pricing.waitlistNote")}</p>
            <div className="mt-3">
              <WaitlistForm />
            </div>
          </article>
        </div>

        <section className="mx-auto mt-14 max-w-3xl">
          <h2 className="text-center text-2xl font-bold">{tr("pricing.faqTitle")}</h2>
          <div className="mt-6 space-y-3">
            {FAQS.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-slate-200 p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="min-h-[28px] cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
