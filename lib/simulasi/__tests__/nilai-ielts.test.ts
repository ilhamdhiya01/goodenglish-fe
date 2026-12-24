import { describe, expect, it } from "vitest";

import { TUJUAN_IELTS, TUJUAN_ITP } from "@/const/simulasi-tujuan.constant";

import {
  DUA_DENGAR,
  FORMULIR,
  INFORMASI,
  JUDUL,
  PENGUMUMAN,
  SET_KECIL_IELTS,
} from "../contoh/set-contoh-ielts";
import { SET_PENUH_IELTS } from "../contoh/set-penuh-ielts";
import { SET_IELTS } from "../daftar-set";
import {
  bacaData,
  type HasilSimulasi,
  type NilaiAi,
  type Versi,
} from "../data";
import {
  hasilDari,
  hasilTerakhir,
  skorPenuh,
  tujuanAktif,
  ulangan,
} from "../hasil";
import type { BagianIelts, KelompokIelts, SetIelts } from "../ielts.types";
import {
  bandAi,
  type NilaiAiUjian,
  nilaiBagianIelts,
  nilaiJawabanIelts,
} from "../nilai-ielts";
import { banyakSalah, barisNilai } from "../saran-itp";
import { BAND_AI_TERUJI } from "../skor-ielts";
import {
  daftarPilihan,
  ketukDua,
  nilaiKelompok,
  partIelts,
  perintahKelompok,
  tandaPilihan,
} from "../soal-ielts";
import { INFO_TES, SEMUA_TES } from "../tes";
import {
  buatUjian,
  type CatatanBagian,
  type Jawaban,
  type Mode,
  type Ujian,
} from "../ujian";

const T = 1_800_000_000_000;
const kunci = (k: KelompokIelts): Jawaban => {
  if (k.bentuk === "dua")
    return { [k.no[0]]: k.kunci[0], [k.no[1]]: k.kunci[1] };
  if (k.bentuk === "isian")
    return Object.fromEntries(k.soal.map((s) => [s.no, s.jawaban[0]]));
  return Object.fromEntries(k.soal.map((s) => [s.no, s.kunci]));
};
/** Semua soal benar, kecuali yang disebut. */
const semua = (
  set: SetIelts,
  versi: Versi,
  bagian: BagianIelts,
  salah: (no: number) => boolean = () => false,
): Jawaban =>
  Object.fromEntries(
    partIelts(set, versi, bagian)
      .flatMap((p) => p.kelompok)
      .flatMap((k) => Object.entries(kunci(k)))
      .map(([no, j]) => [no, salah(+no) ? "salah" : j]),
  );

describe("nilaiKelompok", () => {
  const dua = (a?: number, b?: number) =>
    nilaiKelompok(DUA_DENGAR, { 12: a, 13: b }).map((n) => n.benar);
  it("gives one mark per right letter, in any order", () => {
    expect(dua(0, 3)).toEqual([true, true]);
    expect(dua(3, 0)).toEqual([true, true]);
    expect(dua(3, 1)).toEqual([true, false]);
    expect(dua(1, 3)).toEqual([false, true]);
    expect(dua(undefined, 0)).toEqual([false, true]);
    expect(dua()).toEqual([false, false]);
  });
  it("counts the same letter once", () => {
    expect(dua(3, 3)).toEqual([true, false]);
  });

  it("marks typed answers with their limit and printed symbol", () => {
    const j = { 1: "garden", 2: "14 june", 3: "about 45", 4: 0, 5: "£1200" };
    expect(nilaiKelompok(FORMULIR, j).map((n) => n.benar)).toEqual([
      true,
      true,
      false,
      false,
      true,
    ]);
  });

  it("doesn't mistake typed text for a choice", () => {
    expect(nilaiKelompok(JUDUL, { 1: "0", 2: 1 }).map((n) => n.benar)).toEqual([
      false,
      true,
      false,
    ]);
  });
});

it("picks two letters: a second tap clears, a third letter waits", () => {
  const no: [number, number] = [12, 13];
  expect(ketukDua(no, {}, 4)).toEqual({ no: 12, isi: 4 });
  expect(ketukDua(no, { 12: 4 }, 1)).toEqual({ no: 13, isi: 1 });
  expect(ketukDua(no, { 13: 1 }, 4)).toEqual({ no: 12, isi: 4 });
  expect(ketukDua(no, { 12: 4, 13: 1 }, 4)).toEqual({ no: 12, isi: null });
  expect(ketukDua(no, { 12: 4, 13: 1 }, 2)).toBeNull();
});

it("writes the word limit from the data that marks it", () => {
  expect(perintahKelompok(FORMULIR, "listening")).toBe(
    "Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.",
  );
  expect(perintahKelompok(FORMULIR, "reading")).toBe(
    "Complete the form. Choose ONE WORD AND/OR A NUMBER from the text for each answer.",
  );
  expect(perintahKelompok(JUDUL, "reading")).toBe(JUDUL.perintah);
});

it("numbers headings i, ii, iii and other lists A, B, C", () => {
  expect(tandaPilihan(JUDUL, 3)).toBe("iv");
  expect(tandaPilihan(INFORMASI, 3)).toBe("D");
  expect(daftarPilihan(INFORMASI, PENGUMUMAN)).toEqual(["", "", ""]);
  expect(daftarPilihan(JUDUL)).toHaveLength(5);
});

describe("nilaiBagianIelts", () => {
  it.each(["academic", "umum"] as const)(
    "accepts every key of the small set, %s",
    (versi) => {
      for (const b of ["listening", "reading"] as const) {
        const n = nilaiBagianIelts(
          SET_KECIL_IELTS,
          versi,
          b,
          semua(SET_KECIL_IELTS, versi, b),
        );
        expect(n.benar).toBe(n.jumlah);
        expect(n.kosong).toBe(0);
      }
    },
  );

  it("splits the results as in the mock", () => {
    const baris = (b: BagianIelts) =>
      barisNilai(nilaiBagianIelts(SET_PENUH_IELTS, "academic", b, {})).map(
        (x) => [
          x.nama,
          x.jumlah,
          Object.fromEntries(x.rinci.map((r) => [r.nama, r.jumlah])),
        ],
      );
    expect(baris("listening")).toEqual([
      ["Isian", 22, { Formulir: 10, Catatan: 12 }],
      ["Mencocokkan", 8, { Denah: 4, Pernyataan: 4 }],
      ["Pilihan ganda", 10, { "Satu jawaban": 8, "Dua jawaban": 2 }],
    ]);
    expect(baris("reading")).toEqual([
      ["Mencocokkan", 16, { Judul: 7, Informasi: 9 }],
      ["Isian", 14, { Kalimat: 8, Ringkasan: 6 }],
      ["True/False/Not Given", 10, { True: 3, False: 4, "Not given": 3 }],
    ]);
  });

  it("counts blanks, and names the weakest type", () => {
    const j = semua(SET_PENUH_IELTS, "academic", "reading", (no) => no <= 3);
    delete j[40];
    const n = nilaiBagianIelts(SET_PENUH_IELTS, "academic", "reading", j);
    expect(n).toMatchObject({ benar: 36, kosong: 1, jumlah: 40 });
    expect(banyakSalah(barisNilai(n))).toEqual({
      nama: "Mencocokkan",
      jenis: "Judul",
    });
  });
});

describe("nilaiJawabanIelts", () => {
  const jawaban = {
    listening: semua(SET_PENUH_IELTS, "academic", "listening", (n) => n > 29),
    reading: semua(SET_PENUH_IELTS, "academic", "reading", (n) => n > 26),
  };
  const nilai = (mode: Mode, target: number | null, tiapBagian?: boolean) =>
    nilaiJawabanIelts(SET_PENUH_IELTS, "academic", mode, jawaban, {
      target,
      tiapBagian,
    });
  it("has a band per section, and no total until Writing and Speaking", () => {
    const n = nilai("penuh", 6.5);
    expect(n.skor).toBeNull();
    expect(n.bagian.map((b) => [b.benar, b.skor, b.letak])).toEqual([
      [29, [6.5, 7], null],
      [26, [6, 6.5], null],
    ]);
  });
  it("compares each section when the goal asks for it", () => {
    const letak = (t: number) =>
      nilai("penuh", t, true).bagian.map((b) => b.letak);
    expect(letak(6)).toEqual(["bawah", "bawah"]);
    expect(letak(6.5)).toEqual(["bawah", "dalam"]);
    expect(letak(7)).toEqual(["dalam", "atas"]);
  });
  it("compares a single section with the target itself", () => {
    const n = nilai("reading", 6.5);
    expect(n.skor).toEqual([6, 6.5]);
    expect(n.bagian[0].letak).toBe("dalam");
    expect(nilai("reading", null).bagian[0].letak).toBeNull();
  });
});

describe("Writing and Speaking bands", () => {
  const nilai = (band: number): NilaiAi => ({
    band,
    kriteria: [{ id: "grammar", band, catatan: "x" }],
    contoh: null,
    dinilai: 1,
  });
  const lengkap = {
    "writing-1": nilai(5),
    "writing-2": nilai(6.5),
    speaking: nilai(6.25),
  };
  const penuh = (ai: NilaiAiUjian, teruji?: boolean) =>
    nilaiJawabanIelts(
      SET_PENUH_IELTS,
      "academic",
      "penuh",
      {
        listening: semua(
          SET_PENUH_IELTS,
          "academic",
          "listening",
          (n) => n > 29,
        ),
        reading: semua(SET_PENUH_IELTS, "academic", "reading", (n) => n > 26),
      },
      { target: 6.5, tiapBagian: true },
      ai,
      teruji,
    );

  it("stay hidden until the scorer has passed its test, comments aside", () => {
    expect(BAND_AI_TERUJI).toBe(false);
    const n = penuh(lengkap);
    expect(n.skor).toBeNull();
    expect(n.ai).toEqual([
      { bagian: "writing", skor: null, letak: null },
      { bagian: "speaking", skor: null, letak: null },
    ]);
    expect(n.bagian.map((b) => b.skor)).toEqual([
      [6.5, 7],
      [6, 6.5],
    ]);
  });
  it("then count Task 2 twice, and join the total", () => {
    const n = penuh(lengkap, true);
    // (5 + 2 × 6,5) / 3 = 6 → 5,5–6; 6,25 → 6–6,5
    expect(n.ai.map((b) => [b.skor, b.letak])).toEqual([
      [[5.5, 6], "atas"],
      [[6, 6.5], "dalam"],
    ]);
    // 24 / 4 = 6; 26 / 4 = 6,5
    expect(n.skor).toEqual([6, 6.5]);
  });
  it("wait for both tasks, and for every section", () => {
    const { speaking, ...tulis } = lengkap;
    expect(bandAi("writing", { "writing-1": nilai(5) }, true)).toBeNull();
    expect(penuh(tulis, true).skor).toBeNull();
    expect(penuh({ speaking }, true).skor).toBeNull();
    expect(bandAi("speaking", { speaking: nilai(0) }, true)).toEqual([0, 0]);
  });
  it("are the score of a single-section test", () => {
    const n = (teruji: boolean) =>
      nilaiJawabanIelts(
        SET_PENUH_IELTS,
        "umum",
        "speaking",
        {},
        { target: 6 },
        lengkap,
        teruji,
      );
    expect(n(true)).toMatchObject({ bagian: [], skor: [6, 6.5] });
    expect(n(true).ai[0].letak).toBe("bawah");
    expect(n(false).skor).toBeNull();
  });
  it("give a saved result the same total", () => {
    const h: HasilSimulasi = {
      id: "a",
      tes: "ielts",
      set: "a",
      mode: "penuh",
      versi: "academic",
      mulai: 1,
      selesai: 2,
      jawaban: {},
      benar: { listening: 29, reading: 26 },
    };
    expect(skorPenuh(h, lengkap)).toBeNull();
    expect(skorPenuh(h, lengkap, true)).toEqual([6, 6.5]);
    expect(skorPenuh(h, {}, true)).toBeNull();
  });
});

describe("results", () => {
  const catatan = (mulai: number, jawaban: Jawaban): CatatanBagian => ({
    mulai,
    selesai: mulai + 1000,
    ditutup: mulai + 900,
    terlihat: mulai,
    jawaban,
    sorotan: { "1:0": [{ mulai: 0, akhir: 3 }] },
  });
  const ujian: Ujian = {
    ...buatUjian("contoh-ielts", "penuh", "umum"),
    bagian: {
      listening: catatan(T, { 1: "garden", 6: 0 }),
      reading: catatan(T + 5000, { 1: 1, 5: "ticket" }),
      writing: catatan(T + 7000, { 1: "Dear Sam," }),
      speaking: { ...catatan(T + 9000, { 1: 12, 2: 30 }), coretan: "old" },
    },
  };
  it("keep the version and both kinds of answers, not the highlights", () => {
    const h = hasilDari(SET_KECIL_IELTS, ujian)!;
    expect(h).toEqual({
      id: `contoh-ielts:penuh:${T}`,
      tes: "ielts",
      set: "contoh-ielts",
      mode: "penuh",
      versi: "umum",
      mulai: T,
      selesai: T + 9900,
      jawaban: {
        listening: { 1: "garden", 6: 0 },
        reading: { 1: 1, 5: "ticket" },
        writing: { 1: "Dear Sam," },
        speaking: { 1: 12, 2: 30 },
      },
      benar: { listening: 2, reading: 2 },
    });
    expect(skorPenuh(h)).toBeNull();
    const simpan = JSON.parse(JSON.stringify({ hasil: [h], tujuan: {} }));
    expect(bacaData(simpan).hasil).toEqual([h]);
    // Tanpa versi tidak bisa dinilai.
    delete simpan.hasil[0].versi;
    expect(bacaData(simpan).hasil).toEqual([]);
  });

  const h = (mode: Mode, versi: Versi, mulai: number): HasilSimulasi => ({
    id: `a:${mode}:${mulai}`,
    tes: "ielts",
    set: "a",
    mode,
    versi,
    mulai,
    selesai: mulai + 1,
    jawaban: {},
    benar: {},
  });
  it("count as done per version", () => {
    const daftar = [h("penuh", "academic", 1), h("penuh", "umum", 2)];
    expect(hasilTerakhir(daftar, "a", "penuh", "academic")!.mulai).toBe(1);
    expect(
      hasilTerakhir(daftar.slice(1), "a", "penuh", "academic"),
    ).toBeUndefined();
  });
  it.each<[string, Mode, Mode, boolean]>([
    ["Listening again", "listening", "listening", true],
    ["Reading of the other version", "reading", "reading", false],
    ["a full test after the other one's Listening", "listening", "penuh", true],
    ["a full test after the other one's Reading", "reading", "penuh", false],
    ["Reading after the other full test", "penuh", "reading", false],
    ["a full test after the other full test", "penuh", "penuh", true],
  ])("across versions, repeat: %s", (_, dulu, lalu, hasil) => {
    const [x, y] = [h(dulu, "academic", 1), h(lalu, "umum", 2)];
    expect(ulangan([x, y], y)).toBe(hasil);
  });
  it("within one version, Reading is a repeat", () => {
    const [x, y] = [h("reading", "umum", 1), h("reading", "umum", 2)];
    expect(ulangan([x, y], y)).toBe(true);
  });
});

describe("goals", () => {
  const t = (id: string, versi?: Versi) =>
    tujuanAktif({ id, isi: null, versi, diubah: 1 }, TUJUAN_IELTS);
  it("fix the version, or leave the choice", () => {
    expect(t("s2-luar-negeri")).toEqual({
      label: "S2 luar negeri",
      target: 6.5,
      versi: "academic",
    });
    // Versi lama dari tujuan yang membolehkan keduanya tidak terbawa.
    expect(t("s2-luar-negeri", "umum")?.versi).toBe("academic");
    expect(t("visa-australia")).toMatchObject({
      target: 6,
      tiapBagian: true,
      versi: "academic",
    });
    expect(t("visa-australia", "umum")?.versi).toBe("umum");
    expect(t("kanada")).toMatchObject({
      target: 6,
      tiapBagian: true,
      versi: "umum",
    });
    expect(t("latihan", "umum")).toMatchObject({ target: null, versi: "umum" });
  });
  it("of other tests have no version", () => {
    expect(
      tujuanAktif({ id: "s2-dalam-negeri", isi: null, diubah: 1 }, TUJUAN_ITP),
    ).toEqual({ label: "Beasiswa S2 dalam negeri", target: 500 });
  });
});

it("is in the app, with the size and time of the real test", () => {
  expect(SET_IELTS.map((s) => s.id)).toEqual(["ielts-1", "ielts-2", "ielts-3"]);
  expect(SEMUA_TES).toContain("ielts");
  expect(INFO_TES.ielts.bagian.map((b) => [b.id, b.soal, b.menit])).toEqual([
    ["listening", 40, 32],
    ["reading", 40, 60],
    ["writing", 2, 60],
    ["speaking", 3, 14],
  ]);
});
