import type { Jalur } from "@/lib/simulasi/data";
import type { Rentang } from "@/lib/simulasi/skor-itp";

// Jalur modul 2 dan perkiraan band TOEFL iBT (RENCANA.md bagian 2.4). ETS tidak
// menerbitkan batas jalur maupun tabel jumlah benar → band, jadi keduanya
// pilihan sendiri. Band total = rata-rata bagian, sama dengan skorTotalIelts.

/** Seperti BAND_AI_TERUJI, khusus iBT. Selama false, band Writing, Speaking, dan
 * total serta nilai 0–5 dari AI tidak ditampilkan. */
export const BAND_AI_IBT_TERUJI: boolean = false;

/** Skor terendah dan tertinggi. */
export const SKOR_IBT: Record<"total" | "bagian", Rentang> = {
  total: [1, 6],
  bagian: [1, 6],
};

/** Paling sedikit 12 benar dari 20 soal berskor modul 1. */
const BATAS_SULIT = { benar: 12, dari: 20 };

/** Jalur modul 2. Set contoh yang lebih kecil memakai perbandingan yang sama. */
export const pilihJalur = (benar: number, berskor: number): Jalur =>
  benar * BATAS_SULIT.dari >= BATAS_SULIT.benar * berskor ? "sulit" : "mudah";

/** Benar paling sedikit, dari 35 soal berskor → band. */
const TABEL: Record<Jalur, [min: number, band: Rentang][]> = {
  sulit: [
    [33, [5.5, 6]],
    [29, [5, 5.5]],
    [24, [4.5, 5]],
    [18, [4, 4.5]],
    [12, [3.5, 4]],
  ],
  mudah: [
    [30, [3.5, 4]],
    [23, [3, 3.5]],
    [15, [2, 3]],
    [8, [1.5, 2]],
    [0, [1, 1.5]],
  ],
};

/** Di bawah baris terakhir hanya mungkin di set contoh; dipakai baris itu. */
export const bandIbt = (jalur: Jalur, benar: number): Rentang => {
  const tabel = TABEL[jalur];
  return (tabel.find(([min]) => benar >= min) ?? tabel.at(-1)!)[1];
};

/** Nilai tertinggi: Writing = Build a Sentence (10) + Email (5) + Discussion
 * (5); Speaking = 11 soal × 5. */
export const MAKS_AI = { writing: 20, speaking: 55 } as const;

/** Persen paling sedikit → band Writing dan Speaking. Pilihan kita: ETS tidak
 * menerbitkan tabelnya. */
const TABEL_PERSEN: [min: number, band: Rentang][] = [
  [95, [5.5, 6]],
  [87, [5, 5.5]],
  [78, [4.5, 5]],
  [66, [4, 4.5]],
  [54, [3.5, 4]],
  [42, [3, 3.5]],
  [30, [2.5, 3]],
  [18, [2, 2.5]],
  [7, [1.5, 2]],
  [0, [1, 1.5]],
];

/** Dikalikan, bukan dibagi, supaya tepat di batasnya tidak meleset. */
export const bandAiIbt = (
  bagian: keyof typeof MAKS_AI,
  nilai: number,
): Rentang =>
  TABEL_PERSEN.find(([min]) => nilai * 100 >= min * MAKS_AI[bagian])![1];

/** Padanan resmi band total ke skala lama. */
const SKALA_LAMA: [band: number, min: number][] = [
  [6, 114],
  [5.5, 107],
  [5, 95],
  [4.5, 86],
  [4, 72],
  [3.5, 58],
  [3, 44],
  // Di bawah 3 padanannya tidak ada di RENCANA.
  [0, 0],
];

/** Rentang band total di skala lama 0–120: 4–4,5 → 72–94. */
export const skalaLama = ([rendah, tinggi]: Rentang): Rentang => {
  const baris = (band: number) => SKALA_LAMA.findIndex(([b]) => band >= b);
  const atas = baris(tinggi);
  return [
    SKALA_LAMA[baris(rendah)][1],
    atas ? SKALA_LAMA[atas - 1][1] - 1 : 120,
  ];
};
