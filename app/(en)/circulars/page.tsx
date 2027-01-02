import type { Metadata } from "next";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { CalendarClock, ExternalLink, Newspaper } from "lucide-react";
import { getServerSupabase } from "@/lib/supabase";
import type { Circular } from "@/lib/admin";
import JobAlertForm from "@/components/JobAlertForm";

export const metadata: Metadata = {
  title: "Bangladesh Job Circulars — BCS, Bank & Govt Jobs | QuickCV.cv",
  description:
    "Latest Bangladesh job circulars: BCS, bank, government and primary teacher jobs with deadlines and apply links. Make your CV free with QuickCV.",
  alternates: { canonical: "https://quickcv.cv/circulars" },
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
  const count = (k: string) => k === "all" ? circulars.length : circulars.filter((c) => c.category === k).length;

  return (
    <div className="qc-page">
      <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-6">
        <p className="qc-eyebrow">Job circulars</p>
        <h1 className="qc-heading mt-1.5 text-[26px] leading-tight sm:text-4xl">
          Bangladesh job circulars
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
          BCS, bank, government and teacher job circulars with deadlines. Always verify details on
          the official source before applying, then make your CV free — no signup.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">{([["bcs","BCS CV","/bcs-cv"],["bank","Bank CV","/bank-job-cv"],["govt","Govt CV","/govt-job-cv"],["teacher","Teacher CV","/primary-teacher-cv"]] as const).filter(([k]) => count(k) > 0).map(([,l,h])=><Link key={h} href={h} className="inline-flex min-h-[48px] items-center rounded-full bg-indigo-50 px-4 text-sm font-semibold text-indigo-700">{l}</Link>)}<Link href="/photo-resizer" className="inline-flex min-h-[48px] items-center rounded-full bg-indigo-50 px-4 text-sm font-semibold text-indigo-700">Photo &amp; signature</Link></div>
        <div className="qc-circ-filter mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter circulars">
          {([["all","সব / All"],["bcs","BCS"],["bank","Bank"],["govt","Govt"],["teacher","Teacher"]] as const).map(([k,l]) => (
            <label key={k} className={`qc-circ-chip-btn ${k !== "all" && count(k) === 0 ? "cursor-not-allowed opacity-45" : ""}`} aria-disabled={k !== "all" && count(k) === 0 || undefined} title={k !== "all" && count(k) === 0 ? "No circulars in this category yet" : undefined}>
              <input type="radio" name="circ-cat" value={k} defaultChecked={k === "all"} disabled={k !== "all" && count(k) === 0} className="sr-only" />
              {l} <span className="opacity-75">({count(k)})</span>
            </label>
          ))}
        </div>
        {(["bcs","bank","govt","teacher"] as const).filter((k) => count(k) === 0 && circulars.length > 0).map((k) => (
          <p key={k} data-cat-empty={k} className="qc-card mt-6 px-5 py-7 text-center font-semibold">এই ক্যাটাগরিতে এখন সার্কুলার নেই / No circulars in this category yet</p>
        ))}
        {circulars.length === 0 ? (
          <div className="qc-card mt-6 px-5 py-7 text-center sm:px-8">
            <Newspaper className="mx-auto text-indigo-500" size={28} />
            <h2 className="mt-3 text-lg font-bold text-slate-900">No circulars listed yet</h2>
            <p className="mx-auto mt-1 max-w-sm text-sm text-slate-600">
              New circulars will appear here. Meanwhile, prepare your CV in the right format.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <Link href="/govt-job-cv" className="inline-flex min-h-[48px] items-center rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500">
                Govt Job CV
              </Link>
              <Link href="/bcs-cv" className="inline-flex min-h-[48px] items-center rounded-xl border border-slate-200 px-5 py-2.5 font-semibold text-slate-700">
                BCS CV
              </Link>
              <Link href="/bank-job-cv" className="inline-flex min-h-[48px] items-center rounded-xl border border-slate-200 px-5 py-2.5 font-semibold text-slate-700">
                Bank Job CV
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {circulars.map((c) => {
              const expired = Boolean(c.deadline && c.deadline < today); const daysLeft = c.deadline ? Math.ceil((Date.parse(c.deadline)-Date.parse(today))/86400000) : null;
              return (
                <article key={c.id} data-cat={c.category} className={`qc-card flex flex-col px-4 py-4 sm:px-5 ${expired?"opacity-60":""}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-indigo-700">
                      {CATEGORY_LABEL[c.category]}
                    </span>
                    {c.deadline && (
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${expired ? "bg-rose-50 text-rose-700" : daysLeft!==null && daysLeft<=7 ? "bg-amber-100 text-amber-900" : "bg-emerald-50 text-emerald-800"}`}>
                        <CalendarClock size={13} /> {expired ? "বন্ধ / Closed" : daysLeft===0 ? "আজই শেষ দিন! / Last day today!" : `${daysLeft} দিন বাকি / ${daysLeft} days left`} · {c.deadline}
                      </span>
                    )}
                    {c.vacancy && <span className="text-xs font-semibold text-slate-500">{/^\d+$/.test(c.vacancy.trim()) ? `${c.vacancy} posts` : c.vacancy}</span>}
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-slate-900">{c.title}</h2>
                  {c.organization && <p className="text-sm text-slate-500">{c.organization}</p>}
                  {c.description && (
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{c.description}</p>
                  )}
                  <div className="mt-auto flex flex-wrap gap-2 pt-3">
                    {c.apply_url && (
                      <a href={c.apply_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">
                        Apply <ExternalLink size={14} />
                      </a>
                    )}
                    {c.source_url && (
                      <a href={c.source_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center gap-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">
                        Official circular <ExternalLink size={14} />
                      </a>
                    )}
                    {!c.apply_url && !c.source_url && <span className="inline-flex min-h-[48px] items-center rounded-lg bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-500">Apply link: official circular দেখুন</span>}
                    <Link href={CATEGORY_CV[c.category]} className="inline-flex min-h-[48px] items-center rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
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
