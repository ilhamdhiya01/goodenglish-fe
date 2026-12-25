import { readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { GILIRAN, periksa, polos } from "../periksa";
import { alamatRekaman, namaRekaman, REKAMAN } from "../rekaman";

const FOLDER = join(process.cwd(), "public/landing/suara");

describe("rekaman suara landing page", () => {
  it("semua kalimatnya punya file, dan tidak ada file yang tersisa", () => {
    const perlu = new Set(REKAMAN.map((r) => `${namaRekaman(r)}.mp3`));
    // Beda? Jalankan: node --experimental-strip-types docs/landing/buat-suara.mjs
    expect(readdirSync(FOLDER).sort()).toEqual([...perlu].sort());
  });

  it("satu file hanya untuk satu kalimat", () => {
    const isi = new Map<string, string>();
    for (const r of REKAMAN) {
      const teks = polos(r.teks);
      expect(isi.get(namaRekaman(r)) ?? teks).toBe(teks);
      isi.set(namaRekaman(r), teks);
    }
  });

  it("pilihan di kedai yang salah: pembetulannya direkam", () => {
    for (const g of GILIRAN)
      for (const pilihan of g.pilih) {
        const hasil = periksa(g, pilihan)!;
        if (hasil.salah)
          expect(alamatRekaman(hasil.benar, "af_heart")).not.toBeNull();
      }
  });

  it("kalimat bebas tidak direkam", () => {
    expect(alamatRekaman("We'd like two iced lattes.", "af_heart")).toBeNull();
    expect(alamatRekaman("i want 2 lattes", "af_heart")).toBe(
      "/landing/suara/i-want-two-lattes.mp3",
    );
  });
});
