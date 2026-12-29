import type { Metadata } from "next";

import ExamplesClient from "./ExamplesClient";

export const metadata: Metadata = {
  title: "CV Examples by Job — Marketing, Teacher, Developer & More | QuickCV.cv",
  description:
    "Free CV examples for real jobs: marketing, teacher, developer, administrator, designer and sales. Preview each CV, then edit it as your own and download the PDF free.",
  alternates: { canonical: "/examples" },
};

export default function ExamplesPage() {
  return <ExamplesClient />;
}
