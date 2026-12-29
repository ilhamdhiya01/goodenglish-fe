import type { NextConfig } from "next";

import { SITUS } from "./const/situs.constant";

// Dev only, both opt-in through .env (see .env.example):
// - DEV_ALLOWED_ORIGINS: extra hosts allowed to open `next dev`, e.g. this
//   machine's LAN IP for testing on a phone. Next blocks its dev assets for
//   any other host, so the page would render but never become interactive.
// - DEV_API_PROXY: forward /api/v1 to the backend, so the browser talks to
//   one origin like in production (no CORS, cookie just works, and a phone
//   doesn't call its own "localhost").
const devAllowedOrigins = (process.env.DEV_ALLOWED_ORIGINS ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const devApiProxy = process.env.DEV_API_PROXY?.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "standalone",
  // Cloudflare compresses responses with brotli (smaller than gzip), but only
  // when they arrive uncompressed; Next's own gzip would be passed through.
  compress: false,
  // E2E builds into its own folder (playwright.config.ts), so a running
  // `next dev` keeps its .next and doesn't break mid-session.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  allowedDevOrigins: devAllowedOrigins,
  experimental: {
    // The dev proxy (DEV_API_PROXY) gives up after 30 s without a response.
    // Tanya AI on a local Ollama model can take longer than that to start
    // answering, which showed up as "AI sedang tidak bisa menjawab".
    proxyTimeout: 300_000,
  },
  rewrites: async () =>
    devApiProxy
      ? [
          {
            source: "/api/v1/:path*",
            destination: `${devApiProxy}/api/v1/:path*`,
          },
        ]
      : [],
  // www → the main domain, for Google and so cookies live in one place. Next
  // leaves /_next alone, and nginx sends /api/v1 to the backend, so a page
  // already open on www keeps working until its next navigation.
  redirects: async () => [
    {
      source: "/:path*",
      has: [{ type: "host", value: `www.${new URL(SITUS).host}` }],
      destination: `${SITUS}/:path*`,
      permanent: true,
    },
  ],
  // The service worker (public/sw.js) must never be cached by the browser or
  // a CDN, or an updated worker would take a day to reach installed apps.
  headers: async () => [
    {
      source: "/sw.js",
      headers: [
        { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        { key: "Content-Type", value: "application/javascript; charset=utf-8" },
      ],
    },
    // "/" depends on the session cookie (proxy.ts): the landing page must not
    // be kept and shown to someone who has signed in since.
    {
      source: "/",
      headers: [{ key: "Cache-Control", value: "private, no-cache" }],
    },
    // Practice test audio and photos: kept by the browser for a week, so a
    // replaced file needs a new name. `private` because they need a session
    // (proxy.ts) and a CDN copy would skip that check; without the cookie the
    // answer is a redirect to /access, which must not be kept.
    {
      source: "/simulasi/:set/:berkas",
      has: [{ type: "cookie", key: "session" }],
      headers: [{ key: "Cache-Control", value: "private, max-age=604800" }],
    },
  ],
};

export default nextConfig;
