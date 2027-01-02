import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import EmailTemplatesMaker from "@/components/EmailTemplatesMaker";
import { EMAIL_STRINGS } from "@/lib/email-templates";

const BASE = "https://quickcv.cv";
const URL = `${BASE}/email-templates`;
const DESCRIPTION = EMAIL_STRINGS.en.metaDesc;

export const metadata: Metadata = {
  title: "Job Application Email Templates — Free Application, Follow-Up & Thank-You | QuickCV",
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: hreflangLanguages("/email-templates") },
  keywords: ["application email template", "job application email", "follow up email job", "thank you email after interview", "email to employer"],
  openGraph: { title: "Job Application Email Templates — Free, Copy & Send", description: DESCRIPTION, url: URL, type: "website" },
};

const faq = [
  { q: "Is this free?", a: "Yes — templates in five languages with subject lines, free to copy with no signup." },
  { q: "When should I send a follow-up email?", a: "One polite follow-up after 7–10 days without a reply is professional. Attach nothing new unless asked; a short check-in with your name and the role is enough." },
  { q: "Should I email my CV or use a portal?", a: "Follow the vacancy instructions. If email is requested, attach the CV as a clearly named PDF (YourName-Role-CV.pdf) and keep the subject exactly as requested." },
  { q: "Can I send it in Bangla?", a: "Yes — switch the site language to Bangla (or Portuguese, Spanish, French) and the templates follow. Match the language of the circular or company." },
];

export default function EmailTemplatesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Job Application Email Templates", url: URL, applicationCategory: "BusinessApplication", operatingSystem: "Any (browser)", description: DESCRIPTION, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="qc-page">
      <main className="mx-auto max-w-6xl px-4 py-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <EmailTemplatesMaker />
      </main>
    </div>
  );
}
