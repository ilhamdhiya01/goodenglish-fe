import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { ARTI } from "../isi";
import { SOAL } from "../soal";

const LANDING = join(process.cwd(), "public/landing");

describe("bank soal tes level", () => {
  it("jumlah tiap level dan bagian", () => {
    const hitung = (level: number) =>
      ["b", "r", "d"].map(
        (b) => SOAL.filter((s) => s.level === level && s.bagian === b).length,
      );
    expect([0, 1, 2, 3, 4].map(hitung)).toEqual([
      [7, 6, 4],
      [9, 8, 6],
      [9, 8, 6],
      [9, 7, 5],
      [6, 6, 4],
    ]);
  });

  it("nomornya unik dan menyebut level serta bagiannya", () => {
    expect(new Set(SOAL.map((s) => s.id)).size).toBe(SOAL.length);
    for (const s of SOAL)
      expect(s.id).toMatch(
        new RegExp(`^${["a1", "a2", "b1", "b2", "c1"][s.level]}-${s.bagian}`),
      );
  });

  it.each(SOAL.map((s) => [s.id, s] as const))(
    "%s: empat pilihan berbeda, ada pembahasan, isinya sesuai bagiannya",
    (_, s) => {
      const rapi = s.pilihan.map((p) => p.trim().toLowerCase());
      expect(new Set(rapi).size).toBe(4);
      expect(rapi).not.toContain("");
      expect(s.kenapa.length).toBeGreaterThan(15);
      expect(s.benda.jenis === "suara").toBe(s.bagian === "d");
      // Paling banyak satu bagian kosong.
      const teks = JSON.stringify(s.benda);
      expect(teks.split("_").length).toBeLessThanOrEqual(2);
    },
  );

  it("jawaban benar tidak bisa ditebak dari panjangnya", () => {
    const panjang = SOAL.map((s) => s.pilihan.map((p) => p.length));
    const terpanjang = panjang.filter(([a, ...x]) => a > Math.max(...x)).length;
    const terpendek = panjang.filter(([a, ...x]) => a < Math.min(...x)).length;
    // Kalau rata, masing-masing sekitar 25 dari 100.
    expect(terpanjang).toBeLessThanOrEqual(30);
    expect(terpendek).toBeLessThanOrEqual(30);
  });

  it("tiap soal dengar punya rekaman, dan tidak ada yang tersisa", () => {
    // Beda? Jalankan: node --experimental-strip-types docs/tes-level/buat-suara.mjs
    const perlu = SOAL.filter((s) => s.bagian === "d").map(
      (s) => `${s.id}.mp3`,
    );
    expect(readdirSync(join(LANDING, "tes-level")).sort()).toEqual(
      perlu.sort(),
    );
  });

  it("kalimat contoh di halaman depannya memakai rekaman landing page", () => {
    for (const { rekaman } of ARTI)
      expect(existsSync(join(LANDING, "suara", `${rekaman}.mp3`))).toBe(true);
  });
});
