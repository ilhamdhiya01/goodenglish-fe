import { describe, expect, it } from "vitest";

import { TUJUAN_TOEIC } from "@/const/simulasi-tujuan.constant";

import { SET_PENUH_TOEIC } from "../contoh/set-penuh-toeic";
import { hasilDari, skorPenuh, tujuanAktif, ulangan } from "../hasil";
import { nilaiJawabanToeic, nilaiToeic, saranToeic } from "../nilai-toeic";
import { banyakSalah, barisNilai } from "../saran-itp";
import {
  bacaTargetToeic,
  skorBagianToeic,
  skorTotalToeic,
} from "../skor-toeic";
import { ringkasanReading, semuaSoalToeic } from "../soal-toeic";
import { buatUjian, type Jawaban, type Mode, type Ujian } from "../ujian";

const set = SET_PENUH_TOEIC;
/** Jawaban dengan sekian benar di tiap part; sisanya salah. */
const jawabanDengan = (benar: Record<number, number>): Jawaban => {
  const sisa = { ...benar };
  return Object.fromEntries(
    semuaSoalToeic(set)
      .filter((s) => s.part in benar)
      .map(({ part, soal }) => [
        soal.no,
        sisa[part]-- > 0 ? soal.kunci : (soal.kunci + 1) % 3,
      ]),
  ) as Jawaban;
};
// Angka di mock ToeicHasil: 62 dan 54 benar.
const jawaban = {
  listening: jawabanDengan({ 1: 5, 2: 18, 3: 23, 4: 16 }),
  reading: jawabanDengan({ 5: 20, 6: 11, 7: 23 }),
};
const nilai = (target: number | null, mode: Mode = "penuh") =>
  nilaiJawabanToeic(set, mode, jawaban, target);

describe("skor", () => {
  it.each([
    [0, 5, 60],
    [19, 5, 60],
    [20, 45, 110],
    [39, 95, 165],
    [40, 150, 220],
    [59, 205, 275],
    [60, 260, 335],
    [79, 315, 390],
    [80, 375, 455],
    [89, 375, 455],
    [90, 440, 495],
    [100, 440, 495],
  ])("%i right is %i–%i", (benar, min, maks) => {
    expect(skorBagianToeic(benar)).toEqual([min, maks]);
  });
  it("adds both sections, from 10 to 990", () => {
    expect(skorTotalToeic({ listening: 62, reading: 54 })).toEqual([465, 610]);
    expect(skorTotalToeic({ listening: 0, reading: 0 })[0]).toBe(10);
    expect(skorTotalToeic({ listening: 100, reading: 100 })[1]).toBe(990);
  });
});

describe("nilaiJawabanToeic", () => {
  it("counts per part and per kind, like the mock", () => {
    const n = nilai(500);
    expect(n.skor).toEqual([465, 610]);
    expect(n.bagian.map((b) => [b.benar, b.jumlah, b.skor])).toEqual([
      [62, 100, [260, 335]],
      [54, 100, [205, 275]],
    ]);
    const [l, r] = n.bagian.map((b) =>
      barisNilai(b).map((x) => [x.nama, x.benar, x.jumlah]),
    );
    expect(l).toEqual([
      ["Part 1", 5, 6],
      ["Part 2", 18, 25],
      ["Part 3", 23, 39],
      ["Part 4", 16, 30],
    ]);
    expect(r).toEqual([
      ["Part 5", 20, 30],
      ["Part 6", 11, 16],
      ["Part 7", 23, 54],
    ]);
    const rinci = barisNilai(n.bagian[1]).map((x) =>
      x.rinci.map((j) => [j.nama, j.jumlah]),
    );
    expect(rinci).toEqual([
      [
        ["Bentuk kata", 10],
        ["Kata kerja", 9],
        ["Kosakata", 11],
      ],
      [
        ["Isi rumpang", 12],
        ["Pilih kalimat", 4],
      ],
      [
        ["Teks tunggal", 29],
        ["Teks ganda dan tiga", 25],
      ],
    ]);
  });

  it.each([
    [465, "bawah", 0],
    [470, "dalam", 0],
    [610, "dalam", 0],
    [615, "atas", 5],
  ])("places the target %i %s the range", (target, letak, jarak) => {
    expect(nilai(target)).toMatchObject({ patokan: target, letak, jarak });
  });
  it("uses half the target in one section, rounded to a multiple of 5", () => {
    expect(nilai(500, "reading")).toMatchObject({
      skor: [205, 275],
      patokan: 250,
      letak: "dalam",
    });
    expect(nilai(605, "reading")).toMatchObject({
      patokan: 305,
      letak: "atas",
      jarak: 30,
    });
  });
  it("has no distance without a target", () => {
    expect(nilai(null)).toMatchObject({
      patokan: null,
      letak: null,
      jarak: null,
    });
  });
});

describe("saranToeic", () => {
  it("names the section and part with the most wrong answers", () => {
    expect(saranToeic(nilai(500).bagian)).toEqual({
      bagian: "reading",
      part: "Part 7",
      benar: 23,
      jumlah: 54,
    });
    expect(banyakSalah(barisNilai(nilai(500, "reading").bagian[0]))).toEqual({
      nama: "Part 7",
      jenis: "Teks ganda dan tiga",
    });
  });
  it("breaks a tie by the weakest part, and says nothing when all is right", () => {
    const n = (l: Jawaban, r: Jawaban) =>
      saranToeic(
        nilaiJawabanToeic(set, "penuh", { listening: l, reading: r }, null)
          .bagian,
      );
    const penuh = {
      l: { 1: 6, 2: 25, 3: 39, 4: 30 },
      r: { 5: 30, 6: 16, 7: 54 },
    };
    expect(
      n(
        jawabanDengan({ ...penuh.l, 3: 29 }),
        jawabanDengan({ ...penuh.r, 5: 25, 7: 49 }),
      ),
    ).toMatchObject({ bagian: "listening", part: "Part 3" });
    expect(n(jawabanDengan(penuh.l), jawabanDengan(penuh.r))).toBeNull();
  });
});

it("lists answered, empty and marked questions for Review", () => {
  const r = ringkasanReading(set, {
    jawaban: { 101: 0, 150: 2 },
    ditandai: [150, 108],
  });
  expect(r.terjawab).toEqual([101, 150]);
  expect(r.kosong).toHaveLength(98);
  expect(r.ditandai).toEqual([108, 150]);
  expect(ringkasanReading(set, { jawaban: {} }).ditandai).toEqual([]);
});

describe("hasil dan tujuan", () => {
  const catatan = (mulai: number, isi: Jawaban) => ({
    mulai,
    selesai: mulai + 100,
    ditutup: mulai + 90,
    terlihat: mulai,
    jawaban: isi,
    ditandai: [101],
  });
  const ujian: Ujian = {
    ...buatUjian(set.id, "penuh"),
    bagian: {
      listening: catatan(1000, jawaban.listening),
      reading: catatan(2000, jawaban.reading),
    },
  };
  const h = hasilDari(set, ujian)!;

  it("keeps the answers and the right counts, not the marks", () => {
    expect(h).toEqual({
      id: "contoh-toeic-2:penuh:1000",
      tes: "toeic",
      set: set.id,
      mode: "penuh",
      mulai: 1000,
      selesai: 2090,
      jawaban,
      benar: { listening: 62, reading: 54 },
    });
    expect(skorPenuh(h)).toEqual([465, 610]);
    expect(nilaiToeic(set, ujian, 500)!.letak).toBe("dalam");
  });
  it("is null while Reading is open", () => {
    const { listening } = ujian.bagian;
    expect(hasilDari(set, { ...ujian, bagian: { listening } })).toBeNull();
  });
  it("is a repeat after one of its sections", () => {
    const satu = { ...h, id: "a", mode: "reading" as const, mulai: 1 };
    expect(ulangan([satu, h], h)).toBe(true);
    expect(
      ulangan([satu, { ...h, mode: "listening" }], { ...h, mode: "listening" }),
    ).toBe(false);
  });
  it("has three goals, two with the learner's own number", () => {
    expect(TUJUAN_TOEIC.map((t) => [t.id, t.target])).toEqual([
      ["bumn", "isi"],
      ["kerja", "isi"],
      ["latihan", null],
    ]);
    const t = { id: "kerja", isi: 605, diubah: 1 };
    expect(tujuanAktif(t, TUJUAN_TOEIC)?.target).toBe(605);
    expect(tujuanAktif(t)).toBeNull();
  });
  it.each<[string, number | null]>([
    ["10", 10],
    ["990", 990],
    [" 505 ", 505],
    ["5", null],
    ["995", null],
    ["503", null],
    ["", null],
    ["-10", null],
    ["500.0", null],
  ])("reads the target %j as %j", (teks, n) => {
    expect(bacaTargetToeic(teks)).toBe(n);
  });
});
