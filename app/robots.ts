import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/templates/", "/examples/", "/guides/"],
      disallow: ["/builder", "/dashboard", "/login"],
    },
    sitemap: "https://quickcv.cv/sitemap.xml",
    host: "https://quickcv.cv",
  };
}
