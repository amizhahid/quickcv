import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import LanguageProvider from "@/components/LanguageProvider";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://quickcv.cv"),
  title: "QuickCV.cv — Create, Share & Download Your CV",
  description:
    "Build a professional CV online in minutes: live preview, free PDF download and a shareable link. No signup needed. Templates for every job.",
  keywords: ["cv builder", "create cv online", "cv templates", "download cv pdf", "curriculum vitae", "quickcv"],
  openGraph: {
    title: "QuickCV.cv — Create, Share & Download Your CV",
    description:
      "Build a professional CV in minutes. Free PDF download, shareable links, no signup. Your next job starts here.",
    url: "https://quickcv.cv",
    siteName: "QuickCV.cv",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "QuickCV.cv — Create, Share & Download Your CV",
    description: "Build a professional CV in minutes. Free PDF download and shareable links.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bengali.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="qc-theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('quickcv:theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}var l=localStorage.getItem('quickcv-lang');if(l&&l!=='en'&&['en','pt','es','fr','bn'].indexOf(l)!==-1){document.documentElement.lang=l;document.documentElement.classList.add('qc-i18n-pending');}}catch(e){}})();`}
        </Script>
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
