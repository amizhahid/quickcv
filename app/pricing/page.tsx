import type { Metadata } from "next";

import PricingClient from "./PricingClient";

export const metadata: Metadata = {
  title: "Pricing — Free Forever, Pro Coming Soon | QuickCV.cv",
  description:
    "QuickCV.cv is free: unlimited CVs, PDF downloads, share links and ATS checks. Join the Pro waitlist for AI summaries, job tailoring and premium templates.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return <PricingClient />;
}
