import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import RootShell from "@/components/RootShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://quickcv.cv"),
  title: "Free CV Maker Online — No Signup, PDF Download | QuickCV.cv",
  description:
    "Create a professional CV for free with no signup. Choose a template, edit your resume, and download a clean PDF with no watermark in minutes.",
  keywords: ["cv builder", "create cv online", "cv templates", "download cv pdf", "curriculum vitae", "quickcv"],
  openGraph: {
    title: "QuickCV.cv — Create, Share & Download Your CV",
    description:
      "Make a professional CV online for free. Edit your details, choose from sixteen templates, and download a PDF with no signup or watermark.",
    url: "https://quickcv.cv/",
    images: ["/opengraph-image"],
    siteName: "QuickCV.cv",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
    title: "QuickCV.cv — Create, Share & Download Your CV",
    description: "Build a professional CV in minutes. Free PDF download and shareable links.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootShell lang="en">{children}</RootShell>;
}
