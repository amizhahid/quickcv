import { AlertTriangle, CheckCircle2, Lightbulb } from "lucide-react";
import type { AtsAnalysis } from "@/lib/ats";

function scoreColor(score: number): string {
  if (score >= 80) return "text-emerald-600";
  if (score >= 60) return "text-amber-600";
  return "text-rose-600";
}

function barColor(score: number): string {
  if (score >= 80) return "bg-emerald-500";
  if (score >= 60) return "bg-amber-500";
  return "bg-rose-500";
}

export default function AtsResults({ analysis }: { analysis: AtsAnalysis }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <p className={`text-4xl font-bold ${scoreColor(analysis.score)}`}>{analysis.score}%</p>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-800">Job match estimate</p>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-200">
            <div className={`h-full rounded-full transition-all ${barColor(analysis.score)}`} style={{ width: `${analysis.score}%` }} />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Keyword match {analysis.keywordScore}% · {analysis.matched.length} matched
            {analysis.missing.length > 0 ? ` · ${analysis.missing.length} missing` : ""}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {analysis.sections.map((s) => (
          <div key={s.label} className="flex items-center gap-3 text-sm">
            <span className="w-28 shrink-0 font-medium text-slate-700">{s.label}</span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
              <span className={`block h-full rounded-full ${barColor(s.score)}`} style={{ width: `${s.score}%` }} />
            </span>
            <span className={`w-9 shrink-0 text-right font-semibold ${scoreColor(s.score)}`}>{s.score}%</span>
          </div>
        ))}
      </div>

      {analysis.missing.length > 0 && (
        <div>
          <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
            <AlertTriangle size={15} className="text-amber-500" /> Missing keywords
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {analysis.missing.slice(0, 14).map((k) => (
              <span key={k} className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 ring-1 ring-amber-200">
                {k}
              </span>
            ))}
          </div>
        </div>
      )}

      {analysis.matched.length > 0 && (
        <div>
          <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
            <CheckCircle2 size={15} className="text-emerald-500" /> Matched
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {analysis.matched.slice(0, 14).map((k) => (
              <span key={k} className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200">
                {k}
              </span>
            ))}
          </div>
        </div>
      )}

      <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-500">This is a keyword and CV-content estimate, not a test against an employer’s ATS software or a guarantee of selection.</p>
      <div>
        <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
          <Lightbulb size={15} className="text-indigo-500" /> What to fix first
        </p>
        <ul className="mt-2 space-y-1.5">
          {analysis.tips.map((tip) => (
            <li key={tip} className="text-sm leading-relaxed text-slate-600">• {tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
