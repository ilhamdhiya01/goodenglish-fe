import { describe, expect, it } from "vitest";

import {
  BENAR,
  BOLA_WAKTU,
  DUA_DENGAR,
  FORMULIR,
  INFORMASI,
  JUDUL,
  SET_KECIL_IELTS,
  TANYA_PENGUMUMAN,
} from "../contoh/set-contoh-ielts";
import type { TahapIelts } from "../jadwal-ielts";
import {
  judulNomor,
  kabarAudio,
  pakaiTombolHuruf,
  pecahPerintah,
  petunjukPart,
  ringkasPerintah,
  satuPerSatu,
  teksJawaban,
} from "../tampilan-ielts";

const tebal = (...a: Parameters<typeof pecahPerintah>) =>
  pecahPerintah(...a)
    .filter((p) => p.tebal)
    .map((p) => p.teks);

it("names one question or a range", () => {
  expect(judulNomor([16])).toBe("Question 16");
  expect(judulNomor([17, 18])).toBe("Questions 17–18");
});

it("tells what to do in a part", () => {
  const { listening, readingAcademic, readingUmum } = SET_KECIL_IELTS;
  expect(petunjukPart(listening[0])).toBe("Listen and answer questions 1–7.");
  expect(petunjukPart(readingAcademic[0])).toMatch(/^Read the text and/);
  expect(petunjukPart(readingUmum[0])).toMatch(/^Read the texts and/);
});

describe("pecahPerintah", () => {
  it.each([
    [
      "Write ONE WORD AND/OR A NUMBER for each answer.",
      "ONE WORD AND/OR A NUMBER",
    ],
    ["Choose ONE WORD ONLY from the text.", "ONE WORD ONLY"],
    ["Write NO MORE THAN TWO WORDS for each answer.", "NO MORE THAN TWO WORDS"],
    [
      "Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.",
      "NO MORE THAN THREE WORDS AND/OR A NUMBER",
    ],
  ])("bolds the whole limit in %s", (perintah, batas) => {
    expect(tebal(FORMULIR, perintah)).toEqual([batas]);
  });
  it("bolds TWO and the names of the choices, and loses no text", () => {
    expect(tebal(DUA_DENGAR, "Choose TWO letters, A–E.")).toEqual(["TWO"]);
    const teks = "Choose True if it agrees, False if not, or Not given.";
    expect(tebal(BENAR, teks)).toEqual(["True", "False", "Not given"]);
    expect(
      pecahPerintah(BENAR, teks)
        .map((p) => p.teks)
        .join(""),
    ).toBe(teks);
  });
});

it("uses letter buttons only for a few lettered paragraphs", () => {
  expect(pakaiTombolHuruf(INFORMASI, BOLA_WAKTU)).toBe(true);
  expect(
    pakaiTombolHuruf(INFORMASI, {
      ...BOLA_WAKTU,
      isi: ["a", "b", "c", "d", "e"],
    }),
  ).toBe(false);
  expect(pakaiTombolHuruf(JUDUL, BOLA_WAKTU)).toBe(false);
});

it("shows one question at a time on a phone only where it stands alone", () => {
  expect(satuPerSatu(BENAR)).toBe(true);
  expect(satuPerSatu(DUA_DENGAR)).toBe(true);
  expect(satuPerSatu(FORMULIR)).toBe(false);
  expect(satuPerSatu(JUDUL, BOLA_WAKTU)).toBe(false);
});

it("shortens the instruction and the answer for the phone panel", () => {
  expect(ringkasPerintah(BENAR)).toBe("True, False, Not given");
  expect(ringkasPerintah(JUDUL, BOLA_WAKTU)).toBe("");
  expect(teksJawaban(BENAR, 2)).toBe("Not given");
  expect(teksJawaban(JUDUL, 3)).toBe("iv");
  expect(teksJawaban(TANYA_PENGUMUMAN, 1)).toBe("B");
  expect(teksJawaban(FORMULIR, "garden")).toBe("garden");
  expect(teksJawaban(FORMULIR, undefined)).toBe("");
});

describe("kabarAudio", () => {
  const baca: TahapIelts = {
    jenis: "baca",
    part: 2,
    nomor: [15, 18],
    sisa: 21_000,
  };
  const periksa: TahapIelts = {
    jenis: "periksa",
    part: 1,
    nomor: [1, 10],
    sisa: 30_000,
    akhir: false,
  };
  it("says what is happening, and where when another part is open", () => {
    const putar: TahapIelts = {
      jenis: "putar",
      yang: "rekaman",
      part: 1,
      nomor: [1, 5],
    };
    expect(kabarAudio(putar, 1)).toEqual({ judul: "Playing, once only" });
    expect(kabarAudio(putar, 3).judul).toBe("Playing Part 1, once only");
    expect(kabarAudio(baca, 2)).toEqual({
      judul: "Read the questions",
      ket: "The recording starts in 0:21",
    });
    expect(kabarAudio(baca, 1).judul).toBe("Read questions 15–18");
  });
  it("counts down a check to the next part, or to the end", () => {
    expect(kabarAudio(periksa, 1)).toEqual({
      judul: "Check your answers",
      ket: "Part 2 starts in 0:30",
    });
    expect(kabarAudio(periksa, 2).judul).toBe("Check questions 1–10");
    expect(kabarAudio({ ...periksa, part: 4, akhir: true }, 1)).toEqual({
      judul: "Check your answers",
      ket: "Listening ends in 0:30",
    });
  });
});
