import type { Metadata } from "next";
import PublicCV from "@/components/PublicCV";

// Per-slug page resolved at request time — allow a blocking route
// instead of forcing a streamed static shell (Cache Components).
export const instant = false;

/** Public short-link CV: quickcv.cv/c/<slug> (slug resolved on the server). */
export async function generateMetadata(): Promise<Metadata> {
  return { robots: { index: false, follow: false, noarchive: true } };
}
export default async function PublicCVPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PublicCV slug={slug} />;
}
