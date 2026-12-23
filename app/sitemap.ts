import type { MetadataRoute } from "next";
import { TEMPLATE_IDS } from "@/lib/cv";

const BASE = "https://quickcv.cv";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/templates`, changeFrequency: "weekly", priority: 0.9 },
    ...TEMPLATE_IDS.map((id) => ({
      url: `${BASE}/templates/${id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${BASE}/builder`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
