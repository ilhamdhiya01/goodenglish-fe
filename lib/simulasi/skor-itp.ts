import type { BagianItp } from "@/lib/simulasi/simulasi.types";

// Tabel resmi buku latihan ETS, "Converted Score Ranges" hlm. 141. Berlaku
// untuk satu versi tes, jadi untuk soal kita hasilnya selalu perkiraan.

export type Rentang = [rendah: number, tinggi: number];

/** Skor terendah dan tertinggi. */
export const SKOR_ITP: Record<"total" | "bagian", Rentang> = {
  total: [310, 677],
  bagian: [31, 68],
};

const TABEL: {
  min: number;
  listening: Rentang;
  structure: Rentang;
  reading: Rentang;
}[] = [
  // Structure hanya 40 soal; 39–40 tidak tercantum di tabel resmi, jadi
  // dipakai nilai tertinggi bagian itu.
  { min: 48, listening: [64, 68], structure: [68, 68], reading: [65, 67] },
  { min: 45, listening: [59, 62], structure: [68, 68], reading: [62, 64] },
  { min: 42, listening: [56, 58], structure: [68, 68], reading: [59, 61] },
  { min: 39, listening: [54, 56], structure: [68, 68], reading: [57, 58] },
  { min: 36, listening: [52, 54], structure: [63, 68], reading: [55, 56] },
  { min: 33, listening: [51, 52], structure: [59, 61], reading: [53, 54] },
  { min: 30, listening: [49, 50], structure: [56, 58], reading: [51, 52] },
  { min: 27, listening: [48, 49], structure: [53, 55], reading: [49, 50] },
  { min: 24, listening: [46, 47], structure: [50, 52], reading: [47, 48] },
  { min: 21, listening: [45, 46], structure: [48, 49], reading: [44, 46] },
  { min: 18, listening: [43, 44], structure: [45, 47], reading: [41, 43] },
  { min: 15, listening: [40, 42], structure: [42, 44], reading: [37, 40] },
  { min: 12, listening: [36, 39], structure: [38, 40], reading: [31, 35] },
  { min: 9, listening: [32, 33], structure: [32, 36], reading: [31, 31] },
  { min: 0, listening: [31, 31], structure: [31, 31], reading: [31, 31] },
];

/** Perkiraan skor satu bagian (31–68) dari jumlah jawaban benar. */
export const skorBagianItp = (bagian: BagianItp, benar: number): Rentang =>
  TABEL.find((b) => benar >= b.min)![bagian];

/** Perkiraan skor total (310–677): jumlah tiga bagian × 10 ÷ 3. */
export const skorTotalItp = (benar: Record<BagianItp, number>): Rentang => {
  const bagian = (["listening", "structure", "reading"] as const).map((b) =>
    skorBagianItp(b, benar[b]),
  );
  const total = (i: 0 | 1) =>
    Math.round((bagian.reduce((n, r) => n + r[i], 0) * 10) / 3);
  return [total(0), total(1)];
};
