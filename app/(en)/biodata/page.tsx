import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import Link from "next/link";
import BiodataMaker from "@/components/BiodataMaker";

export const metadata: Metadata = {
  title: "Biodata Maker — বিয়ের বায়োডাটা ফরমেট বাংলা ও English | QuickCV",
  description: "Make a marriage biodata (বায়োডাটা) free in Bangla or English. Classic Bangla and modern styles, photo, instant PDF print. No signup, nothing uploaded.",
  alternates: { canonical: "https://quickcv.cv/biodata", languages: hreflangLanguages("/biodata") },
  keywords: ["biodata maker", "marriage biodata maker", "বিয়ের বায়োডাটা", "biodata format bangla", "বায়োডাটা ফরমেট", "biodata for marriage bangladesh"],
};

const faq = [
  { q: "Is the biodata maker free?", a: "Yes — free with no signup and no watermark. Fill the form and print or save as PDF." },
  { q: "Can I make biodata in Bangla?", a: "Yes. Switch between বাংলা and English, and choose the Classic Bangla or Modern style." },
  { q: "Is my information uploaded?", a: "No. Everything, including your photo, stays in your browser." },
];

export default function BiodataPage({ locale = "en" }: { locale?: string }) {
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebApplication", name: "QuickCV Biodata Maker", url: "https://quickcv.cv/biodata", applicationCategory: "UtilitiesApplication", operatingSystem: "Any (browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ]};
  return (
    <div className="qc-page"><main className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="qc-eyebrow">Biodata maker{(locale === "en" || locale === "bn") && <span lang="bn"> · বায়োডাটা</span>}</p>
      <h1 className="qc-heading mt-1.5 text-[26px] leading-tight sm:text-4xl">Marriage biodata maker — Bangla &amp; English</h1>
      <p className="mb-6 mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">{(locale === "en" || locale === "bn") ? <span lang="bn">বিয়ের বায়োডাটা তৈরি করুন ফ্রিতে — বাংলা বা ইংরেজিতে, ছবিসহ, সাথে সাথে PDF. </span> : "Make a marriage biodata free — in Bangla or English, with photo, instant PDF. "}Need a job CV instead? <Link href="/govt-job-cv" className="font-semibold text-indigo-600">Make a govt job CV</Link>.</p>
      <BiodataMaker />
      <section className="mt-10 max-w-3xl">
        <h2 className="text-xl font-bold text-slate-900">Frequently asked questions</h2>
        {faq.map((f) => <div key={f.q} className="mt-4"><h3 className="font-semibold text-slate-800">{f.q}</h3><p className="mt-1 text-sm text-slate-600">{f.a}</p></div>)}
      </section>
    </main></div>
  );
}
