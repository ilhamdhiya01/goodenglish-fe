import { describe, expect, it } from "vitest";

import {
  GRAFIK_CONTOH,
  SET_KECIL_IELTS,
  TULIS_BICARA,
} from "../contoh/set-contoh-ielts";
import type { HasilSimulasi } from "../data";
import type { Grafik } from "../ielts.types";
import { hitungKata } from "../ketik";
import { mintaSpeaking, mintaWriting, tugasHasil } from "../penilaian";
import { soalSpeaking } from "../soal-speaking";
import {
  angkaGrafik,
  letakNama,
  namaGrafikIelts,
  sumbuGrafik,
  teksGrafik,
} from "../soal-writing";
import type { Mode } from "../ujian";
import { buatSetIelts } from "./buat-set-ielts";

const garis = TULIS_BICARA.writingAcademic.task1.grafik;
const hasil = (x: Partial<HasilSimulasi> = {}): HasilSimulasi => ({
  id: "a",
  tes: "ielts",
  set: "x",
  mode: "penuh",
  versi: "academic",
  mulai: 1,
  selesai: 2,
  jawaban: {},
  benar: {},
  ...x,
});

it("counts words as the server does", () => {
  expect(hitungKata("")).toBe(0);
  expect(hitungKata("  one, two\n\n3 – four-five ... ")).toBe(4);
});

describe("chart", () => {
  it("becomes text the scorer can check", () => {
    expect(teksGrafik(garis)).toBe(
      [
        "Line graph, unit: %",
        "Year | Train | Bus",
        "1995 | 22 | 58",
        "2005 | 31 | 51",
        "2015 | 46 | 40",
        "2025 | 64 | 33",
      ].join("\n"),
    );
    expect(teksGrafik(GRAFIK_CONTOH.tabel.grafik)).toMatch(/^Table\nLine \|/);
  });
  it("writes years and thousands apart", () => {
    expect([1904, 9000, 12_500, 8.4].map((n) => angkaGrafik(n, ""))).toEqual([
      "1904",
      "9000",
      "12,500",
      "8.4",
    ]);
    expect(angkaGrafik(40, "%")).toBe("40%");
  });
  it("has a name for screen readers", () => {
    expect(namaGrafikIelts(garis)).toBe("Line graph: Train and Bus");
  });
  it.each<[number, number[]]>([
    [64, [0, 20, 40, 60, 80]],
    [100, [0, 25, 50, 75, 100]],
    [655, [0, 200, 400, 600, 800]],
    [0.3, [0, 0.1, 0.2, 0.3]],
    [0, [0, 1]],
  ])("has round axis steps up to %f", (maks, sumbu) => {
    expect(
      sumbuGrafik({ ...garis, seri: [{ nama: "a", nilai: [0, maks] }] }),
    ).toEqual(sumbu);
  });
  it("puts names at the lines only where they can't cover one", () => {
    const dua = (a: number[], b: number[]): Grafik => ({
      ...garis,
      seri: [
        { nama: "a", nilai: a },
        { nama: "b", nilai: b },
      ],
    });
    expect(letakNama(garis)).toEqual(["atas", "bawah"]);
    expect(letakNama(dua([5, 1], [2, 9]))).toEqual(["bawah", "atas"]);
    expect(letakNama(dua([9, 8], [2, 1]))).toBeNull();
    expect(letakNama(GRAFIK_CONTOH.garis.grafik)).toBeNull();
    expect(letakNama(GRAFIK_CONTOH.batang.grafik)).toBeNull();
  });
});

describe("Speaking questions", () => {
  it("run 1–15 with the time limit of their part", () => {
    const soal = soalSpeaking(buatSetIelts());
    expect(soal.map((s) => s.no)).toEqual(
      Array.from({ length: 15 }, (_, i) => i + 1),
    );
    expect(soal.map((s) => s.detik)).toEqual([
      ...Array(9).fill(30),
      120,
      ...Array(5).fill(60),
    ]);
    expect(soal[3]).toMatchObject({ part: 1, ke: 4, dari: 9 });
    expect(soal[10]).toMatchObject({ part: 3, ke: 1, dari: 5 });
  });
  it("give Part 2 the card, not the examiner's instructions", () => {
    expect(soalSpeaking(SET_KECIL_IELTS)[9].pertanyaan).toBe(
      "Describe a place in your town that you would show to a visitor.\nYou should say:\n- where it is\n- what people do there\n- how often you go\nand explain why you would choose this place.",
    );
  });
});

describe("requests to the scorer", () => {
  const set = SET_KECIL_IELTS;
  it.each<[Mode, string[]]>([
    ["penuh", ["writing-1", "writing-2", "speaking"]],
    ["writing", ["writing-1", "writing-2"]],
    ["speaking", ["speaking"]],
    ["reading", []],
  ])("in %s", (mode, tugas) => {
    expect(tugasHasil(hasil({ mode }))).toEqual(tugas);
  });
  it("aren't made for other tests", () => {
    expect(tugasHasil(hasil({ tes: "itp" }))).toEqual([]);
  });
  it("send the chart only for Academic Task 1", () => {
    const jawaban = { writing: { 1: "One.", 2: "Two." } };
    const a = hasil({ jawaban });
    const u = hasil({ jawaban, versi: "umum" });
    expect(mintaWriting(set, a, 1)).toMatchObject({
      tugas: "task1-academic",
      data: teksGrafik(garis),
      jawaban: "One.",
    });
    const surat = mintaWriting(set, u, 1);
    expect(surat).toMatchObject({ tugas: "task1-umum", jawaban: "One." });
    expect(surat).not.toHaveProperty("data");
    expect(surat.soal).toContain("- describe the item");
    expect(surat.soal).toContain("Begin your letter: Dear Mr. Hollis,");
    expect(mintaWriting(set, a, 2)).toMatchObject({
      tugas: "task2",
      jawaban: "Two.",
    });
    expect(mintaWriting(set, hasil(), 2).jawaban).toBe("");
  });
  it("send recordings by question number, and name the lost ones", () => {
    const b = new Blob(["x"]);
    const m = mintaSpeaking(
      set,
      hasil({ jawaban: { speaking: { 1: 12, 2: 7, 10: 90 } } }),
      new Map([
        [1, b],
        [10, b],
      ]),
    );
    expect(m.soal).toHaveLength(14);
    expect(m.soal.map((s) => s.detik).filter(Boolean)).toEqual([12, 90]);
    expect(m.soal[9]).toMatchObject({ part: 2, detik: 90 });
    expect(m.rekaman.map((r) => r.no)).toEqual([1, 10]);
    expect(m.hilang).toEqual([2]);
  });
});
