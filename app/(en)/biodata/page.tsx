import type { Metadata } from "next";
import Link from "next/link";
import BiodataMaker from "@/components/BiodataMaker";

export const metadata: Metadata = {
  title: "Biodata Maker — Marriage Biodata in Bangla & English Free | QuickCV",
  description: "Make a marriage biodata (বায়োডাটা) free in Bangla or English. Classic Bangla and modern styles, photo, instant PDF print. No signup, nothing uploaded.",
  alternates: { canonical: "https://quickcv.cv/biodata" },
  keywords: ["biodata maker", "marriage biodata", "বায়োডাটা", "biodata format bangla", "biye biodata"],
};

const faq = [
  { q: "বায়োডাটা মেকার কি ফ্রি? / Is the biodata maker free?", a: "হ্যাঁ — সম্পূর্ণ ফ্রি, সাইনআপ নেই, watermark নেই। Yes — free with no signup and no watermark. Fill the form and print or save as PDF." },
  { q: "বাংলায় বায়োডাটা করা যাবে? / Can I make biodata in Bangla?", a: "হ্যাঁ। বাংলা ও English বদলানো যায়, ক্লাসিক বাংলা বা মডার্ন style বেছে নিন। Yes — switch between বাংলা and English, Classic Bangla or Modern style." },
  { q: "আমার তথ্য কি আপলোড হয়? / Is my information uploaded?", a: "না। ছবিসহ সব তথ্য আপনার ব্রাউজারেই থাকে। No — everything, including your photo, stays in your browser." },
];

export default function BiodataPage() {
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebApplication", name: "QuickCV Biodata Maker", url: "https://quickcv.cv/biodata", applicationCategory: "UtilitiesApplication", operatingSystem: "Any (browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ]};
  return (
    <div className="qc-page"><main className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="qc-eyebrow">Biodata maker · বায়োডাটা</p>
      <h1 className="qc-heading mt-1.5 text-[26px] leading-tight sm:text-4xl">Marriage biodata maker — Bangla &amp; English</h1>
      <p className="mb-6 mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">বিয়ের বায়োডাটা তৈরি করুন ফ্রিতে — বাংলা বা ইংরেজিতে, ছবিসহ, সাথে সাথে PDF. Need a job CV instead? <Link href="/govt-job-cv" className="font-semibold text-indigo-600">Make a govt job CV</Link>.</p>
      <BiodataMaker />
      <section className="mt-10 max-w-3xl">
        <h2 className="text-xl font-bold text-slate-900">সাধারণ প্রশ্ন / Frequently asked questions</h2>
        {faq.map((f) => <div key={f.q} className="mt-4"><h3 className="font-semibold text-slate-800">{f.q}</h3><p className="mt-1 text-sm text-slate-600">{f.a}</p></div>)}
      </section>
    </main></div>
  );
}
