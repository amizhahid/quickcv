import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | QuickCV.cv",
  robots: { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false } },
  referrer: "no-referrer",
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
