import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Image as ImageIcon } from "lucide-react";

const BASE = "https://quickcv.cv";
const URL = `${BASE}/teletalk-photo-signature`;
export const metadata: Metadata = {
  title: "Teletalk Photo & Signature Size — Resize Guide (Bangladesh) | QuickCV",
  description: "Common Teletalk photo and signature size for Bangladesh govt job applications (300x300 photo, 300x80 signature, JPG, file size limits). Resize free and verify against your circular.",
  alternates: { canonical: URL },
};

const photoRules = [
  "Common size: 300 × 300 pixels (square).",
  "Common file type: JPG/JPEG.",
  "Common max file size: 100 KB (some circulars say 60–100 KB).",
  "Recent colour photo, plain/light background, face clearly visible.",
  "No cap/sunglasses (religious head covering usually fine if face is clear) — follow the circular.",
];
const sigRules = [
  "Common size: 300 × 80 pixels (wide).",
  "Common file type: JPG/JPEG.",
  "Common max file size: 60 KB.",
  "Sign on white paper with dark ink, crop tightly, keep it horizontal.",
];

export default function TeletalkPhotoSignaturePage() {
  const jsonLd = {"@context":"https://schema.org","@graph":[
    {"@type":"HowTo","name":"How to resize photo and signature for Teletalk","description":"Resize photo and signature to common Teletalk sizes before applying.","step":[
      {"@type":"HowToStep","name":"Check your circular","text":"Read the photo and signature size written in your specific Teletalk circular. Use those numbers if they differ."},
      {"@type":"HowToStep","name":"Resize the photo","text":"Open the Photo Resizer, upload your photo, set 300x300 px and JPG, then download under 100 KB."},
      {"@type":"HowToStep","name":"Resize the signature","text":"Resize the signature to 300x80 px as JPG, under 60 KB."},
      {"@type":"HowToStep","name":"Upload on Teletalk","text":"Upload the resized files on the Teletalk application form and confirm the preview looks clear."},
    ]},
    {"@type":"FAQPage","mainEntity":[
      {q:"What is the Teletalk photo size?",a:"Commonly 300 x 300 pixels, JPG, maximum 100 KB. Always confirm the exact size in your circular."},
      {q:"What is the Teletalk signature size?",a:"Commonly 300 x 80 pixels, JPG, maximum 60 KB. Confirm in your circular."},
      {q:"My photo is over 100 KB — what do I do?",a:"Resize to 300x300 px and export as JPG at lower quality. QuickCV Photo Resizer can do this in the browser."},
    ].map(x=>({"@type":"Question",name:x.q,"acceptedAnswer":{"@type":"Answer","text":x.a}}))}
  ]};
  return (
    <div className="qc-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>
      <main className="mx-auto max-w-4xl px-4 py-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Bangladesh govt job application</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">Teletalk photo &amp; signature size (resize guide)</h1>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">Teletalk job forms reject photos/signatures that don&apos;t match the required pixels and file size. Below are the <strong>common</strong> sizes — always confirm the exact numbers in your own circular before applying.</p>
        <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
          <div className="flex gap-2"><AlertCircle size={18} className="mt-0.5 shrink-0"/><p><strong>Check your circular.</strong> Sizes can vary by ministry/post. If your circular gives a different size or KB limit, follow the circular.</p></div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-lg font-bold"><ImageIcon size={18} className="text-indigo-600"/> Photo (common Teletalk spec)</h2>
            <ul className="mt-3 space-y-2">{photoRules.map((r)=>(<li key={r} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-600"/><span>{r}</span></li>))}</ul>
          </section>
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-lg font-bold"><ImageIcon size={18} className="text-indigo-600"/> Signature (common Teletalk spec)</h2>
            <ul className="mt-3 space-y-2">{sigRules.map((r)=>(<li key={r} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-600"/><span>{r}</span></li>))}</ul>
          </section>
        </div>

        <div className="mt-8 rounded-2xl bg-indigo-50 p-5 dark:bg-indigo-950/30">
          <h2 className="text-base font-bold">Resize now (free, in your browser)</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">No upload to a server — your photo stays on your device.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/photo-resizer" className="inline-flex min-h-11 items-center rounded-xl bg-[#3157d5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2446b7]">Open Photo Resizer</Link>
            <Link href="/circulars" className="inline-flex min-h-11 items-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">See govt job circulars</Link>
          </div>
        </div>
        <p className="mt-8 text-xs text-slate-500 dark:text-slate-400">Guide for common Teletalk requirements. Verify against your specific circular. Last updated: 2027-01-02.</p>
      </main>
    </div>
  );
}
