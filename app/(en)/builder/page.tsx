import type { Metadata } from "next";
import Builder from "@/components/Builder";
import { hreflangLanguages } from "@/lib/locale-routes";

const URL = "https://quickcv.cv/builder";
const TITLE = "Free CV Builder Online — Live Preview, PDF Download | QuickCV.cv";
const DESC = "Build your CV online for free: live preview, 16 professional templates including Bangladesh govt format, instant PDF and Word download. No signup needed.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  robots: { index: true, follow: true },
  alternates: { canonical: URL, languages: hreflangLanguages("/builder") },
  openGraph: { title: TITLE, description: DESC, url: URL, images: ["/opengraph-image"], type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og-image.png"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "QuickCV.cv CV Builder",
  url: URL,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: DESC,
};

export default function BuilderPage() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><Builder /></>;
}
