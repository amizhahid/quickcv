import type { ReactNode } from "react";
import { Geist, Geist_Mono, Noto_Sans_Bengali, Noto_Serif_Bengali } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import LanguageProvider from "@/components/LanguageProvider";
import SiteChrome from "@/components/SiteChrome";
import type { UiLang } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

// Mono/Bengali/serif are not preloaded: they load on demand via CSS only
// when actually used, saving ~300KB of font preload on Latin pages.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const bengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

const bengaliSerif = Noto_Serif_Bengali({
  variable: "--font-bengali-serif",
  subsets: ["bengali"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

export default function RootShell({
  lang,
  initialLang,
  children,
}: {
  lang: UiLang;
  initialLang?: UiLang;
  children: ReactNode;
}) {
  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} ${bengali.variable} ${bengaliSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="qc-theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('quickcv:theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();`}
        </Script>
        <LanguageProvider initialLang={initialLang}><SiteChrome>{children}</SiteChrome></LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
