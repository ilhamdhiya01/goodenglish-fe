import { describe, expect, it } from "vitest";

import { LAMA_CONTOH, SET_CONTOH } from "../contoh/set-contoh";
import { buatJadwal } from "../jadwal-itp";
import {
  bacaUjian,
  buatUjian,
  detak,
  ID_CONTOH,
  jawab,
  keadaan,
  type Mode,
  mulaiBagian,
  selesaikanBagian,
  type Ujian,
} from "../ujian";
import { buatSet } from "./buat-set";

const T = 1_800_000_000_000;
const jadwal = buatJadwal(SET_CONTOH, LAMA_CONTOH);
const s = (detik: number) => T + detik * 1000;
const mulai = (mode: Mode) =>
  mulaiBagian(buatUjian(ID_CONTOH, mode), SET_CONTOH, T);
const reload = (u: Ujian) => bacaUjian(JSON.parse(JSON.stringify(u)))!;

describe("urutan bagian", () => {
  it("runs listening, structure, reading, with untimed breaks", () => {
    let u = buatUjian(ID_CONTOH, "penuh");
    expect(keadaan(u, T)).toEqual({ status: "siap", bagian: "listening" });

    u = mulaiBagian(u, SET_CONTOH, T);
    expect(keadaan(u, s(20))).toEqual({
      status: "berjalan",
      bagian: "listening",
      sisa: 45_000,
    });
    expect(keadaan(u, s(65))).toEqual({ status: "siap", bagian: "structure" });

    // Istirahat satu jam: Structure tetap mendapat waktu penuh.
    u = mulaiBagian(u, SET_CONTOH, s(3600));
    expect(keadaan(u, s(3600))).toEqual({
      status: "berjalan",
      bagian: "structure",
      sisa: 30_000,
    });

    u = selesaikanBagian(u, "structure", s(3610));
    expect(keadaan(u, s(9999))).toEqual({ status: "siap", bagian: "reading" });
    u = mulaiBagian(u, SET_CONTOH, s(10_000));
    expect(keadaan(u, s(10_045))).toEqual({ status: "selesai" });
  });

  it("has one section in the per-section mode", () => {
    const u = mulai("structure");
    expect(keadaan(u, s(1))).toMatchObject({ bagian: "structure" });
    expect(keadaan(u, s(30))).toEqual({ status: "selesai" });
    expect(mulaiBagian(u, SET_CONTOH, s(40)).bagian.reading).toBeUndefined();
  });

  it("uses the real times for a real set", () => {
    const set = { ...buatSet(), id: ID_CONTOH };
    const menit = (["listening", "structure", "reading"] as const).map((b) => {
      const c = mulaiBagian(buatUjian(ID_CONTOH, b), set, T).bagian[b]!;
      return (c.selesai - T) / 60_000;
    });
    expect(menit).toEqual([35, 25, 55]);
  });

  it("doesn't restart a running section or start another set", () => {
    const u = mulai("penuh");
    expect(mulaiBagian(u, SET_CONTOH, s(5))).toBe(u);
    const baru = buatUjian(ID_CONTOH, "penuh");
    expect(mulaiBagian(baru, buatSet("lain"), T)).toBe(baru);
  });
});

describe("jawaban", () => {
  it("can be changed while the section runs", () => {
    let u = jawab(mulai("structure"), "structure", 1, 0, s(1));
    u = jawab(u, "structure", 1, 3, s(2));
    expect(u.bagian.structure!.jawaban).toEqual({ 1: 3 });
  });

  it("keeps the answer from the last moment", () => {
    const u = jawab(mulai("structure"), "structure", 4, 2, s(29.999));
    const tutup = detak(u, s(30));
    expect(tutup.bagian.structure).toMatchObject({
      ditutup: s(30),
      jawaban: { 4: 2 },
    });
  });

  it("is refused once the time is up", () => {
    const u = jawab(mulai("structure"), "structure", 1, 0, s(30));
    expect(u.bagian.structure!.jawaban).toEqual({});
    expect(u.bagian.structure!.ditutup).toBe(s(30));
  });

  it("is refused in a section closed early, or not running", () => {
    const u = selesaikanBagian(mulai("structure"), "structure", s(5));
    expect(jawab(u, "structure", 1, 0, s(6))).toBe(u);
    expect(selesaikanBagian(u, "structure", s(7))).toBe(u);
    const l = mulai("penuh");
    expect(jawab(l, "reading", 1, 0, s(6))).toBe(l);
  });

  it("follows the schedule in listening", () => {
    const u = mulai("listening");
    const isi = (no: number, detik: number) =>
      jawab(u, "listening", no, 1, s(detik), jadwal).bagian.listening!.jawaban;
    expect(isi(1, 3)).toEqual({ 1: 1 });
    expect(isi(1, 12)).toEqual({});
    expect(isi(2, 3)).toEqual({});
    expect(isi(6, 46)).toEqual({ 6: 1 });
    // Tanpa jadwal tidak bisa diperiksa, jadi ditolak.
    expect(jawab(u, "listening", 1, 1, s(3))).toBe(u);
  });
});

describe("penutupan", () => {
  it("stays closed when the clock is turned back", () => {
    const u = detak(mulai("structure"), s(31));
    expect(keadaan(u, s(1))).toEqual({ status: "selesai" });
    expect(jawab(u, "structure", 1, 0, s(1))).toBe(u);
  });

  it("closes at the end time, not when the app is opened again", () => {
    expect(detak(mulai("structure"), s(5000)).bagian.structure!.ditutup).toBe(
      s(30),
    );
  });

  it("never shows more time than the section has", () => {
    expect(keadaan(mulai("structure"), s(-100))).toMatchObject({
      sisa: 30_000,
    });
  });

  it("can't end listening early", () => {
    const u = mulai("listening");
    expect(selesaikanBagian(u, "listening", s(5))).toBe(u);
  });

  it("remembers when the app was last open", () => {
    const u = detak(mulai("structure"), s(8));
    expect(u.bagian.structure!.terlihat).toBe(s(8));
    const istirahat = detak(u, s(40));
    expect(istirahat.bagian.structure!.terlihat).toBe(s(8));
    expect(detak(istirahat, s(50))).toBe(istirahat);
  });
});

describe("bacaUjian", () => {
  it("returns a saved exam unchanged", () => {
    let u = jawab(mulai("penuh"), "listening", 1, 2, s(3), jadwal);
    expect(reload(u)).toEqual(u);
    u = mulaiBagian(u, SET_CONTOH, s(100));
    expect(reload(u)).toEqual(u);
    expect(reload(buatUjian(ID_CONTOH, "reading"))).toEqual(
      buatUjian(ID_CONTOH, "reading"),
    );
  });

  const c = mulai("structure").bagian.structure!;
  it.each<[string, unknown]>([
    ["nothing", null],
    ["text", "x"],
    ["a list", []],
    ["an unknown set", { ...mulai("penuh"), set: "itp-99" }],
    ["an unknown mode", { ...mulai("penuh"), mode: "toString" }],
    ["no sections", { set: ID_CONTOH, mode: "penuh" }],
    ["a broken section", { ...mulai("penuh"), bagian: { listening: 1 } }],
    [
      "a broken end time",
      {
        set: ID_CONTOH,
        mode: "structure",
        bagian: { structure: { ...c, selesai: "x" } },
      },
    ],
    [
      "an end before the start",
      {
        set: ID_CONTOH,
        mode: "structure",
        bagian: { structure: { ...c, selesai: T - 1 } },
      },
    ],
    [
      "a section started before the previous one closed",
      { set: ID_CONTOH, mode: "penuh", bagian: { listening: c, structure: c } },
    ],
    [
      "a skipped section",
      { set: ID_CONTOH, mode: "penuh", bagian: { structure: c } },
    ],
  ])("rejects %s", (_, x) => {
    expect(bacaUjian(x)).toBeNull();
  });

  it("drops only the broken answers", () => {
    const u = mulai("structure");
    const rusak = {
      ...u,
      bagian: { structure: { ...c, jawaban: { 1: 2, 2: 9, x: 1, 3: null } } },
    };
    expect(bacaUjian(rusak)!.bagian.structure!.jawaban).toEqual({ 1: 2 });
  });
});
