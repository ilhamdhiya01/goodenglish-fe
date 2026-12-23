import type { BagianItp } from "@/lib/simulasi/simulasi.types";
import type { Jawaban, Mode } from "@/lib/simulasi/ujian";

// Bentuk dokumen progres `simulasi` (hasil dan tujuan), cara membacanya, dan
// cara menggabungkannya dari dua perangkat. Dimuat di semua halaman lewat
// sinkron progres, jadi jangan mengimpor tabel skor atau soal di sini.

export type Tes = "itp" | "toeic" | "ielts";

/** Versi IELTS: Academic atau General Training. Tes lain tidak punya versi. */
export type Versi = "academic" | "umum";

export const adalahVersi = (x: unknown): x is Versi =>
  x === "academic" || x === "umum";

export interface HasilSimulasi {
  /** Dari set, mode, dan waktu mulainya: ujian yang sama selalu ber-id sama. */
  id: string;
  tes: Tes;
  set: string;
  mode: Mode;
  /** Selalu ada di IELTS. */
  versi?: Versi;
  /** Kapan bagian pertama dimulai dan bagian terakhir ditutup (milidetik). */
  mulai: number;
  selesai: number;
  /** Per bagian yang dikerjakan, untuk membuka pembahasannya lagi. */
  jawaban: Partial<Record<BagianItp, Jawaban>>;
  /** Jumlah benar, supaya skornya bisa tampil tanpa memuat soalnya. */
  benar: Partial<Record<BagianItp, number>>;
}

export interface TujuanTersimpan {
  /** Id di daftar tujuan tesnya (simulasi-tujuan.constant.ts). */
  id: string;
  /** Hanya untuk tujuan "isi sendiri"; angka lainnya dibaca dari daftarnya. */
  isi: number | null;
  /** IELTS: versi yang dipilih, untuk tujuan yang membolehkan keduanya. */
  versi?: Versi;
  diubah: number;
}

export interface DataSimulasi {
  hasil: HasilSimulasi[];
  tujuan: Partial<Record<Tes, TujuanTersimpan>>;
}

type Objek = Record<string, unknown>;

/** Dokumen apa adanya, termasuk isi dari versi aplikasi yang lebih baru. */
export type DokumenSimulasi = Objek & {
  hasil: (Objek & { id: string })[];
  tujuan: Objek;
};

const objek = (x: unknown): x is Objek =>
  !!x && typeof x === "object" && !Array.isArray(x);
const angka = (x: unknown): x is number =>
  typeof x === "number" && Number.isFinite(x);

const hasilUtuh = (x: unknown): x is HasilSimulasi =>
  objek(x) &&
  [x.id, x.tes, x.set, x.mode].every((s) => typeof s === "string") &&
  angka(x.mulai) &&
  angka(x.selesai) &&
  objek(x.jawaban) &&
  objek(x.benar) &&
  (x.tes !== "ielts" || adalahVersi(x.versi));

const tujuanUtuh = (x: unknown): x is TujuanTersimpan =>
  objek(x) &&
  typeof x.id === "string" &&
  (x.isi === null || angka(x.isi)) &&
  angka(x.diubah);

/** Yang bisa ditampilkan versi ini. Hanya untuk dibaca: yang disimpan lagi
 * harus dokumennya (bacaDokumen), supaya isi yang tidak dikenal tetap ada. */
export const bacaData = (x: unknown): DataSimulasi => {
  const d = bacaDokumen(x);
  return {
    hasil: (d.hasil as unknown[]).filter(hasilUtuh),
    tujuan: Object.fromEntries(
      Object.entries(d.tujuan).filter(([, t]) => tujuanUtuh(t)),
    ),
  };
};

export const bacaDokumen = (x: unknown): DokumenSimulasi => {
  const d = objek(x) ? x : {};
  return {
    ...d,
    hasil: Array.isArray(d.hasil)
      ? d.hasil.filter((h) => objek(h) && typeof h.id === "string")
      : [],
    tujuan: objek(d.tujuan) ? d.tujuan : {},
  };
};

const diubah = (t: unknown) => (objek(t) && angka(t.diubah) ? t.diubah : 0);

/**
 * Gabungan dua perangkat: semua hasil dari kedua sisi menurut id (isinya tidak
 * pernah berubah), dan per tes tujuan yang terakhir diubah. Isi lain yang
 * tidak dikenal versi ini diambil dari server: perangkat ini tidak mungkin
 * mengubahnya.
 */
export const gabungSimulasi = (
  sini: unknown,
  server: unknown,
): DokumenSimulasi => {
  const m = bacaDokumen(sini);
  const t = bacaDokumen(server);
  const ada = new Set(t.hasil.map((h) => h.id));
  const tujuan = { ...m.tujuan, ...t.tujuan };
  for (const [tes, x] of Object.entries(m.tujuan))
    if (diubah(x) > diubah(t.tujuan[tes])) tujuan[tes] = x;
  return {
    ...m,
    ...t,
    hasil: [...t.hasil, ...m.hasil.filter((h) => !ada.has(h.id))],
    tujuan,
  };
};
