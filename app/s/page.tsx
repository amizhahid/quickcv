"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Download, FileText, PenLine } from "lucide-react";
import CVPreview from "@/components/CVPreview";
import { decodeCV } from "@/lib/cv";

function ShareViewer() {
  const searchParams = useSearchParams();
  const encoded = searchParams.get("d");
  const data = encoded ? decodeCV(encoded) : null;

  return (
    <div className="min-h-screen bg-slate-100 py-8">
      <div className="print:hidden mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white"><FileText size={18} /></span>
          QuickCV<span className="text-indigo-600">.cv</span>
        </Link>
        <div className="flex gap-2">
          {data && (
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <Download size={16} /> Download PDF
            </button>
          )}
          <Link
            href="/builder"
            className="flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            <PenLine size={16} /> Create your own CV
          </Link>
        </div>
      </div>

      <div className="px-4">
        {!data ? (
          <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center shadow">
            <h1 className="text-xl font-bold">This link doesn&apos;t look valid</h1>
            <p className="mt-2 text-sm text-slate-600">
              The CV data in this share link may be incomplete or corrupted. Ask the sender to copy a fresh link from QuickCV.cv.
            </p>
            <Link href="/builder" className="mt-5 inline-block rounded-full bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500">
              Create your CV instead
            </Link>
          </div>
        ) : (
          <div className="relative mx-auto h-[472px] w-full max-w-[210mm] overflow-hidden sm:h-[764px] lg:h-[1033px] xl:h-[1123px]">
            <div className="absolute left-1/2 top-0 w-[210mm] origin-top -translate-x-1/2 scale-[0.42] sm:scale-[0.68] lg:scale-[0.92] xl:scale-100">
              <CVPreview data={data} />
            </div>
          </div>
        )}
      </div>

      {data && (
        <p className="print:hidden mx-auto mt-6 max-w-md px-4 text-center text-xs text-slate-400">
          Shared via QuickCV.cv — create your own professional CV free, no signup needed.
        </p>
      )}
    </div>
  );
}

export default function SharePage() {
  return (
    <Suspense fallback={<p className="py-16 text-center text-slate-500">Loading CV…</p>}>
      <ShareViewer />
    </Suspense>
  );
}
