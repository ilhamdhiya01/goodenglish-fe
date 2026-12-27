import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { NAV } from "@/const/nav.constant";
import { type Akses, alihkan, bacaAkses, MENU_BERHALAMAN } from "@/lib/akses";
import { proxy } from "@/proxy";

const KINI = Date.parse("2026-12-27T12:00:00Z");
const biasa: Akses = {
  role: "learner",
  menus: ["ai", "plan", "vocab", "scenario"],
  trialEnd: null,
};
const habis: Akses = { ...biasa, trialEnd: "2026-12-26T17:00:00.000Z" };

describe("alihkan", () => {
  it("mengenal semua menu yang punya halaman", () => {
    expect([...MENU_BERHALAMAN].sort()).toEqual(NAV.map((n) => n.id).sort());
  });

  it("masa coba habis: semua halaman ke /coba", () => {
    for (const p of ["/", "/progress", "/plan", "/scenario/history", "/admin"])
      expect(alihkan(habis, p, KINI)).toBe("/coba");
    for (const p of ["/coba", "/coba/mulai", "/access"])
      expect(alihkan(habis, p, KINI)).toBeNull();
  });

  it("masa coba masih jalan: menunya terbuka", () => {
    const coba = { ...biasa, trialEnd: "2026-12-27T17:00:00.000Z" };
    expect(alihkan(coba, "/plan", KINI)).toBeNull();
    expect(alihkan(coba, "/coba", KINI)).toBeNull();
  });

  it("menu yang tidak dibuka ke halaman pertama yang boleh", () => {
    expect(alihkan(biasa, "/progress", KINI)).toBe("/plan");
    expect(alihkan(biasa, "/reading/abc", KINI)).toBe("/plan");
    expect(alihkan(biasa, "/scenario/roleplay/cafe", KINI)).toBeNull();
    expect(alihkan({ ...biasa, menus: ["vocab"] }, "/", KINI)).toBe("/vocab");
    // Tanpa halaman sama sekali: jangan berputar-putar.
    expect(alihkan({ ...biasa, menus: ["ai"] }, "/plan", KINI)).toBeNull();
  });

  it("/admin hanya untuk admin", () => {
    expect(alihkan(biasa, "/admin/tokens", KINI)).toBe("/plan");
    expect(
      alihkan({ ...biasa, role: "admin" }, "/admin/tokens", KINI),
    ).toBeNull();
  });
});

describe("proxy", () => {
  const buka = async (path: string, cookie: string) => {
    const res = await proxy(
      new NextRequest(`https://contoh.test${path}`, { headers: { cookie } }),
    );
    return res.headers.get("location")?.replace("https://contoh.test", "");
  };
  // Seperti dikirim BE (res.cookie meng-encode nilainya).
  const akses = (a: Akses) => `akses=${encodeURIComponent(JSON.stringify(a))}`;

  it("membaca cookie akses hanya kalau ada sesi", async () => {
    expect(await buka("/progress", `session=x; ${akses(habis)}`)).toBe("/coba");
    expect(await buka("/progress", akses(habis))).toBe(
      "/access?callbackUrl=%2Fprogress",
    );
  });

  it("tanpa cookie akses, atau yang rusak, seperti sebelumnya", async () => {
    for (const c of [
      "session=x",
      "session=x; akses=rusak",
      "session=x; akses=1",
    ]) {
      expect(await buka("/progress", c)).toBeUndefined();
      expect(await buka("/", c)).toBe("/plan");
    }
    expect(bacaAkses(undefined)).toBeNull();
  });
});
