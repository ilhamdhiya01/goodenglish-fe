import { describe, expect, it } from "vitest";

import { salah, soalBahas } from "../bahas-itp";
import { SET_CONTOH } from "../contoh/set-contoh";
import { SET_CONTOH_ITP, SET_ITP } from "../daftar-set";
import { bacaData } from "../data";
import {
  hasilDari,
  type HasilSimulasi,
  hasilTerakhir,
  skorPenuh,
  tujuanAktif,
  ulangan,
} from "../hasil";
import { buatUjian, ID_CONTOH, type Mode, type Ujian } from "../ujian";

const T = 1_800_000_000_000;
const catatan = (mulai: number, jawaban = {}) => ({
  mulai,
  selesai: mulai + 1000,
  ditutup: mulai + 900,
  terlihat: mulai,
  jawaban,
});
const penuh: Ujian = {
  ...buatUjian(ID_CONTOH, "penuh"),
  bagian: {
    listening: catatan(T, { 1: 1, 2: 3 }),
    structure: catatan(T + 5000, { 1: 0, 2: 2, 3: 1 }),
    reading: catatan(T + 9000),
  },
};
const h = (mode: Mode, mulai: number, set = "a"): HasilSimulasi => ({
  id: `${set}:${mode}:${mulai}`,
  tes: "itp",
  set,
  mode,
  mulai,
  selesai: mulai + 1,
  jawaban: {},
  benar: {},
});

describe("hasilDari", () => {
  it("keeps the answers, the right counts and a stable id", () => {
    const x = hasilDari(SET_CONTOH, penuh)!;
    expect(x).toEqual({
      id: `contoh-itp:penuh:${T}`,
      tes: "itp",
      set: ID_CONTOH,
      mode: "penuh",
      mulai: T,
      selesai: T + 9900,
      jawaban: {
        listening: { 1: 1, 2: 3 },
        structure: { 1: 0, 2: 2, 3: 1 },
        reading: {},
      },
      benar: { listening: 1, structure: 3, reading: 0 },
    });
    expect(hasilDari(SET_CONTOH, penuh)!.id).toBe(x.id);
    expect(skorPenuh(x)).toEqual([310, 310]);
    // Bertahan lewat penyimpanan.
    expect(
      bacaData(JSON.parse(JSON.stringify({ hasil: [x], tujuan: {} }))).hasil,
    ).toEqual([x]);
  });

  it("is null while a section is open", () => {
    const { listening } = penuh.bagian;
    expect(
      hasilDari(SET_CONTOH, { ...penuh, bagian: { listening } }),
    ).toBeNull();
  });
});

describe("ulangan", () => {
  it.each<[string, Mode, Mode, boolean]>([
    ["the set again", "penuh", "penuh", true],
    ["a full exam after one of its sections", "structure", "penuh", true],
    ["a section after the full exam", "penuh", "reading", true],
    ["the same section again", "structure", "structure", true],
    ["another section", "structure", "reading", false],
  ])("%s", (_, dulu, lalu, hasil) => {
    const [x, y] = [h(dulu, 1), h(lalu, 2)];
    // Urutan daftarnya tidak berpengaruh: data dua perangkat bisa tercampur.
    expect(ulangan([y, x], y)).toBe(hasil);
    expect(ulangan([y, x], x)).toBe(false);
  });
  it("ignores other sets", () => {
    expect(ulangan([h("penuh", 1, "b"), h("penuh", 2)], h("penuh", 2))).toBe(
      false,
    );
  });
});

it("a set is only done by its full exam, and the latest counts", () => {
  const semua = [h("penuh", 5), h("structure", 9), h("penuh", 2)];
  expect(hasilTerakhir(semua, "a", "penuh")!.mulai).toBe(5);
  expect(hasilTerakhir([h("structure", 9)], "a", "penuh")).toBeUndefined();
});

describe("bacaData", () => {
  it.each([null, "x", [], { hasil: 3, tujuan: [] }])("survives %j", (x) => {
    expect(bacaData(x)).toEqual({ hasil: [], tujuan: {} });
  });
  it("drops only what is broken, and keeps other tests", () => {
    const toeic = { ...h("penuh", 1), tes: "toeic" };
    const d = bacaData({
      hasil: [toeic, { id: "rusak" }],
      tujuan: { itp: { id: "bumn" }, toeic: { id: "x", isi: 1, diubah: 2 } },
    });
    expect(d.hasil).toEqual([toeic]);
    expect(d.tujuan).toEqual({ toeic: { id: "x", isi: 1, diubah: 2 } });
  });
});

it("reads the target from the goal list, or the learner's own number", () => {
  const t = (id: string, isi: number | null = null) =>
    tujuanAktif({ id, isi, diubah: 1 })?.target;
  expect(t("s3-dalam-negeri")).toBe(530);
  expect(t("kampus", 475)).toBe(475);
  expect(t("latihan")).toBeNull();
  expect(tujuanAktif({ id: "dihapus", isi: null, diubah: 1 })).toBeNull();
  expect(tujuanAktif(undefined)).toBeNull();
});

describe("soalBahas", () => {
  const soal = soalBahas(SET_CONTOH, hasilDari(SET_CONTOH, penuh)!);
  it("covers every question; unanswered counts as wrong", () => {
    expect(soal).toHaveLength(13);
    expect(soal.filter(salah)).toHaveLength(9);
    expect(soal[0]).toMatchObject({ letak: "Listening, Part A", jawab: 1 });
  });
  it("turns the underlined parts into the four options", () => {
    expect(soal.find((s) => s.letak === "Written Expression")!.pilihan).toEqual(
      ["birds", "flies", "over", "lake"],
    );
  });
});

describe("daftar set", () => {
  it("has no release set yet", () => expect(SET_ITP).toEqual([]));
  it("loads the set with the registered id", async () => {
    for (const s of SET_CONTOH_ITP) expect((await s.muat()).set.id).toBe(s.id);
  });
});
