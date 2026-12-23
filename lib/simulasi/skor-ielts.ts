import type { Versi } from "@/lib/simulasi/data";
import type { BagianIelts } from "@/lib/simulasi/ielts.types";
import type { Rentang } from "@/lib/simulasi/skor-itp";

// Perkiraan band IELTS (RENCANA.md bagian 2.3): dari jumlah benar, dari
// penilai AI, dan totalnya. Yang resmi untuk jumlah benar hanya empat patokan
// rata-rata per bagian.

/**
 * Penilai AI sudah lulus uji konsistensi (jawaban yang sama dinilai 5 kali,
 * selisihnya paling banyak 0,5). Selama false, band Writing, Speaking, dan
 * total tidak ditampilkan, hanya komentarnya.
 */
export const BAND_AI_TERUJI: boolean = false;

/** Skor terendah dan tertinggi. */
export const SKOR_IELTS: Record<"total" | "bagian", Rentang> = {
  total: [1, 9],
  bagian: [1, 9],
};

type Titik = [benar: number, band: number];

/** Patokan resmi. */
const PATOKAN: Record<"listening" | Versi, Titik[]> = {
  listening: [
    [16, 5],
    [23, 6],
    [30, 7],
    [35, 8],
  ],
  academic: [
    [15, 5],
    [23, 6],
    [30, 7],
    [35, 8],
  ],
  umum: [
    [15, 4],
    [23, 5],
    [30, 6],
    [35, 7],
  ],
};

/** Rentang setengah band yang memuat nilai ini, dihitung dalam setengah band.
 * Tepat di kelipatan setengah berarti setengah di bawahnya sampai nilai itu.
 * Tidak turun di bawah 1. */
const rentangSetengah = (setengah: number): Rentang => {
  const atas = Math.max(1, Math.ceil(setengah) / 2);
  return [Math.max(1, atas - 0.5), atas];
};

/** Rentang dari band rata-rata penilai AI. Band 0 (tidak dijawab) tetap 0. */
export const rentangBand = (band: number): Rentang =>
  band <= 0 ? [0, 0] : rentangSetengah(band * 2);

/** Band Writing: Task 2 bobotnya dua kali Task 1. */
export const bandWriting = (task1: number, task2: number): number =>
  (task1 + 2 * task2) / 3;

/** Rata-rata bagian, dibulatkan ke setengah terdekat (.25 dan .75 naik). Batas
 * bawah dan atas dihitung sendiri-sendiri. */
export const skorTotalIelts = (bagian: Rentang[]): Rentang => {
  const rata = (i: 0 | 1) =>
    Math.floor(
      (bagian.reduce((n, r) => n + r[i], 0) / bagian.length) * 2 + 0.5,
    ) / 2;
  return [rata(0), rata(1)];
};

/**
 * Rentang setengah band dari jumlah benar (0–40). Di antara dua patokan
 * band-nya dihitung lurus, lalu tampil sebagai rentang setengah band yang
 * memuatnya; tepat di kelipatan setengah berarti setengah di bawahnya sampai
 * nilai itu (Listening 30 → 6,5–7).
 *
 * Di luar patokan resmi [pilihan kita]: garis lurus dari patokan terendah ke
 * band 1 di 0 benar, dan dari patokan tertinggi ke band 9 di 40 benar. Tidak
 * ada sumber resminya. Rentangnya tidak turun di bawah 1.
 */
export const bandBagian = (
  bagian: BagianIelts,
  versi: Versi,
  benar: number,
): Rentang => {
  const titik: Titik[] = [
    [0, 1],
    ...PATOKAN[bagian === "listening" ? "listening" : versi],
    [40, 9],
  ];
  const i = titik.findIndex(([n]) => benar <= n);
  const [n1, b1] = titik[Math.max(1, i)];
  const [n0, b0] = titik[Math.max(1, i) - 1];
  // Dalam setengah band. Dikali dulu baru dibagi, supaya kelipatan tepatnya
  // tidak meleset karena pembulatan.
  const setengah = 2 * b0 + (2 * (b1 - b0) * (benar - n0)) / (n1 - n0);
  return rentangSetengah(setengah);
};
