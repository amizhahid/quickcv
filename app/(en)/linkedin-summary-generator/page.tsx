import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import LinkedinMaker from "@/components/LinkedinMaker";
import { LINKEDIN_STRINGS } from "@/lib/linkedin";

const BASE = "https://quickcv.cv";
const URL = `${BASE}/linkedin-summary-generator`;
const DESCRIPTION = LINKEDIN_STRINGS.en.metaDesc;

export const metadata: Metadata = {
  title: "LinkedIn Summary Generator — Free About & Headline Maker | QuickCV",
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: hreflangLanguages("/linkedin-summary-generator") },
  keywords: ["linkedin summary generator", "linkedin headline generator", "linkedin about section", "linkedin bio maker"],
  openGraph: { title: "LinkedIn Summary Generator — Free About & Headline", description: DESCRIPTION, url: URL, type: "website" },
};

const faq = [
  { q: "Is the LinkedIn generator free?", a: "Yes — headline and About generation is free with no signup. The optional AI polish uses the same fair AI writer as the CV builder." },
  { q: "Will the AI invent experience?", a: "No. The AI rewrite is instructed to use only the facts you provide and to use placeholders like [X]% instead of inventing numbers. Review everything before pasting it into LinkedIn." },
  { q: "What makes a good LinkedIn headline?", a: "Role plus strongest skill or value, e.g. 'Sales Executive | B2B Prospecting | Dhaka'. Keywords help recruiters find you; a slogan alone does not." },
  { q: "Can I use it in Bangla or other languages?", a: "Yes — the generator works in English, Bangla, Portuguese, Spanish and French. Switch the site language and the draft follows." },
];

export default function LinkedinSummaryGeneratorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "LinkedIn Summary Generator", url: URL, applicationCategory: "BusinessApplication", operatingSystem: "Any (browser)", description: DESCRIPTION, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="qc-page">
      <main className="mx-auto max-w-6xl px-4 py-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LinkedinMaker />
      </main>
    </div>
  );
}
