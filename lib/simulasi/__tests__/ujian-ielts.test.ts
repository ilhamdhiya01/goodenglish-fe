import { describe, expect, it } from "vitest";

import { LAMA_CONTOH_IELTS, SET_KECIL_IELTS } from "../contoh/set-contoh-ielts";
import { buatJadwalIelts } from "../jadwal-ielts";
import { PANJANG_KETIKAN, PANJANG_TULISAN } from "../ketik";
import { tambahSorotan } from "../sorotan";
import {
  bacaUjian,
  buatUjian,
  jawab,
  keadaan,
  type Mode,
  mulaiBagian,
  selesaikanBagian,
  ubahCoretan,
  ubahSorotan,
  type Ujian,
} from "../ujian";
import { buatSetIelts, lamaIelts } from "./buat-set-ielts";

const T = 1_800_000_000_000;
const s = (detik: number) => T + detik * 1000;
const set = SET_KECIL_IELTS;
const jadwal = buatJadwalIelts(set, LAMA_CONTOH_IELTS);
const akhirAudio = jadwal.bolehSelesai! / 1000;
const mulai = (mode: Mode) =>
  mulaiBagian(buatUjian(set.id, mode, "academic"), set, T, jadwal);
const reload = (u: Ujian) => bacaUjian(JSON.parse(JSON.stringify(u)));

describe("version", () => {
  it("is required, and kept after a reload", () => {
    expect(() => buatUjian(set.id, "penuh")).toThrow("versi");
    expect(reload(buatUjian(set.id, "penuh", "umum"))?.versi).toBe("umum");
    expect(bacaUjian({ set: set.id, mode: "penuh", bagian: {} })).toBeNull();
    expect(
      bacaUjian({ set: set.id, mode: "penuh", versi: "x", bagian: {} }),
    ).toBeNull();
  });
  it("doesn't exist in ITP and TOEIC", () => {
    expect(buatUjian("contoh-itp", "penuh", "umum")).toEqual({
      set: "contoh-itp",
      mode: "penuh",
      bagian: {},
    });
  });
  it("rejects a section IELTS doesn't have", () => {
    expect(
      bacaUjian({
        set: set.id,
        mode: "structure",
        versi: "academic",
        bagian: {},
      }),
    ).toBeNull();
  });
});

it("runs the four sections with breaks, and no time limit in Speaking", () => {
  const besar = buatSetIelts(set.id);
  const j = buatJadwalIelts(besar, lamaIelts(besar));
  const habis = j.langkah.at(-1)!.selesai;
  const baru = buatUjian(set.id, "penuh", "umum");
  expect(mulaiBagian(baru, besar, T)).toBe(baru);
  let u = mulaiBagian(baru, besar, T, j);
  expect(keadaan(u, T)).toMatchObject({ bagian: "listening", sisa: habis });
  expect(keadaan(u, T + habis)).toEqual({ status: "siap", bagian: "reading" });
  u = mulaiBagian(u, besar, s(9000));
  expect(keadaan(u, s(9000))).toMatchObject({
    bagian: "reading",
    sisa: 3_600_000,
  });
  u = selesaikanBagian(u, "reading", s(9010));
  expect(keadaan(u, s(9010))).toEqual({ status: "siap", bagian: "writing" });
  u = mulaiBagian(u, besar, s(9020));
  expect(keadaan(u, s(9020))).toMatchObject({
    bagian: "writing",
    sisa: 3_600_000,
  });
  // Waktunya habis dengan sendirinya.
  expect(keadaan(u, s(12_620))).toEqual({ status: "siap", bagian: "speaking" });
  u = mulaiBagian(u, besar, s(13_000));
  expect(reload(u)).toEqual(u);
  expect(keadaan(u, s(9e7))).toMatchObject({
    status: "berjalan",
    bagian: "speaking",
  });
  u = selesaikanBagian(u, "speaking", s(9e7));
  expect(keadaan(u, s(9e7))).toEqual({ status: "selesai" });
});

it("still reads an exam started when IELTS had two sections", () => {
  const c = { mulai: T, selesai: s(9), ditutup: s(9), terlihat: T };
  const lama = {
    set: set.id,
    mode: "penuh",
    versi: "umum",
    bagian: {
      listening: { ...c, jawaban: { 1: "a" } },
      reading: { ...c, jawaban: { 1: 2 } },
    },
  };
  expect(bacaUjian(lama)).toEqual(lama);
  expect(keadaan(bacaUjian(lama)!, s(20))).toEqual({
    status: "siap",
    bagian: "writing",
  });
});

describe("Writing", () => {
  it("keeps both texts as typed, until the time is up", () => {
    let u = mulai("writing");
    u = jawab(u, "writing", 1, "Dear Sam,\n\nHi ", s(1));
    u = jawab(u, "writing", 2, "x".repeat(20_000), s(2));
    expect(u.bagian.writing!.jawaban[1]).toBe("Dear Sam,\n\nHi ");
    expect(u.bagian.writing!.jawaban[2]).toHaveLength(PANJANG_TULISAN);
    expect(reload(u)).toEqual(u);
    const habis = jawab(u, "writing", 1, "late", s(180));
    expect(habis.bagian.writing).toMatchObject({
      ditutup: s(180),
      jawaban: { 1: "Dear Sam,\n\nHi " },
    });
  });
});

describe("Speaking", () => {
  it("remembers which questions are recorded, and the notes", () => {
    let u = mulai("speaking");
    u = jawab(u, "speaking", 1, 12, s(1));
    u = ubahCoretan(u, "harbour\nmarket");
    expect(reload(u)!.bagian.speaking).toMatchObject({
      jawaban: { 1: 12 },
      coretan: "harbour\nmarket",
    });
    expect(jawab(u, "speaking", 2, "text", s(2)).bagian).toEqual(u.bagian);
    expect(jawab(u, "speaking", 2, 999, s(2)).bagian).toEqual(u.bagian);
  });
  it("has notes only while it runs", () => {
    const u = mulai("reading");
    expect(ubahCoretan(u, "x")).toBe(u);
  });
});

describe("Listening", () => {
  it("takes and changes any answer until the time is up", () => {
    let u = mulai("listening");
    u = jawab(u, "listening", 18, "fog", s(1), jadwal);
    u = jawab(u, "listening", 1, "gardn", s(60), jadwal);
    u = jawab(u, "listening", 1, "garden", s(akhirAudio + 19), jadwal);
    expect(u.bagian.listening!.jawaban).toEqual({ 1: "garden", 18: "fog" });
    u = jawab(u, "listening", 1, "late", s(akhirAudio + 20), jadwal);
    expect(u.bagian.listening).toMatchObject({
      ditutup: s(akhirAudio + 20),
      jawaban: { 1: "garden", 18: "fog" },
    });
  });
  it("ends early only after the last recording", () => {
    const u = mulai("listening");
    const coba = (detik: number, j: typeof jadwal | null = jadwal) =>
      selesaikanBagian(u, "listening", s(detik), j).bagian.listening!.ditutup;
    expect(coba(akhirAudio - 0.1)).toBeNull();
    expect(coba(akhirAudio)).toBe(s(akhirAudio));
    expect(coba(akhirAudio + 5, null)).toBeNull();
  });
});

describe("answers", () => {
  const isi = (...isian: (number | string | null)[]) =>
    isian.reduce<Ujian>(
      (u, x) => jawab(u, "reading", 1, x, s(1)),
      mulai("reading"),
    ).bagian.reading!.jawaban;
  it("are a choice or typed text; clearing one makes it unanswered", () => {
    expect(isi(9)).toEqual({ 1: 9 });
    expect(isi("mast ")).toEqual({ 1: "mast " });
    expect(isi(9, null)).toEqual({});
    expect(isi("mast", "")).toEqual({});
    expect(isi("mast", "  ")).toEqual({});
  });
  it("are cut when far too long", () => {
    expect(isi("x".repeat(100_000))[1]).toHaveLength(PANJANG_KETIKAN);
  });
  it("survive storage; a broken one doesn't lose the others", () => {
    const u = jawab(mulai("reading"), "reading", 1, "mast", s(1));
    expect(reload(u)).toEqual(u);
    const baca = (jawaban: unknown) =>
      bacaUjian({
        ...u,
        bagian: { reading: { ...u.bagian.reading, jawaban } },
      })!.bagian.reading!.jawaban;
    expect(
      baca({
        1: "mast",
        2: 7,
        3: "y".repeat(5000),
        4: { a: 1 },
        5: -1,
        6: 1.5,
        7: null,
        8: "\u0000",
        x: "z",
      }),
    ).toEqual({ 1: "mast", 2: 7, 3: "y".repeat(PANJANG_KETIKAN) });
  });
  it("stay 0–3 in ITP and TOEIC", () => {
    const lama = {
      set: "contoh-toeic",
      mode: "reading",
      bagian: {
        reading: {
          mulai: T,
          selesai: s(60),
          ditutup: null,
          terlihat: T,
          jawaban: { 9: 3, 10: 4, 11: "A" },
          ditandai: [9],
        },
      },
    };
    const u = bacaUjian(lama)!;
    expect(u).toEqual({
      ...lama,
      bagian: { reading: { ...lama.bagian.reading, jawaban: { 9: 3 } } },
    });
    expect(
      jawab(u, "reading", 9, "text", s(1)).bagian.reading!.jawaban,
    ).toEqual({});
  });
});

describe("highlights", () => {
  const tambah = (u: Ujian, detik = 1) =>
    ubahSorotan(
      u,
      "2:0",
      (d) => tambahSorotan(d, { mulai: 3, akhir: 9, catatan: "cek" }),
      s(detik),
    );
  it("are kept per text, next to the answers", () => {
    const u = jawab(tambah(mulai("reading")), "reading", 1, 2, s(2));
    expect(u.bagian.reading).toMatchObject({
      jawaban: { 1: 2 },
      sorotan: { "2:0": [{ mulai: 3, akhir: 9, catatan: "cek" }] },
    });
    expect(reload(u)).toEqual(u);
  });
  it("are refused in Listening, after the time, and in other tests", () => {
    const l = mulai("listening");
    expect(tambah(l)).toBe(l);
    expect(tambah(mulai("reading"), 999).bagian.reading!.sorotan).toBe(
      undefined,
    );
  });
  it("don't take the answers with them when broken", () => {
    const u = jawab(mulai("reading"), "reading", 1, 2, s(1));
    const baca = (sorotan: unknown) =>
      bacaUjian({
        ...u,
        bagian: { reading: { ...u.bagian.reading, sorotan } },
      })!.bagian.reading!;
    expect(baca("rusak")).toEqual(u.bagian.reading);
    expect(baca({ "1:0": 3 })).toEqual({ ...u.bagian.reading, sorotan: {} });
  });
});
