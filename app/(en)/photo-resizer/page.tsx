import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import PhotoResizer from "@/components/PhotoResizer";

const BASE = "https://quickcv.cv";
const URL = `${BASE}/photo-resizer`;
const DESCRIPTION = "Free Photo Resizer: crop and resize photo or signature to 300x300 (100 KB), 300x80 (60 KB) or passport size. Browser-only, no upload.";

export const metadata: Metadata = {
  title: "Teletalk Photo Resize 300x300 & Signature 300x80 — ছবি রিসাইজ | QuickCV",
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: hreflangLanguages("/photo-resizer") },
  keywords: ["teletalk photo resize", "teletalk photo size 300x300", "bcs photo size", "signature size 300x80", "ছবি রিসাইজ", "photo 100kb resize", "passport size photo maker", "signature resize bangladesh"],
  openGraph: {
    title: "Photo Resizer — Resize Photo & Signature to Exact Pixels and KB",
    description:
      "Crop, resize and compress photos and signatures in your browser. Presets for 300x300 photo, 300x80 signature and 413x531 passport. Free, no upload, no watermark.",
    url: URL,
    type: "website",
  },
};

const faq = [
  { q: "Is my photo uploaded to a server?", a: "No. The Photo Resizer runs entirely in your browser using the canvas API. Your image never leaves your device." },
  { q: "What does the Photo preset produce?", a: "An exact 300x300 px JPG under 100 KB, suitable for most online application forms." },
  { q: "What about the signature preset?", a: "A 300x80 px JPG under 60 KB, the common signature size for government and bank job portals." },
  { q: "Can I resize to a custom size?", a: "Yes. Choose Custom, enter width and height in pixels and an optional maximum KB; JPG quality is lowered automatically to fit." },
  { q: "Is it free?", a: "Yes, free with no signup and no watermark." },
  { q: "What photo size does Teletalk / BCS require?", a: "Most Teletalk govt job applications ask for a 300x300 px photo under 100 KB and a 300x80 px signature under 60 KB. Always confirm in your circular, as sizes can vary by post." },
  { q: "ছবি 100KB কিভাবে করবো?", a: "300x300 প্রিসেট বেছে ছবি আপলোড করুন — টুল নিজে থেকে JPG কোয়ালিটি কমিয়ে 100KB-এর নিচে নামিয়ে দেবে, ব্রাউজারেই, আপলোড ছাড়া।" },
];

export default function PhotoResizerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Photo Resizer",
        url: URL,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Any (browser)",
        description: DESCRIPTION,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return (
    <div className="qc-page">
      <main className="mx-auto max-w-6xl px-4 py-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <PhotoResizer />
        <section className="mx-auto mt-10 max-w-3xl">
          <h2 className="text-xl font-bold">Teletalk / BCS photo &amp; signature size — ছবি ও স্বাক্ষরের মাপ</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">Most Bangladesh govt job (Teletalk), BCS and bank applications require an exact pixel size and a maximum KB. Pick the matching preset above; always confirm the size in your own circular.</p>
          <table className="mt-4 w-full text-left text-sm">
            <thead><tr className="border-b"><th className="py-2">Use</th><th>Size</th><th>Max KB</th></tr></thead>
            <tbody>
              <tr className="border-b"><td className="py-2">Teletalk / BCS / govt photo</td><td>300×300 px</td><td>100 KB</td></tr>
              <tr className="border-b"><td className="py-2">Signature (govt / BCS)</td><td>300×80 px</td><td>60 KB</td></tr>
              <tr className="border-b"><td className="py-2">Bank photo (check circular)</td><td>200×200 px</td><td>50 KB</td></tr>
              <tr><td className="py-2">Passport photo</td><td>413×531 px</td><td>—</td></tr>
            </tbody>
          </table>
          <h2 className="mt-8 text-xl font-bold">Frequently asked questions</h2>
          {faq.map((f) => <div key={f.q} className="mt-4"><h3 className="font-semibold">{f.q}</h3><p className="mt-1 text-sm text-slate-600">{f.a}</p></div>)}
        </section>
      </main>
    </div>
  );
}
