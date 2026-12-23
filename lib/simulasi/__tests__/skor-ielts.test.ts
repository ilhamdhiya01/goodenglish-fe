import { describe, expect, it } from "vitest";

import type { Versi } from "../data";
import type { BagianIelts } from "../ielts.types";
import { bandBagian } from "../skor-ielts";
import { teksBand } from "../tampilan-ielts";

describe("bandBagian", () => {
  it.each<[BagianIelts, Versi, number, string]>([
    // Contoh di mock
    ["listening", "academic", 29, "6,5–7"],
    ["reading", "academic", 26, "6–6,5"],
    // Patokan resmi: setengah di bawahnya sampai nilai itu
    ["listening", "academic", 16, "4,5–5"],
    ["listening", "academic", 23, "5,5–6"],
    ["listening", "academic", 30, "6,5–7"],
    ["listening", "umum", 35, "7,5–8"],
    ["reading", "academic", 15, "4,5–5"],
    ["reading", "academic", 23, "5,5–6"],
    ["reading", "academic", 30, "6,5–7"],
    ["reading", "academic", 35, "7,5–8"],
    ["reading", "umum", 15, "3,5–4"],
    ["reading", "umum", 23, "4,5–5"],
    ["reading", "umum", 30, "5,5–6"],
    ["reading", "umum", 35, "6,5–7"],
    // Di luar patokan
    ["listening", "academic", 0, "1"],
    ["listening", "academic", 1, "1–1,5"],
    ["reading", "umum", 40, "8,5–9"],
    ["listening", "academic", 40, "8,5–9"],
  ])("%s %s, %i right: %s", (bagian, versi, benar, band) => {
    expect(teksBand(bandBagian(bagian, versi, benar))).toBe(band);
  });

  it("never drops with one more right answer, and stays half a band wide", () => {
    for (const versi of ["academic", "umum"] as const)
      for (const bagian of ["listening", "reading"] as const)
        for (let n = 1; n <= 40; n++) {
          const [rendah, tinggi] = bandBagian(bagian, versi, n);
          expect(tinggi - rendah).toBe(0.5);
          expect(tinggi).toBeLessThanOrEqual(9);
          expect(rendah).toBeGreaterThanOrEqual(
            bandBagian(bagian, versi, n - 1)[0],
          );
        }
  });

  it("is the same in both versions for Listening only", () => {
    expect(bandBagian("listening", "umum", 26)).toEqual(
      bandBagian("listening", "academic", 26),
    );
    expect(bandBagian("reading", "umum", 26)).toEqual([5, 5.5]);
  });
});
