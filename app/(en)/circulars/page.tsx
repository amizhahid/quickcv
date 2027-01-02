import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { CalendarClock, ExternalLink, Newspaper } from "lucide-react";
import { getServerSupabase } from "@/lib/supabase";
import type { Circular } from "@/lib/admin";
import JobAlertForm from "@/components/JobAlertForm";
import { TOOL_HEADING_STRINGS } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Govt Job Circular 2027 Bangladesh — সরকারি চাকরির সার্কুলার | QuickCV",
  description:
    "Latest Bangladesh job circulars: BCS, bank, government and primary teacher jobs with deadlines and apply links. Make your CV free with QuickCV.",
  alternates: { canonical: "https://quickcv.cv/circulars", languages: hreflangLanguages("/circulars") },
};

async function fetchCirculars(): Promise<{ circulars: Circular[]; today: string }> {
  "use cache";
  // Re-check Supabase at most every 5 minutes; new circulars appear without a deploy.
  cacheLife({ revalidate: 300 });
  const today = new Date().toISOString().slice(0, 10);
  try {
    const db = getServerSupabase();
    const { data, error } = await db
      .from("circulars")
      .select("*")
      .eq("is_published", true)
      .order("deadline", { ascending: true, nullsFirst: false })
      .order("created_at", { ascending: false });
    if (error) return { circulars: [], today };
    return { circulars: (data ?? []) as Circular[], today };
  } catch {
    // Supabase not configured / migration not run yet — show empty state.
    return { circulars: [], today };
  }
}

const CATEGORY_LABEL: Record<Circular["category"], string> = {
  bcs: "BCS",
  bank: "Bank job",
  govt: "Govt job",
  teacher: "Teacher",
  other: "Job",
};

const CATEGORY_CV: Record<Circular["category"], string> = {
  bcs: "/bcs-cv",
  bank: "/bank-job-cv",
  govt: "/govt-job-cv",
  teacher: "/primary-teacher-cv",
  other: "/govt-job-cv",
};

const L: Record<string, { intro: string; deadline: string; closed: string; today: string; daysLeft: string; posts: string; apply: string; official: string; make: string; emptyH: string; emptyB: string; exam: string; cats: Record<string, string> }> = {
  en: { intro: "BCS, bank, government and teacher job circulars with deadlines. Always verify details on the official source before applying, then make your CV free — no signup.", deadline: "Deadline", closed: "(closed)", today: "(today!)", daysLeft: "{n} days left", posts: "{v} posts", apply: "Apply", official: "Official circular", make: "Make CV for this job", emptyH: "No circulars listed yet", emptyB: "New circulars will appear here. Meanwhile, prepare your CV in the right format.", exam: "Exam coming up?", cats: { bcs: "BCS", bank: "Bank job", govt: "Govt job", teacher: "Teacher", other: "Job" } },
  bn: { intro: "BCS, ব্যাংক, সরকারি ও শিক্ষক চাকরির সার্কুলার — ডেডলাইনসহ। আবেদনের আগে অফিসিয়াল সোর্সে বিস্তারিত যাচাই করে নিন, তারপর ফ্রিতে CV তৈরি করুন — কোনো সাইন-আপ নেই।", deadline: "ডেডলাইন", closed: "(বন্ধ)", today: "(আজই!)", daysLeft: "{n} দিন বাকি", posts: "{v}টি পদ", apply: "আবেদন করুন", official: "অফিসিয়াল সার্কুলার", make: "এই চাকরির জন্য CV তৈরি করুন", emptyH: "এখনো কোনো সার্কুলার তালিকাভুক্ত হয়নি", emptyB: "নতুন সার্কুলার এখানে আসবে। ইতিমধ্যে সঠিক ফরম্যাটে আপনার CV তৈরি করে রাখুন।", exam: "পরীক্ষা আসছে?", cats: { bcs: "BCS", bank: "ব্যাংক চাকরি", govt: "সরকারি চাকরি", teacher: "শিক্ষক", other: "চাকরি" } },
  pt: { intro: "Circulares de empregos BCS, bancários, públicos e de professores com prazos. Verifique sempre os detalhes na fonte oficial antes de se candidatar e crie o seu CV grátis — sem registo.", deadline: "Prazo", closed: "(encerrado)", today: "(hoje!)", daysLeft: "faltam {n} dias", posts: "{v} vagas", apply: "Candidatar", official: "Circular oficial", make: "Criar CV para esta vaga", emptyH: "Ainda sem circulares", emptyB: "Novas circulares aparecerão aqui. Entretanto, prepare o seu CV no formato certo.", exam: "Exame a aproximar-se?", cats: { bcs: "BCS", bank: "Emprego bancário", govt: "Emprego público", teacher: "Professor", other: "Emprego" } },
  es: { intro: "Circulares de empleo BCS, bancario, público y docente con plazos. Verifica siempre los detalles en la fuente oficial antes de postularte y crea tu CV gratis, sin registro.", deadline: "Plazo", closed: "(cerrado)", today: "(¡hoy!)", daysLeft: "quedan {n} días", posts: "{v} plazas", apply: "Postularme", official: "Circular oficial", make: "Crear CV para este empleo", emptyH: "Aún no hay circulares", emptyB: "Las nuevas circulares aparecerán aquí. Mientras tanto, prepara tu CV en el formato correcto.", exam: "¿Se acerca un examen?", cats: { bcs: "BCS", bank: "Empleo bancario", govt: "Empleo público", teacher: "Docente", other: "Empleo" } },
  fr: { intro: "Circulaires d'emploi BCS, banque, fonction publique et enseignement avec délais. Vérifiez toujours les détails sur la source officielle avant de postuler, puis créez votre CV gratuitement — sans inscription.", deadline: "Date limite", closed: "(fermé)", today: "(aujourd'hui !)", daysLeft: "plus que {n} jours", posts: "{v} postes", apply: "Postuler", official: "Circulaire officielle", make: "Créer un CV pour ce poste", emptyH: "Aucune circulaire pour le moment", emptyB: "Les nouvelles circulaires apparaîtront ici. En attendant, préparez votre CV au bon format.", exam: "Un examen approche ?", cats: { bcs: "BCS", bank: "Emploi bancaire", govt: "Fonction publique", teacher: "Enseignant", other: "Emploi" } },
};

export default async function CircularsPage({ locale = "en" }: { locale?: string }) {
  const t = L[locale] ?? L.en;
  const h = (TOOL_HEADING_STRINGS[locale as keyof typeof TOOL_HEADING_STRINGS] ?? TOOL_HEADING_STRINGS.en).circulars;
  const lp = locale === "en" ? "" : `/${locale}`;
  const { circulars, today } = await fetchCirculars();
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://quickcv.cv/" },
      { "@type": "ListItem", position: 2, name: "Job Circulars", item: "https://quickcv.cv/circulars" },
    ] },
    { "@type": "ItemList", name: "Bangladesh job circulars", url: "https://quickcv.cv/circulars",
      numberOfItems: circulars.length,
      itemListElement: circulars.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, ...(c.apply_url || c.source_url ? { url: c.apply_url || c.source_url } : {}) })) },
  ] };

  return (
    <div className="qc-page"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-6">
        <p className="qc-eyebrow">{h.eyebrow}</p>
        <h1 className="qc-heading mt-1.5 text-[26px] leading-tight sm:text-4xl">
          {h.title}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">{t.intro}</p>

        <div className="mt-4 flex flex-wrap gap-2">{([["বাংলা সিভি মেকার","/bn"],["CV Builder",`${lp}/builder`],["BCS CV",`${lp}/bcs-cv`],["Bank CV",`${lp}/bank-job-cv`],["Govt CV",`${lp}/govt-job-cv`],["Teacher CV",`${lp}/primary-teacher-cv`],["Photo & signature",`${lp}/photo-resizer`],["Teletalk photo guide",`${lp}/teletalk-photo-signature`]] as [string,string][]).filter(([label]) => label !== "বাংলা সিভি মেকার" || locale === "en" || locale === "bn").map(([l,h])=><Link key={h} href={h} className="inline-flex min-h-[44px] items-center rounded-full bg-indigo-50 px-4 text-sm font-semibold text-indigo-700">{l}</Link>)}</div>
        {circulars.length === 0 ? (
          <div className="qc-card mt-6 px-5 py-7 text-center sm:px-8">
            <Newspaper className="mx-auto text-indigo-500" size={28} />
            <h2 className="mt-3 text-lg font-bold text-slate-900">{t.emptyH}</h2>
            <p className="mx-auto mt-1 max-w-sm text-sm text-slate-600">{t.emptyB}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <Link href={`${lp}/govt-job-cv`} className="inline-flex min-h-[44px] items-center rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500">
                Govt Job CV
              </Link>
              <Link href={`${lp}/bcs-cv`} className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 px-5 py-2.5 font-semibold text-slate-700">
                BCS CV
              </Link>
              <Link href={`${lp}/bank-job-cv`} className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 px-5 py-2.5 font-semibold text-slate-700">
                Bank Job CV
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {circulars.map((c) => {
              const expired = Boolean(c.deadline && c.deadline < today); const daysLeft = c.deadline ? Math.ceil((Date.parse(c.deadline)-Date.parse(today))/86400000) : null;
              return (
                <article key={c.id} className={`qc-card px-4 py-4 sm:px-5 ${expired?"opacity-60":""}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-indigo-700">
                      {t.cats[c.category] ?? CATEGORY_LABEL[c.category]}
                    </span>
                    {c.deadline && (
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold ${expired ? "text-rose-600" : "text-slate-500"}`}>
                        <CalendarClock size={13} /> {t.deadline} {c.deadline}
                        {expired ? ` ${t.closed}` : daysLeft===0 ? ` ${t.today}` : daysLeft!==null && daysLeft<=7 ? ` (${t.daysLeft.replace("{n}", String(daysLeft))})` : ""}
                      </span>
                    )}
                    {c.vacancy && <span className="text-xs font-semibold text-slate-500">{/^\d+$/.test(c.vacancy.trim()) ? t.posts.replace("{v}", c.vacancy.trim()) : c.vacancy}</span>}
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-slate-900">{c.title}</h2>
                  {c.organization && <p className="text-sm text-slate-500">{c.organization}</p>}
                  {c.description && (
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{c.description}</p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {c.apply_url && (
                      <a href={c.apply_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">
                        {t.apply} <ExternalLink size={14} />
                      </a>
                    )}
                    {c.source_url && (
                      <a href={c.source_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
                        {t.official} <ExternalLink size={14} />
                      </a>
                    )}
                    <Link href={`${lp}${CATEGORY_CV[c.category]}`} className="inline-flex min-h-[44px] items-center rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
                      {t.make}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
        <JobAlertForm />
        <p className="mt-6 text-sm text-slate-600">{t.exam} <Link href={`${lp}/result-admit-card`} className="font-semibold text-indigo-600">Admit card &amp; result official links</Link> · <Link href={`${lp}/biodata`} className="font-semibold text-indigo-600">Biodata maker</Link></p>
      </main>
    </div>
  );
}
