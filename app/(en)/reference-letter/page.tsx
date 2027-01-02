import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import LetterMaker from "@/components/LetterMaker";
import { LETTER_STRINGS } from "@/lib/letters";

const BASE = "https://quickcv.cv";
const URL = `${BASE}/reference-letter`;
const DESCRIPTION = LETTER_STRINGS.en.reference.metaDesc;

export const metadata: Metadata = {
  title: "Reference Letter Maker — Free Recommendation Letter PDF | QuickCV",
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: hreflangLanguages("/reference-letter") },
  keywords: ["reference letter", "recommendation letter", "letter of recommendation format", "reference request letter", "character reference letter"],
  openGraph: { title: "Reference Letter Maker — Free Recommendation Letter", description: DESCRIPTION, url: URL, type: "website" },
};

const faq = [
  { q: "Is the reference letter maker free?", a: "Yes — free to write, preview and download as PDF or Word, with no signup and no watermark." },
  { q: "Recommendation or request — which template?", a: "Use the recommendation template when you are writing a letter in support of someone else. Use the request template when you are politely asking a former manager or teacher to be your referee." },
  { q: "What makes a strong reference letter?", a: "Specifics: the candidate's real work quality, reliability and results, how long you worked together, and your contact details for verification." },
  { q: "How long should it be?", a: "One page is enough. Keep it focused on the role and the candidate's strengths." },
  { q: "Which languages are supported?", a: "English, Bangla, Portuguese, Spanish and French. Bangla letters embed Bengali fonts in the PDF." },
];

export default function ReferenceLetterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Reference Letter Maker", url: URL, applicationCategory: "BusinessApplication", operatingSystem: "Any (browser)", description: DESCRIPTION, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="qc-page">
      <main className="mx-auto max-w-6xl px-4 py-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LetterMaker kind="reference" />
      </main>
    </div>
  );
}
