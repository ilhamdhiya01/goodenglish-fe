import type { Bagian, Soal } from "./soal";

export const LEVEL = ["A1", "A2", "B1", "B2", "C1"] as const;
/** Urutan bagian: 8 bahasa, 7 membaca, 5 mendengar. */
export const URUTAN: Bagian[] = [..."brdbrbdrbrbdrbdrbrdb"] as Bagian[];

export const JUMLAH = URUTAN.length;

export interface Jawaban {
  id: string;
  /** Nomor di `pilihan` (0 = benar), atau null kalau dilewat. */
  pilih: number | null;
}

/** Batas level pada skala kemampuan, dari -4,29 (awal A1) sampai 3,9 (akhir C1). */
export const BATAS = [-4.29, -3.23, -1.23, 0.72, 2.8, 3.9];
const TITIK = Array.from({ length: 101 }, (_, i) => -5 + i * 0.1);
const TEBAK = 0.25;
/** Lebih landai dari 1, karena tingkat soalnya belum pernah diuji ke orang. */
const LANDAI = 0.86;

export const sulit = (level: number) =>
  BATAS[level] + 0.35 * (BATAS[level + 1] - BATAS[level]);

const levelDi = (x: number) => BATAS.slice(1, 5).filter((b) => x >= b).length;

/** Seberapa mungkin tiap titik kemampuan, dari semua jawaban sejauh ini. */
const kemungkinan = (jawaban: Jawaban[], soal: Map<string, Soal>) => {
  const p = TITIK.map((x) => (x < BATAS[0] || x > BATAS[5] ? 1e-4 : 1));
  for (const j of jawaban) {
    const s = soal.get(j.id);
    if (!s) continue;
    const b = sulit(s.level);
    TITIK.forEach((x, i) => {
      const paham = 1 / (1 + Math.exp(LANDAI * (b - x)));
      p[i] *= j.pilih === 0 ? TEBAK + (1 - TEBAK) * paham : 1 - paham;
    });
  }
  const n = p.reduce((a, b) => a + b, 0);
  return p.map((v) => v / n);
};

export const peta = (bank: Soal[]) => new Map(bank.map((s) => [s.id, s]));

/** Soal berikutnya: yang tingkatnya paling dekat dengan perkiraan sejauh ini,
 * dan sebisanya belum pernah dilihat di perangkat ini. */
export const soalBerikut = (
  bank: Soal[],
  jawaban: Jawaban[],
  pernah: ReadonlySet<string> = new Set(),
  acak: () => number = Math.random,
  /** Lagi nggak bisa dengar suara: soal suaranya diganti bacaan. */
  bisu = false,
): Soal | undefined => {
  const dipakai = new Set(jawaban.map((j) => j.id));
  // Pembukanya selalu setingkat A2, supaya nggak bikin kaget.
  const mau = jawaban.length
    ? kemungkinan(jawaban, peta(bank)).reduce(
        (a, p, i) => a + p * TITIK[i],
        0,
      ) - 0.3
    : sulit(1);
  const nilai = (s: Soal) =>
    Math.abs(sulit(s.level) - mau) +
    (pernah.has(s.id) ? 1.5 : 0) +
    acak() * 0.4;
  const urut = URUTAN[jawaban.length];
  const bagian = bisu && urut === "d" ? "r" : urut;
  return bank
    .filter((s) => s.bagian === bagian && !dipakai.has(s.id))
    .map((s) => ({ s, n: nilai(s) }))
    .sort((a, b) => a.n - b.n)[0]?.s;
};

export type Hasil =
  { jelas: false } | { jelas: true; bawah: number; atas: number };

/** Benar sebanyak ini atau kurang nggak bisa dibedakan dari menebak. */
export const BATAS_TEBAK = 7;

/** Dua level berurutan yang paling mungkin. "A1" sendirian cuma kalau hampir
 * pasti, karena di bawahnya nggak ada level lagi. */
export const hitungRentang = (bank: Soal[], jawaban: Jawaban[]): Hasil => {
  if (jawaban.filter((j) => j.pilih === 0).length <= BATAS_TEBAK)
    return { jelas: false };
  const per = [0, 0, 0, 0, 0];
  kemungkinan(jawaban, peta(bank)).forEach(
    (p, i) => (per[levelDi(TITIK[i])] += p),
  );
  if (per[0] >= 0.9) return { jelas: true, bawah: 0, atas: 0 };
  const pasang = [0, 1, 2, 3].map((i) => per[i] + per[i + 1]);
  const k = pasang.indexOf(Math.max(...pasang));
  return { jelas: true, bawah: k, atas: k + 1 };
};

/** "A2–B1", atau "A1" saja. */
export const namaRentang = (
  { bawah, atas }: Extract<Hasil, { jelas: true }>,
  sambung = "–",
) => (bawah === atas ? LEVEL[bawah] : LEVEL[bawah] + sambung + LEVEL[atas]);
