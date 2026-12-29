import type { Metadata } from "next";

import TemplatesClient from "./TemplatesClient";

export const metadata: Metadata = {
  title: "Free CV Templates — Professional, Modern, Executive & More | QuickCV.cv",
  description:
    "Free CV templates to download as PDF: Professional, Modern, Minimal, Executive, Creative and Compact. Optional photo, 10 colours, EN/PT/ES/FR headings. No signup, no watermark.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesPage() {
  return <TemplatesClient />;
}
