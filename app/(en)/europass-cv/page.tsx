import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

const URL = "https://quickcv.cv/europass-cv";
export const metadata: Metadata = {
  title: "Europass CV Format — Free Guide & Builder | QuickCV",
  description: "What a Europass CV is, when European employers ask for it, and how to build a clean Europass-style CV as a PDF. Free, no signup.",
  alternates: { canonical: URL },
  openGraph: { title: "Europass CV Format — Free Guide & Builder", description: "Build a clean Europass-style CV as PDF. Free, no signup.", url: URL, type: "website" },
};

const tips = [
  "Europass is a structured EU CV format. Some European employers and portals ask for it by name; others accept any clear reverse-chronological CV.",
  "Use clear section headings: Work Experience, Education, Skills, Languages. Keep dates in a consistent format (MM/YYYY).",
  "List language levels plainly (e.g. English — B2, Portuguese — native). Do not guess a CEFR level if you are unsure.",
  "Save as PDF with a clear file name (Name-Europass-CV.pdf). Avoid photos unless the employer/country expects one.",
  "For Portugal/Spain/France local jobs, pair your CV with the local photo/format rules shown in our country guides.",
];

export default function EuropassPage() {
  const jsonLd = {"@context":"https://schema.org","@graph":[
    {"@type":"WebPage",name:"Europass CV Format — Free Guide & Builder",url:URL,description:"Guide to the Europass CV format and a free builder."},
    {"@type":"FAQPage",mainEntity:[
      {q:"What is a Europass CV?",a:"Europass is a standard CV format used across the European Union. It presents work experience, education, skills and languages in a consistent structure."},
      {q:"Do I have to use Europass in Europe?",a:"No. Use Europass when an employer or portal asks for it. Otherwise a clean reverse-chronological PDF CV is widely accepted."},
      {q:"Can I make a Europass-style CV for free?",a:"Yes. You can build a clean, structured CV in QuickCV and download it as PDF for free, with no signup."},
    ].map(x=>({"@type":"Question",name:x.q,acceptedAnswer:{"@type":"Answer",text:x.a}}))}
  ]};
  return (
    <div className="qc-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}/>
      <main className="mx-auto max-w-4xl px-4 py-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">EU CV format</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">Europass CV — format, when to use it, and a free builder</h1>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">Europass is the EU&apos;s standard CV layout. Use it when an employer asks for it; otherwise a clean one-page PDF works just as well. Either way, keep facts real and dates consistent.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/builder?template=ats" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#3157d5] px-6 py-3 font-semibold text-white hover:bg-[#2446b7]">Build a clean CV <ArrowRight size={16}/></Link>
          <Link href="/templates" className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">See templates</Link>
        </div>
        <section className="mt-10">
          <h2 className="text-xl font-bold">Europass CV tips (practical)</h2>
          <ul className="mt-3 space-y-2">
            {tips.map((tip) => (
              <li key={tip} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600"/><span>{tip}</span></li>
            ))}
          </ul>
        </section>
        <p className="mt-8 text-xs text-slate-500 dark:text-slate-400">Guide only. For the official Europass editor, use the European Union&apos;s Europass website. Last updated: 2027-01-02.</p>
      </main>
    </div>
  );
}
