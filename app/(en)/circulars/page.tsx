import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { CalendarClock, ExternalLink, Newspaper } from "lucide-react";
import { getServerSupabase } from "@/lib/supabase";
import type { Circular } from "@/lib/admin";
import JobAlertForm from "@/components/JobAlertForm";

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

export default async function CircularsPage() {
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
        <p className="qc-eyebrow">Job circulars</p>
        <h1 className="qc-heading mt-1.5 text-[26px] leading-tight sm:text-4xl">
          Bangladesh job circulars
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
          BCS, bank, government and teacher job circulars with deadlines. Always verify details on
          the official source before applying, then make your CV free — no signup.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">{[["বাংলা সিভি মেকার","/bn"],["CV Builder","/builder"],["BCS CV","/bcs-cv"],["Bank CV","/bank-job-cv"],["Govt CV","/govt-job-cv"],["Teacher CV","/primary-teacher-cv"],["Photo & signature","/photo-resizer"]].map(([l,h])=><Link key={h} href={h} className="inline-flex min-h-[40px] items-center rounded-full bg-indigo-50 px-4 text-sm font-semibold text-indigo-700">{l}</Link>)}</div>
        {circulars.length === 0 ? (
          <div className="qc-card mt-6 px-5 py-7 text-center sm:px-8">
            <Newspaper className="mx-auto text-indigo-500" size={28} />
            <h2 className="mt-3 text-lg font-bold text-slate-900">No circulars listed yet</h2>
            <p className="mx-auto mt-1 max-w-sm text-sm text-slate-600">
              New circulars will appear here. Meanwhile, prepare your CV in the right format.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <Link href="/govt-job-cv" className="inline-flex min-h-[44px] items-center rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500">
                Govt Job CV
              </Link>
              <Link href="/bcs-cv" className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 px-5 py-2.5 font-semibold text-slate-700">
                BCS CV
              </Link>
              <Link href="/bank-job-cv" className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 px-5 py-2.5 font-semibold text-slate-700">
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
                      {CATEGORY_LABEL[c.category]}
                    </span>
                    {c.deadline && (
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold ${expired ? "text-rose-600" : "text-slate-500"}`}>
                        <CalendarClock size={13} /> Deadline {c.deadline}
                        {expired ? " (closed)" : daysLeft===0 ? " (today!)" : daysLeft!==null && daysLeft<=7 ? ` (${daysLeft} days left)` : ""}
                      </span>
                    )}
                    {c.vacancy && <span className="text-xs font-semibold text-slate-500">{/^\d+$/.test(c.vacancy.trim()) ? `${c.vacancy} posts` : c.vacancy}</span>}
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-slate-900">{c.title}</h2>
                  {c.organization && <p className="text-sm text-slate-500">{c.organization}</p>}
                  {c.description && (
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{c.description}</p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {c.apply_url && (
                      <a href={c.apply_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">
                        Apply <ExternalLink size={14} />
                      </a>
                    )}
                    {c.source_url && (
                      <a href={c.source_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
                        Official circular <ExternalLink size={14} />
                      </a>
                    )}
                    <Link href={CATEGORY_CV[c.category]} className="inline-flex min-h-[44px] items-center rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
                      Make CV for this job
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
        <JobAlertForm />
        <p className="mt-6 text-sm text-slate-600">Exam coming up? <Link href="/result-admit-card" className="font-semibold text-indigo-600">Admit card &amp; result official links</Link> · <Link href="/biodata" className="font-semibold text-indigo-600">Biodata maker</Link></p>
      </main>
    </div>
  );
}
