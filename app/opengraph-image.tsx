import { ImageResponse } from "next/og";
import { OGImage } from "@/lib/og-image";

export const alt = "QuickCV.cv — Create, share & download your CV";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(OGImage(), size);
}
