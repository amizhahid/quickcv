import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import HomeClient from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Free CV Maker Online — No Signup, PDF Download | QuickCV.cv",
  description: "Create a professional CV for free with no signup. Choose a template, edit your resume, and download a clean PDF with no watermark in minutes.",
  alternates: { canonical: "https://quickcv.cv/", languages: hreflangLanguages("/") },
  openGraph: { title: "Free CV Maker Online — No Signup, PDF Download | QuickCV.cv", description: "Create a professional CV for free with no signup. Choose a template, edit your resume, and download a clean PDF with no watermark in minutes.", url: "https://quickcv.cv/", images: ["/opengraph-image"], type: "website" },
  twitter: { card: "summary_large_image", title: "Free CV Maker Online — No Signup, PDF Download | QuickCV.cv", description: "Create a professional CV for free with no signup. Choose a template, edit your resume, and download a clean PDF with no watermark in minutes.", images: ["/og-image.png"] },
};

const faqs = [
  ["Is QuickCV.cv really free?", "Yes — creating, downloading PDFs and sharing links are free. We may add optional Pro templates later, but the core builder will stay free."],
  ["Do I need to create an account?", "No. Open the builder and start typing. Your draft auto-saves in your browser. Accounts for cloud saving are planned for a later phase."],
  ["How does the share link work?", "Click Share in the builder and we copy a link to your clipboard. Anyone with the link sees your CV and can download it as a PDF."],
  ["Will my CV work with application systems (ATS)?", "Our templates use standard headings and real, selectable text, so applicant tracking systems can read them. Compact is the densest ATS-safe choice; Professional and Minimal are also excellent."],
];
const structuredData = { "@context": "https://schema.org", "@graph": [
  { "@type": "WebApplication", name: "QuickCV.cv", url: "https://quickcv.cv/", applicationCategory: "BusinessApplication", operatingSystem: "Web", offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, description: "Free online CV maker with editable templates, PDF download and no signup." },
  { "@type": "FAQPage", mainEntity: faqs.map(([name, answer]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text: answer } })) },
] };

export default function HomePage() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><HomeClient /></>;
}
