import type { MetadataRoute } from "next";
import { TEMPLATE_IDS } from "@/lib/cv";
import { JOB_EXAMPLES } from "@/lib/examples";
import { GUIDES } from "@/lib/guides";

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
    { url: `${BASE}/examples`, changeFrequency: "weekly" as const, priority: 0.85 },
    ...JOB_EXAMPLES.map((e) => ({
      url: `${BASE}/examples/${e.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    { url: `${BASE}/guides`, changeFrequency: "weekly" as const, priority: 0.85 },
    ...GUIDES.map((g) => ({
      url: `${BASE}/guides/${g.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${BASE}/builder`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/ats`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/pricing`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/contact`, changeFrequency: "yearly", priority: 0.4 },
  ];
}
