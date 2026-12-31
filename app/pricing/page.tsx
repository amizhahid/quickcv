"use client";
import Link from "next/link";
import { Check } from "lucide-react";
import WaitlistForm from "@/components/WaitlistForm";
import { useLanguage } from "@/components/LanguageProvider";
import { PRICING_STRINGS } from "@/lib/i18n";

export default function PricingPage() {
 const {lang}=useLanguage(); const t=PRICING_STRINGS[lang];
 return <div className="qc-page"><main className="mx-auto max-w-6xl px-4 py-12">
 <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-600">{t.eyebrow}</p>
 <h1 className="mx-auto mt-2 max-w-2xl text-center text-3xl font-bold leading-tight sm:text-4xl">{t.title}</h1>
 <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">{t.intro}</p>
 <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
 <article className="flex flex-col rounded-3xl border-2 border-indigo-600 bg-white p-7 shadow-sm"><h2 className="text-lg font-bold">{t.free}</h2><p className="mt-2 text-4xl font-bold">€0 <span className="text-base font-medium text-slate-500">{t.forever}</span></p><p className="mt-1 text-sm text-slate-500">{t.noCard}</p><ul className="mt-5 flex-1 space-y-2">{t.freeItems.map(x=><li key={x} className="flex items-start gap-2 text-sm text-slate-700"><Check size={16} className="mt-0.5 shrink-0 text-emerald-500"/>{x}</li>)}</ul><Link href="/builder" className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-500">{t.start}</Link></article>
 <article className="flex flex-col rounded-3xl border border-slate-200 bg-slate-50 p-7 shadow-sm"><div className="flex items-center justify-between gap-2"><h2 className="text-lg font-bold">{t.pro}</h2><span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">{t.soon}</span></div><p className="mt-2 text-4xl font-bold">{t.from}<span className="text-base font-medium text-slate-500">{t.month}</span></p><p className="mt-1 text-sm text-slate-500">{t.founders}</p><ul className="mt-5 flex-1 space-y-2">{t.proItems.map(x=><li key={x} className="flex items-start gap-2 text-sm text-slate-700"><Check size={16} className="mt-0.5 shrink-0 text-indigo-500"/>{x}</li>)}</ul><p className="mt-7 text-sm font-medium text-slate-600">{t.waitLabel}</p><div className="mt-3"><WaitlistForm/></div></article>
 </div><section className="mx-auto mt-14 max-w-3xl"><h2 className="text-center text-2xl font-bold">{t.faq}</h2><div className="mt-6 space-y-3">{t.questions.map((q,i)=><details key={q} className="group rounded-2xl border border-slate-200 p-5 [&_summary::-webkit-details-marker]:hidden"><summary className="min-h-[28px] cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-sm leading-relaxed text-slate-600">{t.answers[i]}</p></details>)}</div></section>
 </main></div>;
}