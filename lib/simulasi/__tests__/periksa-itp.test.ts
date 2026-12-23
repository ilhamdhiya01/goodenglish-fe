import { describe, expect, it } from "vitest";

import { periksaSetItp, soalKembarItp } from "../periksa-itp";
import type { SetItp } from "../simulasi.types";
import { buatSet } from "./buat-set";

/** Masalah yang muncul setelah satu hal dirusak. */
const rusak = (ubah: (s: SetItp) => void) => {
  const s = buatSet();
  ubah(s);
  return periksaSetItp(s).join("\n");
};

describe("periksaSetItp", () => {
  it("accepts a set with the shape of the real test", () => {
    expect(periksaSetItp(buatSet())).toEqual([]);
  });

  it.each<[string, (s: SetItp) => void, string]>([
    [
      "a missing recording",
      (s) => s.listening.pop(),
      "Listening: susunan rekaman",
    ],
    [
      "sample times",
      (s) => (s.waktu = { listening: 65, structure: 30, reading: 45 }),
      "Waktu: set rilis",
    ],
    [
      "a missing sentence",
      (s) => s.structure.pop(),
      "Structure: 39 soal, harus 40",
    ],
    ["a missing passage", (s) => s.reading.pop(), "Reading: 4 bacaan, harus 5"],
    [
      "a short passage",
      (s) => (s.reading[0].paragraf = [["Too short."]]),
      "Reading bacaan 1: 2 kata",
    ],
    [
      "a passage line too long for the desktop column",
      (s) => (s.reading[1].paragraf[0][1] = "x".repeat(61)),
      "Reading bacaan 2: baris 2 61 karakter",
    ],
    [
      "two equal options",
      (s) => (s.listening[0].soal[0].pilihan[1] = "One "),
      "Listening 1: harus empat pilihan",
    ],
    [
      "a sentence without a gap",
      (s) => (s.structure[0].kalimat = "No gap."),
      "Structure 1: harus ada satu ___",
    ],
    [
      "three marked parts",
      (s) => (s.structure[15].kalimat = "[A] [b] [c] d."),
      "Structure 16: harus ada empat",
    ],
    [
      "a wrong question number",
      (s) => (s.reading[0].soal[0].no = 9),
      "Reading: nomor soal tidak urut",
    ],
    [
      "one answer letter used too often",
      (s) => s.structure.forEach((q) => (q.kunci = 0)),
      "Structure: kunci A 100%",
    ],
    [
      "a missing explanation",
      (s) => (s.structure[3].bahas = ""),
      "Structure 4: jenis/pembahasan kosong",
    ],
    [
      "a distractor without a reason",
      (s) => (s.listening[0].soal[0].kenapaSalah[2] = ""),
      "Listening 1: alasan salah",
    ],
    [
      "a key that has a reason to be wrong",
      (s) => (s.reading[0].soal[0].kenapaSalah[0] = "Bukan itu."),
      "Reading 1: alasan salah",
    ],
    [
      "a repeated question in one passage",
      (s) => (s.reading[2].soal[1].tanya = "Question 0"),
      "Reading bacaan 3: pertanyaan kembar",
    ],
    [
      "a sentence used twice",
      (s) => (s.structure[1].kalimat = s.structure[0].kalimat),
      "Kembar:",
    ],
  ])("rejects %s", (_, ubah, pesan) => {
    expect(rusak(ubah)).toContain(pesan);
  });

  it("needs a phone version for a question that names a line", () => {
    const tanya = "The word “brace” in line 10 is closest in meaning to";
    const soal = (o: object) =>
      rusak((s) => Object.assign(s.reading[0].soal[0], o));

    expect(soal({ tanya })).toContain("menyebut baris tanpa versi HP");
    expect(soal({ tanya, tanyaHp: tanya })).toContain("masih menyebut baris");
    expect(
      soal({ tanya: tanya.replace("10", "99"), tanyaHp: "In paragraph 2" }),
    ).toContain("baris 99 tidak ada");
    expect(soal({ tanya, tanyaHp: "In paragraph 2" })).toBe("");
  });
});

describe("soalKembarItp", () => {
  it("finds the same question in two sets", () => {
    const [a, b] = [buatSet("satu"), buatSet("dua")];
    expect(soalKembarItp([a, b])).toEqual([]);
    b.listening[0].naskah = a.listening[0].naskah;
    expect(soalKembarItp([a, b])).toEqual(['Kembar: "talk satu 1"']);
  });
});
