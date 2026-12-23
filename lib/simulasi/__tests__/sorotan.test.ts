import { describe, expect, it } from "vitest";

import { BOLA_WAKTU, PENGUMUMAN } from "../contoh/set-contoh-ielts";
import { letakPotongan, teksPolos } from "../soal-ielts";
import {
  bacaSorotan,
  hapusSorotan,
  PANJANG_CATATAN,
  type Sorotan,
  tambahSorotan,
  ubahCatatan,
} from "../sorotan";

const s = (mulai: number, akhir: number, catatan?: string): Sorotan =>
  catatan ? { mulai, akhir, catatan } : { mulai, akhir };
const isi = (...daftar: Sorotan[]) =>
  daftar.reduce<Sorotan[]>(tambahSorotan, []);

describe("tambahSorotan", () => {
  it("keeps separate ranges in order", () => {
    expect(isi(s(20, 30), s(0, 5))).toEqual([s(0, 5), s(20, 30)]);
  });
  it("merges overlapping ranges, also several at once", () => {
    expect(isi(s(0, 10), s(5, 15))).toEqual([s(0, 15)]);
    expect(isi(s(0, 10), s(20, 30), s(5, 25))).toEqual([s(0, 30)]);
    expect(isi(s(0, 30), s(5, 10))).toEqual([s(0, 30)]);
  });
  it("leaves ranges that only touch", () => {
    expect(isi(s(0, 5), s(5, 9))).toEqual([s(0, 5), s(5, 9)]);
  });
  it("keeps every note when merging, once", () => {
    expect(isi(s(0, 10, "a"), s(5, 15, "b"))).toEqual([s(0, 15, "a\nb")]);
    expect(isi(s(0, 10, "a"), s(5, 15))).toEqual([s(0, 15, "a")]);
    expect(isi(s(0, 10, "a"), s(0, 10, "a"))).toEqual([s(0, 10, "a")]);
  });
  it("ignores an empty selection", () => {
    const d = isi(s(0, 5));
    expect(tambahSorotan(d, s(8, 8))).toBe(d);
  });
});

it("deletes one highlight, and edits or clears its note", () => {
  const d = isi(s(0, 5, "a"), s(8, 9));
  expect(hapusSorotan(d, 0)).toEqual([s(8, 9)]);
  expect(ubahCatatan(d, 8, "b")).toEqual([s(0, 5, "a"), s(8, 9, "b")]);
  expect(ubahCatatan(d, 0, " ")).toEqual([s(0, 5), s(8, 9)]);
  expect(ubahCatatan(d, 0, "x".repeat(9999))[0].catatan).toHaveLength(
    PANJANG_CATATAN,
  );
});

it("reads stored highlights, dropping only what is broken", () => {
  expect(
    bacaSorotan({
      "1:0": [s(5, 9, "a"), s(0, 6), { mulai: -1, akhir: 4 }, null, s(9, 2)],
      "2:0": "rusak",
      lain: [s(0, 1)],
      "3:1": [{ mulai: 0, akhir: 3, catatan: 7 }, s(1.5, 3), s(4, 6)],
    }),
  ).toEqual({ "1:0": [s(0, 9, "a")], "3:1": [s(4, 6)] });
});

it.each([BOLA_WAKTU, PENGUMUMAN])("locates each piece of $judul", (teks) => {
  const polos = teksPolos(teks);
  const potongan = letakPotongan(teks);
  expect(potongan[0]).toEqual({ teks: teks.judul, mulai: 0 });
  potongan.forEach((p) =>
    expect(polos.slice(p.mulai, p.mulai + p.teks.length)).toBe(p.teks),
  );
});
