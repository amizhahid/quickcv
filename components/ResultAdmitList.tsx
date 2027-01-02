"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

export interface ResultSection { title: string; items: { label: string; href: string; note: string }[] }

type Kind = "all" | "admit" | "result" | "notice";
const FILTERS: { id: Kind; label: string }[] = [
  { id: "all", label: "সব / All" },
  { id: "admit", label: "Admit card" },
  { id: "result", label: "Result" },
  { id: "notice", label: "Notices" },
];

function kindOf(item: { label: string; note: string }): Kind[] {
  const text = `${item.label} ${item.note}`.toLowerCase();
  const kinds: Kind[] = [];
  if (text.includes("admit")) kinds.push("admit");
  if (text.includes("result")) kinds.push("result");
  if (text.includes("notice")) kinds.push("notice");
  return kinds.length ? kinds : ["notice"];
}

export default function ResultAdmitList({ sections }: { sections: ResultSection[] }) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<Kind>("all");
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sections
      .map((s) => ({
        ...s,
        items: s.items.filter((i) =>
          (kind === "all" || kindOf(i).includes(kind)) &&
          (!q || `${s.title} ${i.label} ${i.note}`.toLowerCase().includes(q))),
      }))
      .filter((s) => s.items.length > 0);
  }, [sections, query, kind]);

  return (
    <div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <Search size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} type="search"
            aria-label="Search official links" placeholder="খুঁজুন / Search — BCS, bank, primary…"
            className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-base text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 sm:text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100" />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" onClick={() => setKind(f.id)} aria-pressed={kind === f.id}
              className={`inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-semibold transition ${kind === f.id ? "bg-emerald-700 text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"}`}>
              {f.label}
            </button>
          ))}
        </div>
      </div>
      {visible.length === 0 && (
        <p className="qc-card mt-6 px-5 py-7 text-center font-semibold">
          কিছু পাওয়া যায়নি / Nothing found — অন্য শব্দে খুঁজুন, বা উপরের অফিসিয়াল পোর্টাল থেকে দেখুন।
        </p>
      )}
      {visible.map((s) => (
        <section key={s.title} className="mt-8">
          <h2 className="text-lg font-bold text-slate-900">{s.title}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {s.items.map((i) => (
              <a key={i.href + i.label} href={i.href} target="_blank" rel="noopener noreferrer" className="qc-card flex min-h-[76px] flex-col justify-center px-5 py-4 hover:border-emerald-600">
                <span className="text-base font-bold text-emerald-800">{i.label} <span aria-hidden="true">↗</span><span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-emerald-800">Official · Free</span></span>
                <span className="mt-1 block text-sm text-slate-600">{i.note}</span>
                <span className="mt-2 flex flex-wrap gap-1.5">
                  {kindOf(i).map((k) => (
                    <span key={k} className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                      {k === "admit" ? "Admit card" : k === "result" ? "Result" : "Notices"}
                    </span>
                  ))}
                </span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
