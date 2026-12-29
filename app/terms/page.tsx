import type { Metadata } from "next";

import TermsClient from "./TermsClient";

export const metadata: Metadata = {
  title: "Terms of Service | QuickCV.cv",
  description:
    "The terms for using QuickCV.cv: your content and ownership, public links, acceptable use, and service availability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <TermsClient />;
}
