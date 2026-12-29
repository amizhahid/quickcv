import type { Metadata } from "next";

import GuidesClient from "./GuidesClient";

export const metadata: Metadata = {
  title: "CV Guides — Write a Better CV | QuickCV.cv",
  description:
    "Free CV guides: how to write a CV summary, ATS keywords that get interviews, and how to fit your CV on one page. Practical, example‑filled, and free.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return <GuidesClient />;
}
