// Sorotan dan catatan di teks IELTS Reading. Rentangnya dihitung di teks
// polosnya (teksPolos di soal-ielts.ts), jadi tidak bergantung pada ukuran
// layar. Di satu teks tidak ada dua sorotan yang bertumpuk, jadi `mulai` cukup
// untuk menunjuk satu sorotan. Semuanya fungsi murni.

export interface Sorotan {
  /** Huruf pertama, dan huruf sesudah yang terakhir. */
  mulai: number;
  akhir: number;
  catatan?: string;
}

/** Part dan indeks teksnya: "2:0". */
export type KunciTeks = `${number}:${number}`;

export const PANJANG_CATATAN = 1000;

const rapikan = ({ mulai, akhir, catatan }: Sorotan): Sorotan => {
  const c = catatan?.slice(0, PANJANG_CATATAN).replace(/\p{Cs}/gu, "");
  return { mulai, akhir, ...(c?.trim() && { catatan: c }) };
};

/**
 * Menambah satu sorotan. Yang bertumpuk dengannya digabung jadi satu, dan
 * catatannya disambung per baris; yang hanya bersebelahan tetap sendiri.
 */
export const tambahSorotan = (daftar: Sorotan[], baru: Sorotan): Sorotan[] => {
  if (baru.mulai >= baru.akhir) return daftar;
  const kena = (s: Sorotan) => s.mulai < baru.akhir && s.akhir > baru.mulai;
  const gabung = [...daftar.filter(kena), baru];
  return [
    ...daftar.filter((s) => !kena(s)),
    rapikan({
      mulai: Math.min(...gabung.map((s) => s.mulai)),
      akhir: Math.max(...gabung.map((s) => s.akhir)),
      catatan: [...new Set(gabung.flatMap((s) => s.catatan ?? []))].join("\n"),
    }),
  ].sort((a, b) => a.mulai - b.mulai);
};

/** Menghapus sorotan yang dimulai di `mulai`, beserta catatannya. */
export const hapusSorotan = (daftar: Sorotan[], mulai: number): Sorotan[] =>
  daftar.filter((s) => s.mulai !== mulai);

/** Mengganti catatannya; "" menghapus catatan dan membiarkan sorotannya. */
export const ubahCatatan = (
  daftar: Sorotan[],
  mulai: number,
  catatan: string,
): Sorotan[] =>
  daftar.map((s) => (s.mulai === mulai ? rapikan({ ...s, catatan }) : s));

const sorotanUtuh = (x: unknown): x is Sorotan => {
  if (!x || typeof x !== "object") return false;
  const { mulai, akhir, catatan } = x as Record<string, unknown>;
  return (
    Number.isInteger(mulai) &&
    Number.isInteger(akhir) &&
    (mulai as number) >= 0 &&
    (catatan === undefined || typeof catatan === "string")
  );
};

/** Dari penyimpanan; yang rusak dibuang satu per satu. */
export const bacaSorotan = (
  x: Record<string, unknown>,
): Partial<Record<KunciTeks, Sorotan[]>> =>
  Object.fromEntries(
    Object.entries(x).flatMap(([teks, daftar]) =>
      /^\d+:\d+$/.test(teks) && Array.isArray(daftar)
        ? [[teks, daftar.filter(sorotanUtuh).reduce(tambahSorotan, [])]]
        : [],
    ),
  );
