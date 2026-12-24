import { describe, expect, it } from "vitest";

import { nilaiBagian, nilaiItp } from "../nilai-itp";
import type { BagianItp } from "../simulasi.types";
import {
  buatUjian,
  jawab,
  type Jawaban,
  type Mode,
  mulaiBagian,
  type Pilihan,
  type Ujian,
} from "../ujian";
import { buatSet } from "./buat-set";

const set = buatSet();
/** `benar` jawaban benar, lalu `salah` jawaban salah; sisanya kosong. */
const isi = (benar: number, salah = 0): Jawaban =>
  Object.fromEntries(
    Array.from({ length: benar + salah }, (_, i) => [
      i + 1,
      ((i + (i < benar ? 0 : 1)) % 4) as Pilihan,
    ]),
  );
const selesai = (
  mode: Mode,
  jawaban: Partial<Record<BagianItp, Jawaban>>,
): Ujian => ({
  set: set.id,
  mode,
  bagian: Object.fromEntries(
    Object.entries(jawaban).map(([b, j]) => [
      b,
      { mulai: 1, selesai: 2, ditutup: 2, terlihat: 1, jawaban: j },
    ]),
  ),
});

describe("nilaiBagian", () => {
  it("counts right and empty answers", () => {
    expect(nilaiBagian(set, "structure", isi(20, 5))).toMatchObject({
      benar: 20,
      kosong: 15,
      jumlah: 40,
      skor: [45, 47],
    });
  });

  it("counts right answers per part and question type", () => {
    const s = buatSet();
    s.structure[1].jenis = "Klausa";
    expect(nilaiBagian(s, "structure", isi(17)).perJenis).toEqual([
      { kelompok: "Structure", jenis: "Contoh", benar: 14, jumlah: 14 },
      { kelompok: "Structure", jenis: "Klausa", benar: 1, jumlah: 1 },
      { kelompok: "Written Expression", jenis: "Contoh", benar: 2, jumlah: 25 },
    ]);
    expect(
      nilaiBagian(s, "listening", isi(32)).perJenis.map((j) => [
        j.kelompok,
        j.benar,
        j.jumlah,
      ]),
    ).toEqual([
      ["Part A", 30, 30],
      ["Part B", 2, 7],
      ["Part C", 0, 13],
    ]);
  });

  it("ignores answers to questions the set doesn't have", () => {
    expect(nilaiBagian(set, "structure", { 99: 0 })).toMatchObject({
      benar: 0,
      kosong: 40,
    });
  });
});

describe("nilaiItp", () => {
  const penuh = selesai("penuh", {
    listening: isi(28),
    structure: isi(30),
    reading: isi(39),
  });

  it("scores the official example 537–550", () => {
    const n = nilaiItp(set, penuh, 500)!;
    expect(n.bagian.map((b) => b.benar)).toEqual([28, 30, 39]);
    expect(n).toMatchObject({ skor: [537, 550], patokan: 500, jarak: 0 });
  });

  it("measures the distance from the low end of the range", () => {
    expect(nilaiItp(set, penuh, 545)!.jarak).toBe(8);
    expect(nilaiItp(set, penuh, null)).toMatchObject({
      patokan: null,
      jarak: null,
    });
  });

  it("scores only the section, against a tenth of the target", () => {
    const u = selesai("structure", { structure: isi(25) });
    const n = nilaiItp(set, u, 530)!;
    expect(n.bagian).toHaveLength(1);
    expect(n).toMatchObject({ skor: [50, 52], patokan: 53, jarak: 3 });
    expect(nilaiItp(set, u, 500)!.jarak).toBe(0);
  });

  it("gives nothing before every section is closed, or for another set", () => {
    expect(nilaiItp(set, selesai("penuh", { listening: {} }), null)).toBeNull();
    const u = mulaiBagian(buatUjian(set.id, "reading"), set, 1000);
    expect(nilaiItp(set, jawab(u, "reading", 1, 0, 2000), null)).toBeNull();
    expect(nilaiItp(buatSet("lain"), penuh, null)).toBeNull();
  });
});
