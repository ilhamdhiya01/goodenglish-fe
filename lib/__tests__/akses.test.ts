import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { NAV } from "@/const/nav.constant";
import {
  type Akses,
  aksesDariCookie,
  aksesDariSesi,
  alihkan,
  MENU_BERHALAMAN,
} from "@/lib/akses";
import type { SessionData } from "@/lib/types/session.types";
import { proxy } from "@/proxy";

const biasa: Akses = {
  role: "learner",
  menus: ["ai", "plan", "vocab", "scenario"],
  coba: null,
};

describe("alihkan", () => {
  it("mengenal semua menu yang punya halaman", () => {
    expect([...MENU_BERHALAMAN].sort()).toEqual(NAV.map((n) => n.id).sort());
  });

  it("masa coba habis: semua halaman ke /coba", () => {
    const habis: Akses = { ...biasa, coba: "habis" };
    for (const p of ["/", "/progress", "/plan", "/admin", "/coba/mulai"])
      expect(alihkan(habis, p)).toBe("/coba");
    for (const p of ["/coba", "/access", "/privasi", "/tes-level"])
      expect(alihkan(habis, p)).toBeNull();
  });

  it("/coba hanya untuk token coba gratis", () => {
    for (const p of ["/coba", "/coba/mulai"]) {
      expect(alihkan({ ...biasa, coba: "jalan" }, p)).toBeNull();
      expect(alihkan(biasa, p)).toBe("/plan");
    }
    expect(alihkan({ ...biasa, coba: "jalan" }, "/plan")).toBeNull();
  });

  it("menu yang tidak dibuka ke halaman pertama yang boleh", () => {
    expect(alihkan(biasa, "/vocab")).toBeNull();
    expect(alihkan(biasa, "/progress")).toBe("/plan");
    expect(alihkan(biasa, "/reading/abc")).toBe("/plan");
    expect(alihkan({ ...biasa, menus: ["vocab"] }, "/")).toBe("/vocab");
    // Tanpa halaman sama sekali: tidak berputar-putar.
    expect(alihkan({ ...biasa, menus: ["ai"] }, "/plan")).toBe("/access");
    expect(alihkan({ ...biasa, menus: ["ai"] }, "/access")).toBeNull();
  });

  it("Main peran butuh menunya sendiri, riwayatnya tidak", () => {
    const main = "/scenario/roleplay/cafe";
    expect(alihkan(biasa, main)).toBe("/scenario");
    expect(alihkan(biasa, "/scenario/history")).toBeNull();
    expect(
      alihkan({ ...biasa, menus: [...biasa.menus, "roleplay"] }, main),
    ).toBeNull();
    expect(alihkan({ ...biasa, menus: ["plan", "roleplay"] }, main)).toBe(
      "/plan",
    );
  });

  it("/admin hanya untuk admin", () => {
    expect(alihkan(biasa, "/admin/tokens")).toBe("/plan");
    expect(alihkan({ ...biasa, role: "admin" }, "/admin/tokens")).toBeNull();
  });

  it("tujuannya sendiri selalu boleh dibuka", () => {
    const jalur = [
      "/",
      "/coba",
      "/coba/mulai",
      "/admin",
      "/scenario/roleplay/x",
    ];
    for (const coba of ["jalan", "habis", null] as const)
      for (const menus of [[], ["ai"], ["vocab"], ["scenario"]] as const)
        for (const p of [...jalur, ...MENU_BERHALAMAN.map((m) => `/${m}`)]) {
          const a: Akses = { role: "learner", menus: [...menus], coba };
          const tujuan = alihkan(a, p);
          if (tujuan) expect(alihkan(a, tujuan), `${p} ${coba}`).toBeNull();
        }
  });
});

describe("dari mana aksesnya", () => {
  const kini = Date.parse("2026-12-27T12:00:00Z");
  const cookie = (trialEnd: string | null) =>
    aksesDariCookie(JSON.stringify({ ...biasa, trialEnd }), kini)?.coba;

  it("cookie: masa coba dihitung dari tanggalnya", () => {
    expect(cookie("2026-12-27T17:00:00.000Z")).toBe("jalan");
    expect(cookie("2026-12-26T17:00:00.000Z")).toBe("habis");
    expect(cookie(null)).toBeNull();
    for (const x of [undefined, "", "rusak", "1", "null"])
      expect(aksesDariCookie(x, kini)).toBeNull();
  });

  it("sesi: memakai keputusan BE", () => {
    const sesi = (trial: object | null) =>
      aksesDariSesi({ ...biasa, trial } as unknown as SessionData).coba;
    expect(sesi({ ended: true })).toBe("habis");
    expect(sesi({ ended: false })).toBe("jalan");
    expect(sesi(null)).toBeNull();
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
  const habis = `akses=${encodeURIComponent(
    JSON.stringify({
      role: "learner",
      menus: ["plan", "progress"],
      trialEnd: "2020-01-01T00:00:00.000Z",
    }),
  )}`;

  it("membaca cookie akses hanya kalau ada sesi", async () => {
    expect(await buka("/progress", `session=x; ${habis}`)).toBe("/coba");
    expect(await buka("/progress", habis)).toBe(
      "/access?callbackUrl=%2Fprogress",
    );
  });

  it("tanpa cookie akses, atau yang rusak, seperti sebelumnya", async () => {
    for (const c of ["session=x", "session=x; akses=rusak"]) {
      expect(await buka("/progress", c)).toBeUndefined();
      expect(await buka("/", c)).toBe("/plan");
    }
  });
});
