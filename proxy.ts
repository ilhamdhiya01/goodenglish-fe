import { NextRequest, NextResponse } from "next/server";

import { alihkan, bacaAkses } from "./lib/akses";
import { publicRoutes, ROUTES } from "./routes";

// First gate, before any page is sent: no `session` cookie → token screen, and
// the `akses` cookie (lib/akses.ts) sends an ended free trial to /coba and
// closes menus and /admin this token may not open. No request to the backend
// here: this runs for every page and prefetch. The backend decides again on
// every API call, and AppShell covers what a cookie can't know (token
// revoked, devices reset, a trial ending while the app is open).
export const proxy = async (request: NextRequest) => {
  const { nextUrl, url } = request;
  const path = nextUrl.pathname;
  const hasSession = !!request.cookies.get("session")?.value;
  const isPublic = publicRoutes.some((route) => path === route);

  const akses = hasSession
    ? bacaAkses(request.cookies.get("akses")?.value)
    : null;
  const tujuan = akses && alihkan(akses, path, Date.now());
  if (tujuan) return NextResponse.redirect(new URL(tujuan, url));

  // "/" is the landing page; whoever has a session goes straight to the app.
  if (hasSession && path === ROUTES.ROOT)
    return NextResponse.redirect(new URL(ROUTES.PLAN, url));

  if (!hasSession && !isPublic) {
    const accessUrl = new URL(ROUTES.ACCESS, url);
    accessUrl.searchParams.set("callbackUrl", path);
    return NextResponse.redirect(accessUrl);
  }

  return NextResponse.next();
};

export const config = {
  // Icons and the PWA files (manifest, service worker, app icons, the logo and
  // Gegi in /brand) must load before there is a session too: the browser
  // fetches them on the token screen, and a redirect to /access would make
  // the app uninstallable. The landing page's images (/landing) are for
  // visitors without a session, and for link previews.
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon1.png|icon2.png|apple-icon.png|manifest.webmanifest|sw.js|brand/|landing/).*)",
  ],
};
