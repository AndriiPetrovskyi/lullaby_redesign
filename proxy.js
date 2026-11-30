// Visitors from Ukraine go to the Ukrainian site. Vercel tells the visitor's
// country in the x-vercel-ip-country header (absent locally, so nothing
// happens there). Only pages are redirected: the site's own files (scripts,
// styles, images, videos) never are, or a page would load without them.
// Andrii opens the site once with ?stay=1, which keeps him here for a year.
import { NextResponse } from "next/server";

const UKRAINIAN_SITE = "https://lullaby-ua.vercel.app/";
const STAY_COOKIE = "stay";

export function proxy(request) {
  if (request.nextUrl.searchParams.has(STAY_COOKIE)) {
    const response = NextResponse.next();
    response.cookies.set(STAY_COOKIE, "1", {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
      secure: true,
    });
    return response;
  }
  if (
    request.headers.get("x-vercel-ip-country") === "UA" &&
    !request.cookies.has(STAY_COOKIE)
  ) {
    // Temporary (307), so search engines and browsers don't remember it.
    return NextResponse.redirect(UKRAINIAN_SITE, 307);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Everything but the site's files: anything under /_next, the photos and
    // videos, metadata files and any path with a file extension.
    "/((?!_next/|images/|videos/|favicon|apple-icon|icon|opengraph-image|sitemap.xml|robots.txt|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};
