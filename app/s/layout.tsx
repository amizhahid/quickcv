import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shared CV | QuickCV.cv",
  robots: { index: false, follow: false, noarchive: true },
};

export default function ShareLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
