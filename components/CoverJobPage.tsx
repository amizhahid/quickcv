import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import type { CoverJob } from "@/lib/cover-letter-jobs";
import type { UiLang } from "@/lib/i18n";

const labels: Record<UiLang, { edit: string; sample: string; tips: string; related: string; cv: string; ats: string }> = {
  en:{edit:"Edit this letter in the builder",sample:"Sample letter (copy & edit)",tips:"Tips that get replies",related:"Related tools",cv:"CV for this job",ats:"Check ATS score"},
  bn:{edit:"বিল্ডারে এই চিঠি এডিট করুন",sample:"নমুনা চিঠি (কপি করে এডিট করুন)",tips:"উত্তর পাওয়ার টিপস",related:"সম্পর্কিত টুল",cv:"এই চাকরির CV",ats:"ATS স্কোর চেক করুন"},
  pt:{edit:"Editar esta carta",sample:"Exemplo de carta",tips:"Dicas",related:"Ferramentas relacionadas",cv:"CV para esta vaga",ats:"Verificar ATS"},
  es:{edit:"Editar esta carta",sample:"Carta de ejemplo",tips:"Consejos",related:"Herramientas relacionadas",cv:"CV para este puesto",ats:"Comprobar ATS"},
  fr:{edit:"Modifier cette lettre",sample:"Lettre exemple",tips:"Conseils",related:"Outils liés",cv:"CV pour ce poste",ats:"Vérifier le score ATS"},
};

export default function CoverJobPage({ job, lang }: { job: CoverJob; lang: UiLang }) {
  const c = job[lang === "bn" ? "bn" : "en"]; // BN + EN copy; others fall back to EN
  const t = labels[lang];
  const prefix = lang === "en" ? "" : `/${lang}`;
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Cover letter example</p>
      <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">{c.title}</h1>
      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{c.intro}</p>
      <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold">{c.sampleTitle}</h2>
          <Link href={`${prefix}/cover-letter`} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#3157d5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2446b7]">{t.edit} <ArrowRight size={15}/></Link>
        </div>
        <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:bg-slate-800 dark:text-slate-100">{c.body}</pre>
      </div>
      <section className="mt-10">
        <h2 className="text-xl font-bold">{t.tips}</h2>
        <ul className="mt-3 space-y-2">
          {c.tips.map((tip) => (
            <li key={tip} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600"/><span>{tip}</span></li>
          ))}
        </ul>
      </section>
      <section className="mt-10 rounded-2xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/50">
        <h2 className="text-base font-bold">{t.related}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href={`${prefix}/cv/${job.packSlug}`} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium hover:border-indigo-300 dark:border-slate-600 dark:bg-slate-900">{t.cv}</Link>
          <Link href={`${prefix}/${job.atsSlug}`} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium hover:border-indigo-300 dark:border-slate-600 dark:bg-slate-900">{t.ats}</Link>
          <Link href={`${prefix}/cover-letter`} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium hover:border-indigo-300 dark:border-slate-600 dark:bg-slate-900">{t.edit}</Link>
        </div>
      </section>
    </div>
  );
}
