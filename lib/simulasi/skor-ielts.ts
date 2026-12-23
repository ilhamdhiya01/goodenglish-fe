import type { Versi } from "@/lib/simulasi/data";
import type { BagianIelts } from "@/lib/simulasi/ielts.types";
import type { Rentang } from "@/lib/simulasi/skor-itp";

// Perkiraan band IELTS dari jumlah benar (RENCANA.md bagian 2.3). Yang resmi
// hanya empat patokan rata-rata per bagian. Skor total menyusul di Tahap 3b.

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
  const atas = Math.ceil(setengah) / 2;
  return [Math.max(1, atas - 0.5), atas];
};
