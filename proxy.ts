import { NextRequest, NextResponse } from "next/server";

import { publicRoutes, ROUTES } from "./routes";

// First gate only: no `session` cookie → token screen. Whether the session is
// still valid (token revoked, expired, devices reset) and which menus/levels
// it may open is decided by the backend and enforced in AppShell, because a
// cookie can outlive its session.
export const proxy = async (request: NextRequest) => {
  const { nextUrl, url } = request;
  const path = nextUrl.pathname;
  const hasSession = !!request.cookies.get("session")?.value;
  const isPublic = publicRoutes.some((route) => path === route);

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
