import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Noto_Sans_Bengali, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import LanguageProvider from "@/components/LanguageProvider";
import SiteChrome from "@/components/SiteChrome";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Bengali webfont so বাংলা text renders identically on every device
// (per-glyph fallback after Geist, which has no Bengali glyphs).
const bengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const bengaliSerif = Noto_Serif_Bengali({
  variable: "--font-bengali-serif",
  subsets: ["bengali"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://quickcv.cv"),
  title: "Free CV Maker Online — No Signup, PDF Download | QuickCV.cv",
  description:
    "Create a professional CV for free with no signup. Choose a template, edit your resume, and download a clean PDF with no watermark in minutes.",
  keywords: ["cv builder", "create cv online", "cv templates", "download cv pdf", "curriculum vitae", "quickcv"],
  openGraph: {
    title: "QuickCV.cv — Create, Share & Download Your CV",
    description:
      "Make a professional CV online for free. Edit your details, choose from six templates, and download a PDF with no signup or watermark.",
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
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bengali.variable} ${bengaliSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="qc-theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('quickcv:theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`}
        </Script>
        <LanguageProvider><SiteChrome>{children}</SiteChrome></LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
