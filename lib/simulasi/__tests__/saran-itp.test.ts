import { describe, expect, it } from "vitest";

import type { NilaiBagian } from "../nilai-itp";
import { banyakSalah, barisNilai, saranNaik, setaraTarget } from "../saran-itp";
import type { BagianItp } from "../simulasi.types";
import { skorBagianItp, skorTotalItp } from "../skor-itp";

const JUMLAH = { listening: 50, structure: 40, reading: 50 };
const nilai = (benar: Record<BagianItp, number>, jumlah = JUMLAH) =>
  (["listening", "structure", "reading"] as const).map(
    (bagian): NilaiBagian => ({
      bagian,
      benar: benar[bagian],
      jumlah: jumlah[bagian],
      kosong: 0,
      skor: skorBagianItp(bagian, benar[bagian]),
      perJenis: [],
    }),
  );

describe("saranNaik", () => {
  it("matches the approved mock: Structure 22 to 27 for 500", () => {
    // Reading juga butuh +5, tetapi skornya jadi lebih rendah.
    expect(
      saranNaik(nilai({ listening: 27, structure: 22, reading: 31 }), 500),
    ).toEqual({ bagian: "structure", dari: 22, jadi: 27, skor: [507, 520] });
  });

  it("picks the section that needs the fewest extra answers", () => {
    const benar = { listening: 29, structure: 26, reading: 29 };
    const s = saranNaik(nilai(benar), 500)!;
    expect(s).toMatchObject({ bagian: "structure", jadi: 27 });
    expect(skorTotalItp(benar)[0]).toBeLessThan(500);
    expect(s.skor[0]).toBeGreaterThanOrEqual(500);
  });

  it("tries ten more answers when one section alone is not enough", () => {
    const s = saranNaik(
      nilai({ listening: 9, structure: 9, reading: 9 }),
      500,
    )!;
    expect(s.jadi - s.dari).toBe(10);
    expect(s.skor[1]).toBeLessThan(500);
    expect(s.bagian).toBe("structure");
  });

  it("has nothing to say once the target is reached or nothing can rise", () => {
    const benar = { listening: 48, structure: 40, reading: 50 };
    expect(saranNaik(nilai(benar), 500)).toBeNull();
    const kecil = { listening: 3, structure: 3, reading: 3 };
    expect(saranNaik(nilai(kecil, kecil), 500)).toBeNull();
  });
});

describe("setaraTarget", () => {
  it("gives the plan's example for 500", () => {
    expect(setaraTarget(500)).toEqual({
      listening: 30,
      structure: 24,
      reading: 30,
    });
  });
  it.each([310, 433, 530, 657, 677])("ends, and reaches %i if it can", (t) => {
    const skor = skorTotalItp(setaraTarget(t));
    expect(skor[0]).toBeGreaterThanOrEqual(Math.min(t, 657));
  });
});

describe("barisNilai and banyakSalah", () => {
  const j = (
    kelompok: string,
    jenis: string,
    benar: number,
    jumlah: number,
  ) => ({
    kelompok,
    jenis,
    benar,
    jumlah,
  });
  const dengan = (perJenis: NilaiBagian["perJenis"]) => ({
    ...nilai({ listening: 0, structure: 0, reading: 0 })[0],
    perJenis,
  });

  it("groups by part, then names the weakest kind inside", () => {
    const baris = barisNilai(
      dengan([
        j("Structure", "Klausa", 3, 5),
        j("Written Expression", "Bentuk kata", 4, 9),
        j("Written Expression", "Kata kerja", 6, 8),
      ]),
    );
    expect(baris.map((b) => [b.nama, b.benar, b.jumlah])).toEqual([
      ["Structure", 3, 5],
      ["Written Expression", 10, 17],
    ]);
    expect(banyakSalah(baris)).toEqual({
      nama: "Written Expression",
      jenis: "Bentuk kata",
    });
  });

  it("lists Reading by kind, and says nothing when all is right", () => {
    const baris = barisNilai(
      dengan([j("Reading", "Kosakata", 5, 5), j("Reading", "Rincian", 1, 2)]),
    );
    expect(baris.map((b) => b.nama)).toEqual(["Kosakata", "Rincian"]);
    expect(banyakSalah(baris)).toEqual({ nama: "Rincian", jenis: null });
    expect(banyakSalah(baris.slice(0, 1))).toBeNull();
  });
});
