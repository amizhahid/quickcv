import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Canonical host: www.quickcv.cv permanently redirects to quickcv.cv.
 * Uses the Host header (nextUrl.hostname reflects the local server
 * binding under `next start`, not the public host).
 */
export function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0] ?? request.nextUrl.hostname;
  if (host === "www.quickcv.cv") {
    const url = request.nextUrl.clone();
    url.hostname = "quickcv.cv";
    url.port = "";
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg).*)"],
};
