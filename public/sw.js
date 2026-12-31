// GoodEnglish service worker: makes the app installable (PWA) and serves the
// hashed static files from cache. Deliberately nothing else — pages, the API
// (/api/v1, including Tanya AI's streamed answers) and the session cookie
// always go to the network, so a learner never sees stale progress or a
// stale login. No offline mode; the only other cached files are the logo
// and Gegi in /brand, so the offline message on /access has its picture.
// It also shows "Pengingat belajar" (push), the app being closed then.

// v2: drops the old /icons files from v1. v3: Jalak and the logo in 3D.
const CACHE = "ge-static-v4"; // v4: Gegi replaces Jalak
// Each deploy brings new hashed chunks; keep the cache from growing forever.
const MAX_ENTRIES = 300;

// Fetched up front: Gegi "sedih" is only shown offline, when it can no
// longer be downloaded.
const BRAND = [
  "kepala",
  "biasa",
  "senang",
  "bangga",
  "sedih",
  "berpikir",
  "bicara",
  "menyimak",
  "belajar",
  "berhasil",
].map((f) => `/brand/gegi-${f}.webp`);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(BRAND))
      // A failed download must not stop the worker from installing.
      .catch(() => {})
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

// Content-hashed (/_next/static) files: once fetched, never different.
const isImmutable = (url) =>
  url.origin === self.location.origin &&
  url.pathname.startsWith("/_next/static/");

// The logo and Gegi (/brand): from cache at once, so they show offline too,
// and refreshed in the background so a new design still arrives.
const isBrand = (url) =>
  url.origin === self.location.origin && url.pathname.startsWith("/brand/");

const trim = async (cache) => {
  const keys = await cache.keys();
  // Oldest first (insertion order).
  await Promise.all(
    keys.slice(0, Math.max(0, keys.length - MAX_ENTRIES)).map((k) =>
      cache.delete(k),
    ),
  );
};

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (isBrand(url)) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const hit = await cache.match(request);
        const fresh = fetch(request)
          .then(async (res) => {
            if (res.ok) await cache.put(request, res.clone());
            return res;
          })
          .catch(() => hit);
        if (hit) {
          event.waitUntil(fresh);
          return hit;
        }
        return fresh;
      }),
    );
    return;
  }
  if (!isImmutable(url)) return;

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(request);
      if (hit) return hit;
      const res = await fetch(request);
      if (res.ok) {
        await cache.put(request, res.clone());
        void trim(cache);
      }
      return res;
    }),
  );
});

// "Pengingat belajar": { title, body } from the backend (pengingat module).
// A message from the admin (kabar module) also has its own tag and the page
// it opens.
self.addEventListener("push", (event) => {
  const { title, body, tag = "pengingat", url } = event.data.json();
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: "/brand/icon-192.png",
      lang: "id",
      // One at a time: today's replaces yesterday's.
      tag,
      data: { url },
    }),
  );
});

// Back to the app where it was left (a message: on its page), or open it.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data?.url;
  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then(async ([open]) => {
        if (!open) return self.clients.openWindow(url ?? "/plan");
        await open.focus();
        if (url) await open.navigate(url);
      }),
  );
});
