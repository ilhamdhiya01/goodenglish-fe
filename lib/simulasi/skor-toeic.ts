import type { Rentang } from "@/lib/simulasi/skor-itp";
import type { BagianToeic } from "@/lib/simulasi/toeic.types";

// ETS tidak menerbitkan tabel konversi TOEIC. Rentang ini buatan sendiri
// (RENCANA.md bagian 2.2) dan sengaja lebar, sama untuk kedua bagian.

/** Skor terendah dan tertinggi. */
export const SKOR_TOEIC: Record<"total" | "bagian", Rentang> = {
  total: [10, 990],
  bagian: [5, 495],
};

const TABEL: { min: number; skor: Rentang }[] = [
  { min: 90, skor: [440, 495] },
  { min: 80, skor: [375, 455] },
  { min: 70, skor: [315, 390] },
  { min: 60, skor: [260, 335] },
  { min: 50, skor: [205, 275] },
  { min: 40, skor: [150, 220] },
  { min: 30, skor: [95, 165] },
  { min: 20, skor: [45, 110] },
  { min: 0, skor: [5, 60] },
];

/** Rentang kasar satu bagian dari jumlah benar (0–100). */
export const skorBagianToeic = (benar: number): Rentang =>
  TABEL.find((b) => benar >= b.min)!.skor;

/** Rentang kasar total: kedua batas bawah dan kedua batas atas dijumlahkan. */
export const skorTotalToeic = (benar: Record<BagianToeic, number>): Rentang => {
  const [l, r] = [benar.listening, benar.reading].map(skorBagianToeic);
  return [l[0] + r[0], l[1] + r[1]];
};

/** Target yang diisi sendiri: kelipatan 5 di dalam batas skor total; selain
 * itu null. */
export const bacaTargetToeic = (teks: string): number | null => {
  const n = /^\d+$/.test(teks.trim()) ? Number(teks) : NaN;
  const [min, maks] = SKOR_TOEIC.total;
  return n >= min && n <= maks && n % 5 === 0 ? n : null;
};
