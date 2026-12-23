import { describe, expect, it } from "vitest";

import { SET_KECIL_TOEIC } from "../contoh/set-contoh-toeic";
import { SET_PENUH_TOEIC } from "../contoh/set-penuh-toeic";
import { periksaSetToeic, soalKembarToeic } from "../periksa-toeic";
import { semuaSoalToeic } from "../soal-toeic";
import type { SetToeic } from "../toeic.types";
import { buatSetToeic } from "./buat-set-toeic";

/** Masalah yang muncul setelah satu hal dirusak. */
const rusak = (ubah: (s: SetToeic) => void) => {
  const s = buatSetToeic();
  ubah(s);
  return periksaSetToeic(s).join("\n");
};

describe("periksaSetToeic", () => {
  it("accepts a set with the shape of the real test", () => {
    expect(periksaSetToeic(buatSetToeic())).toEqual([]);
  });

  it.each<[string, (s: SetToeic) => void, string]>([
    ["sample times", (s) => (s.waktu = { reading: 9 }), "Waktu: set rilis"],
    ["a missing photo", (s) => s.part1.pop(), "Part 1: 5 soal, harus 6"],
    ["a missing response", (s) => s.part2.pop(), "Part 2: 24 soal, harus 25"],
    ["a missing talk", (s) => s.part3.pop(), "Part 3: 36 soal, harus 39"],
    ["a missing talk", (s) => s.part4.pop(), "Part 4: 27 soal, harus 30"],
    ["a missing sentence", (s) => s.part5.pop(), "Part 5: 29 soal, harus 30"],
    ["a missing text", (s) => s.part6.pop(), "Part 6: 12 soal, harus 16"],
    ["a missing group", (s) => s.part7.pop(), "Part 7: 49 soal, harus 54"],
    [
      "questions numbered from 1 in Reading",
      (s) => s.part5.forEach((q, i) => (q.no = i + 1)),
      "Part 5: nomor soal tidak urut",
    ],
    [
      "four options in Part 2",
      (s) => (s.part2[0].pilihan as string[]).push("four"),
      "Part 2 7: harus tiga pilihan",
    ],
    [
      "three options elsewhere",
      (s) => (s.part5[0].pilihan as string[]).pop(),
      "Part 5 101: harus empat pilihan",
    ],
    [
      "key D in Part 2",
      (s) => (s.part2[0].kunci = 3 as 0),
      "Part 2 7: kunci salah",
    ],
    [
      "two equal options",
      (s) => (s.part7[0].soal[0].pilihan[1] = "One "),
      "Part 7 147: harus empat pilihan",
    ],
    [
      "one answer letter used too often",
      (s) => s.part3.forEach((r) => r.soal.forEach((q) => (q.kunci = 0))),
      "Part 3: kunci A 100%, harus 15–35%",
    ],
    [
      "one answer letter used too often in Part 2",
      (s) => s.part2.slice(0, 15).forEach((q) => (q.kunci = 0)),
      "harus 25–42%",
    ],
    [
      "a distractor without a reason",
      (s) => (s.part2[0].kenapaSalah[2] = ""),
      "Part 2 7: alasan salah",
    ],
    [
      "no explanation",
      (s) => (s.part6[0].soal[0].bahas = ""),
      "Part 6 131: jenis/pembahasan kosong",
    ],
    [
      "a photo without a license",
      (s) => (s.part1[2].foto.lisensi = " "),
      "Part 1 3: foto harus lengkap",
    ],
    [
      "a photo without a source",
      (s) => (s.part1[2].foto.sumber = ""),
      "Part 1 3: foto harus lengkap",
    ],
    [
      "a graphic question without a graphic",
      (s) => delete s.part3[12].grafik,
      "Part 3 rekaman 13: 1 soal bergrafik, harus 0",
    ],
    [
      "a graphic nobody asks about",
      (s) => (s.part4[0].grafik = s.part4[9].grafik),
      "Part 4 rekaman 1: 0 soal bergrafik, harus 1",
    ],
    [
      "a graphic question with another kind",
      (s) => (s.part3[12].soal[1].jenis = "Rincian"),
      'Part 3 69: jenis "Grafik"',
    ],
    [
      "a table row that is too short",
      (s) =>
        (s.part3[12].grafik = [
          { tipe: "tabel", kolom: ["a", "b"], baris: [["1"]] },
        ]),
      "Part 3 rekaman 13, grafik: baris tabel",
    ],
    [
      "a repeated question in one talk",
      (s) => (s.part3[0].soal[1].tanya = "Question 0"),
      "Part 3 rekaman 1: pertanyaan kembar",
    ],
    [
      "one audio file for two questions",
      (s) => (s.part2[1].audio = s.part2[0].audio),
      "Audio r1.mp3: dipakai lebih dari sekali",
    ],
    [
      "a sentence without a gap",
      (s) => (s.part5[0].kalimat = "No gap."),
      "Part 5 101: harus ada satu ___",
    ],
    [
      "a text with three gaps",
      (s) => s.part6[1].teks.pop(),
      "Part 6 teks 2: 2 ___, harus 4",
    ],
    [
      "no sentence to choose",
      (s) => (s.part6[1].soal[3].tipe = "kata"),
      "Part 6 teks 2: 0 soal pilih kalimat",
    ],
    [
      "two sentences to choose",
      (s) => (s.part6[1].soal[0].tipe = "kalimat"),
      "Part 6 teks 2: 2 soal pilih kalimat",
    ],
    [
      "a double text among the single ones",
      (s) => s.part7[0].teks.push([{ tipe: "judul", teks: "Second" }]),
      "Part 7: 9 teks tunggal dengan 26 soal",
    ],
    [
      "single texts after the groups",
      (s) => s.part7.reverse(),
      "teks tunggal harus sebelum",
    ],
    [
      "four texts together",
      (s) =>
        s.part7[14].teks.push([{ tipe: "judul", teks: "Fourth text here" }]),
      "Part 7 kelompok 15: 4 teks, harus 1–3",
    ],
    [
      "a question that names a line",
      (s) => (s.part7[0].soal[0].tanya = 'The word "x" in paragraph 1, line 2'),
      "Part 7 147: menyebut nomor baris",
    ],
    [
      "the same sentence twice",
      (s) => (s.part5[1].kalimat = s.part5[0].kalimat),
      "Kembar:",
    ],
  ])("rejects %s", (_, ubah, pesan) => {
    expect(rusak(ubah)).toContain(pesan);
  });
});

describe("soalKembarToeic", () => {
  const [a, b] = [buatSetToeic("satu"), buatSetToeic("dua")];
  it("accepts two different sets", () => {
    expect(soalKembarToeic([a, b])).toEqual([]);
  });
  it.each<[string, (s: SetToeic) => void]>([
    ["photo", (s) => (s.part1[0].foto = a.part1[3].foto)],
    ["question and response", (s) => (s.part2[0].tanya = a.part2[5].tanya)],
    ["talk", (s) => (s.part4[0].naskah = a.part4[0].naskah)],
    ["sentence", (s) => (s.part5[0].kalimat = a.part5[0].kalimat)],
    ["text with gaps", (s) => (s.part6[0].teks = a.part6[0].teks)],
    ["one text of a group", (s) => (s.part7[14].teks[2] = a.part7[14].teks[2])],
  ])("finds the same %s in two sets", (_, ubah) => {
    const s = buatSetToeic("dua");
    ubah(s);
    expect(soalKembarToeic([a, s])).toHaveLength(1);
  });
});

describe("set contoh", () => {
  it("the small one has every kind of question", () => {
    const s = SET_KECIL_TOEIC;
    expect(new Set(semuaSoalToeic(s).map((x) => x.part)).size).toBe(7);
    expect(s.part3[0].grafik).toBeDefined();
    expect(s.part6[0].soal.map((q) => q.tipe)).toContain("kalimat");
    expect(s.part7.map((k) => k.teks.length)).toEqual([1, 2, 3]);
    const blok = [...s.part6, ...s.part7].flatMap((k) => k.teks.flat());
    expect(new Set(blok.map((b) => b.tipe)).size).toBe(6);
  });

  it("the full one only misses what a sample can't have", () => {
    const masalah = periksaSetToeic(SET_PENUH_TOEIC).filter(
      (m) => !/kembar|dipakai lebih|: kunci [A-D] /i.test(m),
    );
    expect(masalah).toEqual(["Waktu: set rilis harus memakai waktu asli"]);
    expect(semuaSoalToeic(SET_PENUH_TOEIC).map((s) => s.soal.no)).toEqual(
      Array.from({ length: 200 }, (_, i) => i + 1),
    );
  });
});
