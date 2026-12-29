import type { Metadata } from "next";

import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | QuickCV.cv",
  description:
    "Get help with your CV, account or a bug report. We typically reply within 24–48 hours, Monday to Friday.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactClient />;
}
