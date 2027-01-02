import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import JobPackPage from "@/components/JobPackPage";
import { jobPackMetadata } from "@/lib/job-packs";

const meta = jobPackMetadata("digital-marketer-cv")!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.canonical, languages: hreflangLanguages(meta.canonical.replace("https://quickcv.cv", "") || "/") },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: meta.canonical,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
    images: ["/opengraph-image"],
  },
};

export default function Page() {
  return <JobPackPage slug="digital-marketer-cv" />;
}
