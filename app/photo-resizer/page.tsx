import type { Metadata } from "next";
import PhotoResizer from "@/components/PhotoResizer";

const BASE = "https://quickcv.cv";
const URL = `${BASE}/photo-resizer`;
const DESCRIPTION =
  "Free browser-only Photo Resizer. Crop and resize a photo or signature to 300x300 (100 KB), 300x80 (60 KB), 413x531 passport size or custom pixels under a KB limit. Download JPG or PNG — no upload.";

export const metadata: Metadata = {
  title: "Photo Resizer — Resize Photo & Signature to Exact Pixels and KB Free | QuickCV",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  keywords: ["photo resizer", "resize photo", "signature resizer", "passport photo 413x531", "photo 300x300 100kb", "signature 300x80 60kb", "compress jpg to kb"],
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
      </main>
    </div>
  );
}
