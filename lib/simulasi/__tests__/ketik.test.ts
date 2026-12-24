import { describe, expect, it } from "vitest";

import type { BatasKata } from "../ielts.types";
import {
  bersihkanKetikan,
  dalamBatas,
  nilaiKetikan,
  PANJANG_KETIKAN,
  teksBatas,
} from "../ketik";

const b = (kata: BatasKata["kata"], angka = false): BatasKata => ({
  kata,
  angka,
});
const nilai = (
  teks: string,
  jawaban: string[],
  batas = b(2, true),
  tercetak?: { sebelum?: string; sesudah?: string },
) => nilaiKetikan(teks, { jawaban, tercetak }, batas);

describe("nilaiKetikan", () => {
  it.each([
    ["garden", "Garden"],
    ["GARDEN", "Garden"],
    ["  garden  ", "garden"],
    ["main   hall", "main hall"],
    ["garden.", "garden"],
    ["“garden”,", "garden"],
    ["'garden'", "garden"],
    ["(garden)", "garden"],
    ["children’s room", "children's room"],
    ["well‑known", "well-known"],
    ["cafe\u0301", "café"],
    ["10 p.m", "10 p.m."],
  ])("accepts %j for %j", (teks, kunci) => {
    expect(nilai(teks, [kunci])).toBe(true);
  });

  it.each([
    ["misspelt", "gardin", "garden"],
    ["plural", "gardens", "garden"],
    ["part of the answer", "hall", "main hall"],
    ["joined words", "mainhall", "main hall"],
    ["hyphen left out", "well known", "well-known"],
    ["hyphen added", "main-hall", "main hall"],
    ["two answers", "garden/hall", "garden"],
    ["punctuation inside", "gar.den", "garden"],
    ["accent left out", "cafe", "café"],
    ["empty", "", "garden"],
    ["only punctuation", "...", "garden"],
  ])("rejects: %s", (_, teks, kunci) => {
    expect(nilai(teks, [kunci])).toBe(false);
  });

  it("rejects an answer over the word limit, even with the key in it", () => {
    expect(nilai("the garden", ["garden"], b(1))).toBe(false);
    expect(nilai("big garden room", ["garden room"], b(2))).toBe(false);
    // Juga kalau daftarnya sendiri salah tulis.
    expect(nilai("the garden", ["garden", "the garden"], b(1))).toBe(false);
  });

  it("takes only the variants on the list", () => {
    const warna = ["colour", "color"];
    expect(nilai("color", warna)).toBe(true);
    expect(nilai("colr", warna)).toBe(false);
    expect(nilai("fifteen", ["15", "fifteen"])).toBe(true);
    expect(nilai("fifteen", ["15"])).toBe(false);
    expect(nilai("15", ["fifteen"])).toBe(false);
  });

  it("ignores the thousands comma, and no other comma", () => {
    expect(nilai("1200", ["1,200"])).toBe(true);
    expect(nilai("1,200", ["1200"])).toBe(true);
    expect(nilai("1,250,000", ["1250000"])).toBe(true);
    expect(nilai("1,200 people", ["1200 people"])).toBe(true);
    expect(nilai("12,00", ["1200"])).toBe(false);
    expect(nilai("1,2000", ["12000"])).toBe(false);
    expect(nilai("1.200", ["1200"])).toBe(false);
    expect(nilai("12.50", ["1250"])).toBe(false);
    expect(nilai(".5", ["5"])).toBe(false);
    expect(nilai("-5", ["5"])).toBe(false);
  });

  describe("a printed symbol or unit", () => {
    const pound = { sebelum: "£" };
    const km = { sesudah: "km" };
    it("may be typed or left out", () => {
      for (const t of ["45", "£45", "£ 45", "£45."])
        expect(nilai(t, ["45"], b(1, true), pound)).toBe(true);
      expect(nilai("£1200", ["1,200"], b(1, true), pound)).toBe(true);
      for (const t of ["5", "5km", "5 km", "5 KM."])
        expect(nilai(t, ["5"], b(1, true), km)).toBe(true);
      expect(nilai("20%", ["20"], b(1, true), { sesudah: "%" })).toBe(true);
    });
    it("may also be in the key itself", () => {
      expect(nilai("£45", ["£45"], b(1, true), pound)).toBe(true);
    });
    it("doesn't excuse another unit, another place, or an empty answer", () => {
      expect(nilai("$45", ["45"], b(1, true), pound)).toBe(false);
      expect(nilai("45£", ["45"], b(1, true), pound)).toBe(false);
      expect(nilai("5 miles", ["5"], b(1, true), km)).toBe(false);
      expect(nilai("££45", ["45"], b(1, true), pound)).toBe(false);
      expect(nilai("£", ["45"], b(1, true), pound)).toBe(false);
      expect(nilai("farm", ["far"], b(1), { sesudah: "m" })).toBe(false);
    });
    it("isn't accepted when it isn't printed", () => {
      expect(nilai("£45", ["45"], b(1, true))).toBe(false);
    });
  });
});

describe("dalamBatas", () => {
  it.each<[string, BatasKata, boolean]>([
    // ONE WORD ONLY
    ["garden", b(1), true],
    ["well-known", b(1), true],
    ["fifteen", b(1), true],
    ["forty-five", b(1), true],
    ["the garden", b(1), false],
    ["45", b(1), false],
    ["two hundred", b(1), false],
    // ONE WORD AND/OR A NUMBER
    ["garden", b(1, true), true],
    ["45", b(1, true), true],
    ["14 June", b(1, true), true],
    ["two hundred and ten", b(1, true), true],
    ["two hundred people", b(1, true), true],
    ["14 June 2026", b(1, true), false],
    ["45 old chairs", b(1, true), false],
    // NO MORE THAN TWO WORDS
    ["main hall", b(2), true],
    ["the main hall", b(2), false],
    ["2 chairs", b(2), false],
    // NO MORE THAN TWO WORDS AND/OR A NUMBER
    ["main hall", b(2, true), true],
    ["45 old chairs", b(2, true), true],
    ["forty-five old chairs", b(2, true), true],
    ["45 very old chairs", b(2, true), false],
    ["5 or 10", b(2, true), false],
    ["9:30 am", b(2, true), true],
    // Kode dan kata yang memuat angka tetap kata
    ["A4 paper", b(2), true],
    ["", b(3, true), false],
  ])("%j within %j: %s", (teks, batas, hasil) => {
    expect(dalamBatas(teks, batas)).toBe(hasil);
  });
});

it("words the limit as in the test", () => {
  expect(teksBatas(b(1))).toBe("ONE WORD ONLY");
  expect(teksBatas(b(1, true))).toBe("ONE WORD AND/OR A NUMBER");
  expect(teksBatas(b(2))).toBe("NO MORE THAN TWO WORDS");
  expect(teksBatas(b(3, true))).toBe(
    "NO MORE THAN THREE WORDS AND/OR A NUMBER",
  );
});

describe("bersihkanKetikan", () => {
  it("keeps what is being typed, including the space for the next word", () => {
    expect(bersihkanKetikan("main ")).toBe("main ");
    expect(bersihkanKetikan("   ")).toBe("");
  });
  it("cuts long text and drops what can't be stored", () => {
    expect(bersihkanKetikan("x".repeat(1e6))).toHaveLength(PANJANG_KETIKAN);
    expect(bersihkanKetikan("a\nb\u0000\ud83d")).toBe("a b");
    const emoji = bersihkanKetikan("x" + "😀".repeat(80));
    expect(emoji.isWellFormed()).toBe(true);
  });
});
