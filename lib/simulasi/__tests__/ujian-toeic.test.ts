import { describe, expect, it } from "vitest";

import { LAMA_CONTOH_TOEIC, SET_KECIL_TOEIC } from "../contoh/set-contoh-toeic";
import { SET_PENUH_TOEIC } from "../contoh/set-penuh-toeic";
import { buatJadwalToeic } from "../jadwal-toeic";
import {
  bacaUjian,
  buatUjian,
  jawab,
  keadaan,
  type Mode,
  mulaiBagian,
  selesaikanBagian,
  tandai,
  type Ujian,
} from "../ujian";

const T = 1_800_000_000_000;
const s = (detik: number) => T + detik * 1000;
const set = SET_KECIL_TOEIC;
const jadwal = buatJadwalToeic(set, LAMA_CONTOH_TOEIC);
const mulai = (mode: Mode) =>
  mulaiBagian(buatUjian(set.id, mode), set, T, jadwal);
const reload = (u: Ujian) => bacaUjian(JSON.parse(JSON.stringify(u)));

it("runs listening, then reading, with an untimed break", () => {
  let u = mulai("penuh");
  expect(keadaan(u, T)).toEqual({
    status: "berjalan",
    bagian: "listening",
    sisa: 99_000,
  });
  expect(keadaan(u, s(99))).toEqual({ status: "siap", bagian: "reading" });
  u = mulaiBagian(u, set, s(4000));
  expect(keadaan(u, s(4000))).toMatchObject({
    bagian: "reading",
    sisa: 60_000,
  });
  u = selesaikanBagian(u, "reading", s(4010));
  expect(keadaan(u, s(4010))).toEqual({ status: "selesai" });
  expect(reload(u)).toEqual(u);
});

it("gives Reading 75 minutes in a full-size set", () => {
  const penuh = buatUjian(SET_PENUH_TOEIC.id, "reading");
  const c = mulaiBagian(penuh, SET_PENUH_TOEIC, T).bagian.reading!;
  expect((c.selesai - T) / 60_000).toBe(75);
});

it("doesn't start Listening without its schedule, or end it early", () => {
  const baru = buatUjian(set.id, "penuh");
  expect(mulaiBagian(baru, set, T)).toBe(baru);
  const u = mulai("listening");
  expect(selesaikanBagian(u, "listening", s(5))).toBe(u);
});

it("takes Listening answers only while their question is open", () => {
  const u = mulai("listening");
  const isi = (no: number, detik: number) =>
    jawab(u, "listening", no, 1, s(detik), jadwal).bagian.listening!.jawaban;
  expect(isi(1, 6)).toEqual({ 1: 1 });
  expect(isi(1, 10)).toEqual({});
  expect(isi(5, 22)).toEqual({ 5: 1 });
  expect(isi(3, 37)).toEqual({});
});

describe("tandai", () => {
  const u = tandai(mulai("reading"), "reading", 108, true, s(1));
  it("marks and unmarks, answered or not", () => {
    expect(u.bagian.reading!.ditandai).toEqual([108]);
    const dua = tandai(
      tandai(u, "reading", 108, true, s(2)),
      "reading",
      101,
      true,
      s(2),
    );
    expect(dua.bagian.reading!.ditandai).toEqual([108, 101]);
    expect(
      tandai(dua, "reading", 108, false, s(3)).bagian.reading!.ditandai,
    ).toEqual([101]);
    expect(jawab(dua, "reading", 101, 2, s(3)).bagian.reading).toMatchObject({
      jawaban: { 101: 2 },
      ditandai: [108, 101],
    });
  });
  it("is refused after the time is up, and in Listening", () => {
    expect(tandai(u, "reading", 101, true, s(60)).bagian.reading).toMatchObject(
      {
        ditutup: s(60),
        ditandai: [108],
      },
    );
    const l = mulai("listening");
    expect(tandai(l, "listening", 1, true, s(3))).toBe(l);
  });
  it("survives storage; broken marks don't lose the answers", () => {
    expect(reload(u)).toEqual(u);
    const c = jawab(u, "reading", 101, 2, s(3)).bagian.reading!;
    const baca = (ditandai: unknown) =>
      bacaUjian({ ...u, bagian: { reading: { ...c, ditandai } } })!.bagian
        .reading!;
    expect(baca([108, "x", -1, null]).ditandai).toEqual([108]);
    expect(baca("rusak").ditandai).toBeUndefined();
    expect(baca("rusak").jawaban).toEqual({ 101: 2 });
  });
});

it("rejects a mode TOEIC doesn't have", () => {
  expect(bacaUjian({ set: set.id, mode: "structure", bagian: {} })).toBeNull();
  expect(bacaUjian({ set: "toeic-99", mode: "penuh", bagian: {} })).toBeNull();
});
