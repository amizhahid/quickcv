import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import CoverLetterMaker from "@/components/CoverLetterMaker";

const BASE = "https://quickcv.cv";
const URL = `${BASE}/cover-letter`;
const DESCRIPTION = "Free cover letter maker with ready templates for general, bank/government and fresher applications. Download a clean A4 PDF or Word file.";

export const metadata: Metadata = {
  title: "Cover Letter Maker — Free Cover Letter PDF & Word (English / Bangla) | QuickCV",
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: hreflangLanguages("/cover-letter") },
  keywords: ["cover letter maker", "cover letter format", "application letter", "bangla cover letter", "cover letter pdf", "cover letter word"],
  openGraph: {
    title: "Cover Letter Maker — Free Cover Letter PDF & Word",
    description:
      "Write a clear cover letter with ready general, bank/government and fresher templates. Live A4 preview, bilingual English/Bangla, PDF and Word downloads.",
    url: URL,
    type: "website",
  },
};

const faq = [
  { q: "Is the cover letter free?", a: "Yes — free to write, preview and download as PDF or Word, with no signup and no watermark." },
  { q: "Does it support Bangla?", a: "Yes. Choose বাংলা as the letter language for Bangla templates and headings; the PDF embeds Bengali fonts." },
  { q: "Will it match my CV?", a: "Your name and contact details are prefilled from your saved CV draft in the same browser. You can edit them here without changing your CV." },
  { q: "Can I edit the template text?", a: "Yes — every field, including the body, is editable. Templates are a starting point filled with your details." },
  { q: "What formats can I download?", a: "A clean selectable A4 PDF (with embedded Bengali fonts for Bangla) and an editable Word .docx file." },
];

export default function CoverLetterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Cover Letter Maker",
        url: URL,
        applicationCategory: "BusinessApplication",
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
        <CoverLetterMaker />
      </main>
    </div>
  );
}
