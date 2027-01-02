import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import AtsTool from "@/components/AtsTool";
import type { AtsJob } from "@/lib/ats-jobs";
import type { UiLang } from "@/lib/i18n";

const labels: Record<UiLang, { sample: string; paste: string; tips: string; related: string; cv: string; letter: string }> = {
  en:{sample:"Sample job description (copy into the checker)",paste:"Copy this, then paste it into the 'Job description' box below and run the check.",tips:"Keywords & tips for this role",related:"Related tools",cv:"CV for this job",letter:"Cover letter for this job"},
  bn:{sample:"নমুনা চাকরির বিবরণ (চেকারে কপি করুন)",paste:"এটা কপি করে নিচের 'Job description' বক্সে পেস্ট করুন, তারপর চেক চালান।",tips:"এই পদের কীওয়ার্ড ও টিপস",related:"সম্পর্কিত টুল",cv:"এই চাকরির CV",letter:"এই চাকরির কভার লেটার"},
  pt:{sample:"Exemplo de descrição da vaga",paste:"Copie e cole na caixa de descrição abaixo.",tips:"Palavras-chave e dicas",related:"Ferramentas relacionadas",cv:"CV para esta vaga",letter:"Carta para esta vaga"},
  es:{sample:"Ejemplo de descripción del puesto",paste:"Cópialo y pégalo en la caja de descripción abajo.",tips:"Palabras clave y consejos",related:"Herramientas relacionadas",cv:"CV para este puesto",letter:"Carta para este puesto"},
  fr:{sample:"Exemple de description de poste",paste:"Copiez-le dans la case description ci-dessous.",tips:"Mots-clés et conseils",related:"Outils liés",cv:"CV pour ce poste",letter:"Lettre pour ce poste"},
};

export default function AtsJobPage({ job, lang }: { job: AtsJob; lang: UiLang }) {
  const c = job[lang === "bn" ? "bn" : "en"];
  const t = labels[lang];
  const prefix = lang === "en" ? "" : `/${lang}`;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">ATS keyword check</p>
      <h1 className="mt-2 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">{c.title}</h1>
      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{c.intro}</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <h2 className="text-base font-bold">{t.sample}</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.paste}</p>
          <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:bg-slate-800 dark:text-slate-100">{c.sampleJd}</pre>
          <h3 className="mt-5 text-sm font-bold">{t.tips}</h3>
          <ul className="mt-2 space-y-2">
            {c.tips.map((tip) => (
              <li key={tip} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-600"/><span>{tip}</span></li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href={`${prefix}/cv/${job.packSlug}`} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium hover:border-indigo-300 dark:border-slate-600 dark:bg-slate-900">{t.cv}</Link>
            <Link href={`${prefix}/${job.coverSlug}`} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium hover:border-indigo-300 dark:border-slate-600 dark:bg-slate-900">{t.letter}</Link>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-5">
          <AtsTool />
        </div>
      </div>
    </div>
  );
}
