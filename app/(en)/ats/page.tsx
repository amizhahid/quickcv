"use client";
import Link from "next/link";
import { Check } from "lucide-react";
import AtsTool from "@/components/AtsTool";
import { useLanguage } from "@/components/LanguageProvider";
import { ATS_PAGE_STRINGS } from "@/lib/i18n";

export default function AtsPage() {
 const {lang}=useLanguage(); const t=ATS_PAGE_STRINGS[lang];
 const jsonLd={"@context":"https://schema.org","@type":"WebApplication",name:"QuickCV ATS Checker",url:"https://quickcv.cv/ats",applicationCategory:"BusinessApplication",offers:{"@type":"Offer",price:"0",priceCurrency:"EUR"},description:t.intro};
 return <div className="qc-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/><main className="mx-auto max-w-6xl px-4 py-12">
 <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-600">{t.eyebrow}</p><h1 className="mx-auto mt-2 max-w-2xl text-center text-3xl font-bold leading-tight sm:text-4xl">{t.title}</h1><p className="mx-auto mt-3 max-w-xl text-center text-slate-600">{t.intro}</p>
 <div id="check-score" className="mt-10 rounded-[24px] border border-slate-200/80 bg-white p-4 shadow-[0_10px_34px_rgba(25,39,75,.06)] sm:p-8"><AtsTool/></div>
 <section className="mt-16"><h2 className="text-center text-2xl font-bold">{t.how}</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{t.steps.map(([title,body],i)=><div key={title} className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_6px_22px_rgba(25,39,75,.045)]"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">{i+1}</span><h3 className="mt-4 font-bold">{title}</h3><p className="mt-1.5 text-sm leading-relaxed text-slate-600">{body}</p></div>)}</div></section>
 <section className="mx-auto mt-16 max-w-3xl"><h2 className="text-center text-2xl font-bold">{t.what}</h2><ul className="mt-6 space-y-2.5">{t.benefits.map(x=><li key={x} className="flex items-start gap-2 text-slate-700"><Check size={17} className="mt-0.5 shrink-0 text-emerald-500"/>{x}</li>)}</ul><p className="mt-6 text-center text-sm text-slate-500">{t.disclaimer}</p></section>
 <div className="mt-14 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white"><h2 className="text-2xl font-bold sm:text-3xl">{t.ctaTitle}</h2><p className="mx-auto mt-2 max-w-md text-indigo-100">{t.ctaBody}</p><Link href="/builder" className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">{t.cta}</Link></div>
 </main></div>;
}