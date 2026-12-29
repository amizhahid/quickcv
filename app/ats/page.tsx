import type { Metadata } from "next";

import AtsClient from "./AtsClient";

export const metadata: Metadata = {
  title: "Free CV Job Match Checker | QuickCV.cv",
  description:
    "Free ATS checker: paste your CV and a job description to get a job-match estimate, missing keywords and specific fixes. No signup, nothing stored.",
  alternates: { canonical: "/ats" },
};

export default function AtsPage() {
  return <AtsClient />;
}
