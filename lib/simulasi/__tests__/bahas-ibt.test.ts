import { describe, expect, it } from "vitest";

import {
  kalimatBahas,
  kunciBahasIbt,
  soalBahasIbt,
  type SoalBahasSusun,
} from "../bahas-ibt";
import { SET_KECIL_IBT } from "../contoh/set-contoh-ibt";
import type { HasilSimulasi, Jalur } from "../data";
import { namaKriteriaIbt } from "../tampilan-ibt";
import type { Mode } from "../ujian";

const hasil = (
  mode: Mode,
  jalur: Jalur,
  jawaban: HasilSimulasi["jawaban"] = {},
): HasilSimulasi => ({
  id: "x",
  tes: "ibt",
  set: SET_KECIL_IBT.id,
  mode,
  mulai: 1,
  selesai: 2,
  jalur: { reading: jalur, listening: jalur },
  jawaban,
  benar: {},
});
const letak = (h: HasilSimulasi) => [
  ...new Set(
    soalBahasIbt(SET_KECIL_IBT, h).map((s) => `${s.letak} ${s.tugas}`),
  ),
];

describe("soalBahasIbt", () => {
  it("has every task but the ones the AI grades, on the path that was taken", () => {
    const sulit = letak(hasil("penuh", "sulit"));
    expect(sulit).toContain("Reading, Modul 2 akademik");
    expect(sulit).toContain("Listening, Modul 2 kuliah");
    expect(sulit).not.toContain("Reading, Modul 2 harian");
    expect(sulit.at(-1)).toBe("Writing, Build a Sentence susun");
    const mudah = letak(hasil("penuh", "mudah"));
    expect(mudah).toContain("Reading, Modul 2 harian");
    expect(mudah).toContain("Listening, Modul 2 pengumuman");
    expect(mudah).not.toContain("Reading, Modul 2 akademik");
  });

  it("follows the mode, and scores Build a Sentence", () => {
    const s = soalBahasIbt(
      SET_KECIL_IBT,
      hasil("writing", "mudah", { writing: { 1: "01234", 2: "10" } }),
    );
    expect(s).toHaveLength(10);
    expect(s.slice(0, 3).map((x) => x.benar)).toEqual([true, false, false]);
    expect(kunciBahasIbt(s[0])).toBe("susunannya begitu");
    expect(soalBahasIbt(SET_KECIL_IBT, hasil("speaking", "mudah"))).toEqual([]);
  });
});

describe("kalimatBahas", () => {
  const susun = (jawab: string | undefined, benar = false): SoalBahasSusun => ({
    bagian: "writing",
    letak: "",
    no: 1,
    tugas: "susun",
    tanpaSkor: false,
    jawab,
    benar,
    soal: {
      no: 1,
      tanya: "",
      potongan: ["the coffee", "was good", "but", "the music", "was loud"],
      lain: [[3, 4, 2, 0, 1]],
      acak: [2, 1, 4, 3, 0],
      akhir: ".",
      bahas: "",
    },
  });
  const satu = "The coffee was good but the music was loud.";
  const dua = "The music was loud but the coffee was good.";

  it("shows the key and what the student built", () => {
    expect(kalimatBahas(susun("10234"))).toEqual({
      benar: satu,
      lain: [dua],
      salah: "Was good the coffee but the music was loud.",
      sisa: 0,
    });
  });
  it("shows an unfinished sentence without its full stop", () => {
    expect(kalimatBahas(susun("01"))).toMatchObject({
      salah: "The coffee was good …",
      sisa: 3,
    });
    expect(kalimatBahas(susun(undefined)).salah).toBeNull();
  });
  it("shows the student's own order when it is the other correct one", () => {
    expect(kalimatBahas(susun("34201", true))).toEqual({
      benar: dua,
      lain: [satu],
      salah: null,
      sisa: 0,
    });
  });
});

it("names the criteria, and tells what 'isi' means in Speaking", () => {
  expect(namaKriteriaIbt("isi", false)).toBe("Isi dan rincian");
  expect(namaKriteriaIbt("isi", true)).toBe("Isi jawaban wawancara");
});
