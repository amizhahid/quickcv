export function metaDescription(description: string): string {
  const d = description.trim();
  if (d.length <= 165) return d;
  const cut = d.slice(0, 162);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), 80)).trim() + "…";
}
