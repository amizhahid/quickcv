import PublicCV from "@/components/PublicCV";

// Per-slug page resolved at request time — allow a blocking route
// instead of forcing a streamed static shell (Cache Components).
export const instant = false;

/** Public short-link CV: quickcv.cv/c/<slug> (slug resolved on the server). */
export default async function PublicCVPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PublicCV slug={slug} />;
}
