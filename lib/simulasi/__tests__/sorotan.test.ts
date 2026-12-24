import { describe, expect, it } from "vitest";

import { BOLA_WAKTU, PENGUMUMAN } from "../contoh/set-contoh-ielts";
import { letakPotongan, teksPolos } from "../soal-ielts";
import {
  bacaSorotan,
  geserKata,
  hapusSorotan,
  PANJANG_CATATAN,
  pecahSorotan,
  rapikanRentang,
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

it("cuts a piece of text at its highlights", () => {
  const a = s(3, 6);
  const b = s(8, 30, "x");
  // "abcdefghij" ada di letak 2–12 teks polosnya.
  expect(pecahSorotan("abcdefghij", 2, [a, b])).toEqual([
    { teks: "a", sorotan: null, ujung: false },
    { teks: "bcd", sorotan: a, ujung: true },
    { teks: "ef", sorotan: null, ujung: false },
    { teks: "ghij", sorotan: b, ujung: false },
  ]);
  expect(pecahSorotan("abc", 40, [a, b])).toEqual([
    { teks: "abc", sorotan: null, ujung: false },
  ]);
});

it("trims spaces off a selection", () => {
  expect(rapikanRentang("a  bc  d", s(1, 7))).toEqual(s(3, 5));
  expect(rapikanRentang("a  bc", s(1, 3))).toBeNull();
});

describe("geserKata", () => {
  const teks = "At one o’clock, 1,200 left.";
  const kata = (r: ReturnType<typeof geserKata>) =>
    r && teks.slice(r.mulai, r.akhir);
  const ke = (...a: [Parameters<typeof geserKata>[1], 1 | -1, boolean]) =>
    geserKata(teks, ...a);
  it("moves word by word and stops at the ends", () => {
    const satu = ke(null, 1, false);
    expect(kata(satu)).toBe("At");
    expect(ke(satu, -1, false)).toBeNull();
    const tiga = ke(ke(satu, 1, false), 1, false);
    expect(kata(tiga)).toBe("o’clock");
    expect(kata(ke(tiga, 1, false))).toBe("1,200");
    expect(kata(ke(tiga, -1, false))).toBe("one");
    expect(ke(s(teks.length - 5, teks.length - 1), 1, false)).toBeNull();
  });
  it("grows and shrinks a selection, down to one word", () => {
    const dua = ke(ke(null, 1, false), 1, true);
    expect(kata(dua)).toBe("At one");
    const satu = ke(dua, -1, true);
    expect(kata(satu)).toBe("At");
    expect(ke(satu, -1, true)).toBeNull();
  });
});
