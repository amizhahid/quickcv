import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import LetterMaker from "@/components/LetterMaker";
import { LETTER_STRINGS } from "@/lib/letters";

const BASE = "https://quickcv.cv";
const URL = `${BASE}/resignation-letter`;
const DESCRIPTION = LETTER_STRINGS.en.resignation.metaDesc;

export const metadata: Metadata = {
  title: "Resignation Letter Maker — Free Resignation Letter PDF & Word | QuickCV",
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: hreflangLanguages("/resignation-letter") },
  keywords: ["resignation letter", "resignation letter format", "resignation letter sample", "notice letter", "resignation letter pdf"],
  openGraph: { title: "Resignation Letter Maker — Free PDF & Word", description: DESCRIPTION, url: URL, type: "website" },
};

const faq = [
  { q: "Is the resignation letter free?", a: "Yes — free to write, preview and download as PDF or Word, with no signup and no watermark." },
  { q: "How much notice should I give?", a: "Follow your employment contract. Two weeks is common in many countries; some roles and countries require a longer notice period. State your last working day clearly in the letter." },
  { q: "What should a resignation letter include?", a: "Your role, company, last working day, a thank-you for the opportunities given, and an offer to hand over your responsibilities smoothly." },
  { q: "Can I keep it short?", a: "Yes. Use the short template for a brief, polite resignation while keeping the date and gratitude." },
  { q: "Which languages are supported?", a: "The maker works in English, Bangla, Portuguese, Spanish and French. Bangla letters embed Bengali fonts in the PDF." },
];

export default function ResignationLetterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Resignation Letter Maker", url: URL, applicationCategory: "BusinessApplication", operatingSystem: "Any (browser)", description: DESCRIPTION, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="qc-page">
      <main className="mx-auto max-w-6xl px-4 py-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LetterMaker kind="resignation" />
      </main>
    </div>
  );
}
