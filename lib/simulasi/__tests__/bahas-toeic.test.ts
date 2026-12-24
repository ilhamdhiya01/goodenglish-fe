import { describe, expect, it } from "vitest";

import { salah } from "../bahas-itp";
import { soalBahasToeic } from "../bahas-toeic";
import { SET_KECIL_TOEIC } from "../contoh/set-contoh-toeic";
import type { HasilSimulasi } from "../data";
import { isiBlok, PART_TOEIC, semuaSoalToeic } from "../soal-toeic";
import { INFO_TES } from "../tes";
import type { Mode } from "../ujian";

const hasil = (mode: Mode): HasilSimulasi => ({
  id: "x",
  tes: "toeic",
  set: SET_KECIL_TOEIC.id,
  mode,
  mulai: 1,
  selesai: 2,
  jawaban: { listening: { 1: 2, 2: 0 }, reading: { 101: 1, 104: 0 } },
  benar: {},
});
const nomor = (mode: Mode) =>
  soalBahasToeic(SET_KECIL_TOEIC, hasil(mode)).map((s) => s.soal.no);

describe("soalBahasToeic", () => {
  it("lists the questions in exam order, only of the sections taken", () => {
    const semua = semuaSoalToeic(SET_KECIL_TOEIC).map((s) => s.soal.no);
    expect(nomor("penuh")).toEqual(semua);
    expect(nomor("listening")).toEqual(semua.filter((n) => n < 101));
    expect(nomor("reading")).toEqual(semua.filter((n) => n > 100));
  });

  it("carries the answer and place; empty counts as wrong", () => {
    const soal = soalBahasToeic(SET_KECIL_TOEIC, hasil("penuh"));
    const ke = (no: number) => soal.find((s) => s.soal.no === no)!;
    expect(ke(1)).toMatchObject({ letak: "Listening, Part 1", jawab: 2 });
    expect(ke(104)).toMatchObject({ letak: "Reading, Part 6", jawab: 0 });
    expect([1, 2, 3, 101, 104].map((n) => salah(ke(n)))).toEqual([
      false,
      true,
      true,
      false,
      true,
    ]);
  });

  it("numbers the blanks of Part 6", () => {
    const s = soalBahasToeic(SET_KECIL_TOEIC, hasil("reading")).find(
      (x) => x.part === 6,
    )!;
    const teks = s.part === 6 ? isiBlok(s.teks).join(" ") : "";
    expect(teks.match(/___\d+___/g)).toEqual([
      "___103___",
      "___104___",
      "___105___",
      "___106___",
    ]);
  });
});

it("shows the real size of a TOEIC set outside the exam", () => {
  const jumlah = (bagian: string) =>
    Object.values(PART_TOEIC)
      .filter((p) => p.bagian === bagian)
      .reduce((n, p) => n + p.jumlah, 0);
  expect(INFO_TES.toeic.bagian.map((b) => [b.id, b.soal, b.menit])).toEqual([
    ["listening", jumlah("listening"), 45],
    ["reading", jumlah("reading"), 75],
  ]);
});
