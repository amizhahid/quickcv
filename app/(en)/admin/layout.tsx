import type { Metadata } from "next";

export const metadata: Metadata = {
  // Generic title: /admin must not reveal itself to non-admins (they get 404).
  title: "QuickCV.cv",
  robots: { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false } },
  referrer: "no-referrer",
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
