import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  // Keep PDF rendering on the same Node pdfkit instance so our /ActualText
  // glyph hook applies to @react-pdf/renderer output, and trace Bengali fonts.
  serverExternalPackages: ["pdfkit", "@react-pdf/renderer"],
  outputFileTracingIncludes: {
    "/api/pdf": ["./lib/pdf/fonts/**/*"],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
