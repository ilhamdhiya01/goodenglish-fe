import { describe, expect, it } from "vitest";

import {
  BATAS,
  BATAS_TEBAK,
  hitungRentang,
  type Jawaban,
  JUMLAH,
  namaRentang,
  peta,
  soalBerikut,
  sulit,
  URUTAN,
} from "../mesin";
import { SOAL } from "../soal";

const BANKU = peta(SOAL);

/** Angka acak yang sama tiap kali dijalankan. */
const dadu = (benih: number) => () => {
  benih = (benih * 1664525 + 1013904223) % 4294967296;
  return benih / 4294967296;
};

/** Satu tes penuh. `tahu` = peluang soal setingkat `level` dijawab benar. */
const kerjakan = (
  tahu: (level: number) => number,
  acak: () => number,
  pernah = new Set<string>(),
  bisu = false,
) => {
  const jawaban: Jawaban[] = [];
  while (jawaban.length < JUMLAH) {
    const s = soalBerikut(SOAL, jawaban, pernah, acak, bisu)!;
    const benar = acak() < tahu(s.level);
    jawaban.push({ id: s.id, pilih: benar ? 0 : 1 + Math.floor(acak() * 3) });
  }
  return jawaban;
};

/** Orang dengan kemampuan `x`: tahu sebagian, sisanya menebak. */
const orang = (x: number) => (level: number) => {
  const tahu = 1 / (1 + Math.exp(sulit(level) - x));
  return tahu + (1 - tahu) / 4;
};

const tingkat = (j: Jawaban[]) => j.map(({ id }) => BANKU.get(id)!.level);

describe("memilih soal", () => {
  it("20 soal: 8 bahasa, 7 membaca, 5 mendengar, tanpa pengulangan", () => {
    const j = kerjakan(orang(0), dadu(1));
    expect(j).toHaveLength(20);
    expect(new Set(j.map((x) => x.id)).size).toBe(20);
    expect(j.map(({ id }) => BANKU.get(id)!.bagian)).toEqual(URUTAN);
    const jumlah = (b: string) => URUTAN.filter((x) => x === b).length;
    expect([jumlah("b"), jumlah("r"), jumlah("d")]).toEqual([8, 7, 5]);
  });

  it("pembukanya setingkat A2", () => {
    for (let i = 0; i < 20; i++)
      expect(soalBerikut(SOAL, [], new Set(), dadu(i))!.level).toBe(1);
  });

  it("makin susah kalau benar terus, makin gampang kalau salah terus", () => {
    const benar = tingkat(kerjakan(() => 1, dadu(2)));
    const salah = tingkat(kerjakan(() => 0, dadu(2)));
    expect(benar[0]).toBe(1);
    expect(Math.max(...benar.slice(-5))).toBe(4);
    expect(Math.max(...salah.slice(-5))).toBeLessThanOrEqual(1);
    const rata = (x: number[]) => x.reduce((a, b) => a + b) / x.length;
    expect(rata(benar)).toBeGreaterThan(rata(salah) + 1.5);
  });

  it("tes kedua memakai soal yang belum pernah tampil", () => {
    const satu = kerjakan(orang(0), dadu(3));
    const lihat = new Set(satu.map((x) => x.id));
    const dua = kerjakan(orang(0), dadu(4), lihat);
    expect(dua.filter((x) => lihat.has(x.id)).length).toBeLessThanOrEqual(4);
  });

  it("nggak bisa dengar suara: soal suaranya jadi bacaan", () => {
    const j = kerjakan(orang(0), dadu(5), new Set(), true);
    const bagian = j.map(({ id }) => BANKU.get(id)!.bagian);
    expect(bagian).not.toContain("d");
    expect(bagian.filter((b) => b === "r")).toHaveLength(12);
  });
});

describe("menghitung rentang", () => {
  /** Bagian orang yang memenuhi `cek`, dari 300 orang tiap level. */
  const simulasi = (
    cek: (level: number, r: ReturnType<typeof hitungRentang>) => boolean,
  ) => {
    const acak = dadu(7);
    return [0, 1, 2, 3, 4].map((level) => {
      let cocok = 0;
      for (let i = 0; i < 300; i++) {
        const x = BATAS[level] + acak() * (BATAS[level + 1] - BATAS[level]);
        if (cek(level, hitungRentang(SOAL, kerjakan(orang(x), acak)))) cocok++;
      }
      return cocok / 300;
    });
  };

  it("rentangnya memuat level aslinya, minimal 90% di tiap level", () => {
    // A1 paling bawah boleh berakhir "belum kelihatan": jumlah benarnya sama
    // dengan orang yang menebak.
    const kena = simulasi(
      (level, r) =>
        (!r.jelas && level === 0) ||
        (r.jelas && r.bawah <= level && level <= r.atas),
    );
    for (const k of kena) expect(k).toBeGreaterThanOrEqual(0.9);
  });

  it("orang yang menebak asal tidak diberi level", () => {
    const acak = dadu(11);
    let kosong = 0;
    let tinggi = 0;
    for (let i = 0; i < 1000; i++) {
      const r = hitungRentang(
        SOAL,
        kerjakan(() => 0.25, acak),
      );
      if (!r.jelas) kosong++;
      else if (r.atas > 1) tinggi++;
    }
    expect(kosong / 1000).toBeGreaterThan(0.85);
    expect(tinggi / 1000).toBeLessThan(0.02);
  });

  it("benar semua B2–C1; salah semua atau dilewati semua belum kelihatan", () => {
    const semua = (pilih: number | null) =>
      kerjakan(() => 1, dadu(1)).map(({ id }) => ({ id, pilih }));
    expect(hitungRentang(SOAL, semua(0))).toEqual({
      jelas: true,
      bawah: 3,
      atas: 4,
    });
    expect(hitungRentang(SOAL, semua(2))).toEqual({ jelas: false });
    expect(hitungRentang(SOAL, semua(null))).toEqual({ jelas: false });
  });

  it("batas menebak: 7 benar belum cukup, 8 benar sudah dapat level", () => {
    const a1 = SOAL.filter((s) => s.level === 0).slice(0, 10);
    const b1 = SOAL.filter((s) => s.level === 2).slice(0, 10);
    const jawab = (benar: number) =>
      [...a1, ...b1].map(({ id }, i) => ({ id, pilih: i < benar ? 0 : 1 }));
    expect(hitungRentang(SOAL, jawab(BATAS_TEBAK)).jelas).toBe(false);
    expect(hitungRentang(SOAL, jawab(BATAS_TEBAK + 1)).jelas).toBe(true);
  });

  it("nama rentangnya", () => {
    expect(namaRentang({ jelas: true, bawah: 1, atas: 2 })).toBe("A2–B1");
    expect(namaRentang({ jelas: true, bawah: 1, atas: 2 }, " sampai ")).toBe(
      "A2 sampai B1",
    );
    expect(namaRentang({ jelas: true, bawah: 0, atas: 0 })).toBe("A1");
  });
});
