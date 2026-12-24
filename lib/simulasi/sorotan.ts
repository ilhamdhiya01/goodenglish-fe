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

/** Memotong satu tulisan di batas sorotannya. `mulai` = letaknya di teks
 * polos. `ujung` = sorotannya berakhir di potongan ini. */
export const pecahSorotan = (
  teks: string,
  mulai: number,
  daftar: Sorotan[],
): { teks: string; sorotan: Sorotan | null; ujung: boolean }[] => {
  const hasil: ReturnType<typeof pecahSorotan> = [];
  let i = 0;
  const potong = (sampai: number, sorotan: Sorotan | null) => {
    if (sampai <= i) return;
    hasil.push({
      teks: teks.slice(i, sampai),
      sorotan,
      ujung: !!sorotan && sorotan.akhir <= mulai + sampai,
    });
    i = sampai;
  };
  daftar.forEach((s) => {
    potong(Math.min(s.mulai - mulai, teks.length), null);
    potong(Math.min(s.akhir - mulai, teks.length), s);
  });
  potong(teks.length, null);
  return hasil;
};

type Rentang = Pick<Sorotan, "mulai" | "akhir">;

/** Membuang spasi di kedua ujung pilihan; null kalau tidak ada isinya. */
export const rapikanRentang = (
  polos: string,
  { mulai, akhir }: Rentang,
): Rentang | null => {
  const isi = polos.slice(mulai, akhir);
  if (!isi.trim()) return null;
  return {
    mulai: mulai + isi.length - isi.trimStart().length,
    akhir: akhir - isi.length + isi.trimEnd().length,
  };
};

/**
 * Memilih teks dengan keyboard, kata demi kata: ke kata berikutnya atau
 * sebelumnya, atau dengan `perluas` menambah dan mengurangi kata di ujungnya.
 * Tanpa pilihan mulai dari `dari`. Null kalau katanya sudah habis.
 */
export const geserKata = (
  polos: string,
  kini: Rentang | null,
  arah: 1 | -1,
  perluas: boolean,
  dari = 0,
): Rentang | null => {
  const kata = [
    ...polos.matchAll(/[\p{L}\p{N}]+(?:[’'.,:-][\p{L}\p{N}]+)*/gu),
  ].map((m) => ({ mulai: m.index, akhir: m.index + m[0].length }));
  if (!kini) return kata.find((k) => k.mulai >= dari) ?? null;
  if (arah === 1) {
    const k = kata.find((x) => x.mulai >= kini.akhir);
    return k ? { mulai: perluas ? kini.mulai : k.mulai, akhir: k.akhir } : null;
  }
  if (!perluas) return kata.findLast((x) => x.akhir <= kini.mulai) ?? null;
  const k = kata.findLast((x) => x.akhir < kini.akhir && x.mulai >= kini.mulai);
  return k ? { mulai: kini.mulai, akhir: k.akhir } : null;
};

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
