import type { Metadata } from "next";

import PrivacyClient from "./PrivacyClient";

export const metadata: Metadata = {
  title: "Privacy Policy | QuickCV.cv",
  description:
    "How QuickCV.cv handles your data: what we collect, where it’s stored, public vs private CVs, analytics, and your rights.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
