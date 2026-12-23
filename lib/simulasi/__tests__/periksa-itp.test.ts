import { describe, expect, it } from "vitest";

import { periksaSetItp, soalKembarItp } from "../periksa-itp";
import type { SetItp } from "../simulasi.types";

// Set tiruan: bentuknya benar, isinya bukan soal sungguhan.
const buatSet = (id = "x"): SetItp => {
  const dasar = (no: number) => ({
    no,
    kunci: ((no - 1) % 4) as 0 | 1 | 2 | 3,
    jenis: "Contoh",
    bahas: "Karena begitu.",
  });
  const pilihan = (): [string, string, string, string] => [
    "one",
    "two",
    "three",
    "four",
  ];
  let no = 0;
  const rekaman = (part: "A" | "B" | "C", jumlah: number) => ({
    part,
    audio: `${part}-${no + 1}.mp3`,
    naskah: [{ oleh: "Man", teks: `Talk ${id} ${no + 1}` }],
    soal: Array.from({ length: jumlah }, () => ({
      ...dasar(++no),
      tanya: "What does the man mean?",
      audio: `soal-${no}.mp3`,
      pilihan: pilihan(),
    })),
  });
  const listening = [
    ...Array.from({ length: 30 }, () => rekaman("A", 1)),
    rekaman("B", 4),
    rekaman("B", 3),
    rekaman("C", 4),
    rekaman("C", 5),
    rekaman("C", 4),
  ];
  let baca = 0;
  return {
    id,
    listening,
    structure: Array.from({ length: 40 }, (_, i) =>
      i < 15
        ? {
            ...dasar(i + 1),
            tipe: "rumpang" as const,
            kalimat: `Sentence ${id} ${i} ___ here.`,
            pilihan: pilihan(),
          }
        : {
            ...dasar(i + 1),
            tipe: "salah" as const,
            kalimat: `The [bees] ${id} ${i} [is] a [very] small [animal].`,
            betul: "are",
          },
    ),
    reading: Array.from({ length: 5 }, (_, b) => ({
      paragraf: Array.from({ length: 5 }, (_, p) =>
        Array.from({ length: 7 }, () => `text ${id} ${b} ${p} a b c d e f`),
      ),
      soal: Array.from({ length: 10 }, (_, s) => ({
        ...dasar(++baca),
        tanya: `Question ${s}?`,
        pilihan: pilihan(),
      })),
    })),
  };
};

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
