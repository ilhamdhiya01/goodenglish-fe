import { TUJUAN_ITP } from "@/const/simulasi-tujuan.constant";
import { nilaiItp } from "@/lib/simulasi/nilai-itp";
import type { BagianItp, SetItp } from "@/lib/simulasi/simulasi.types";
import { type Rentang, skorTotalItp } from "@/lib/simulasi/skor-itp";
import {
  bagianUjian,
  type Jawaban,
  jawabanUjian,
  type Mode,
  type Ujian,
} from "@/lib/simulasi/ujian";

// Hasil dan tujuan simulasi: bentuk yang disimpan, dan yang dihitung darinya.
// Dirancang untuk digabung dari dua perangkat: hasil digabung menurut id
// (isinya tidak pernah berubah), tujuan diambil yang `diubah`-nya terbaru.
// Karena itu "ulangan" tidak disimpan, tetapi dihitung dari semua hasil.

export type Tes = "itp";

export interface HasilSimulasi {
  /** Dari set, mode, dan waktu mulainya: ujian yang sama selalu ber-id sama. */
  id: string;
  tes: Tes;
  set: string;
  mode: Mode;
  /** Kapan bagian pertama dimulai dan bagian terakhir ditutup (milidetik). */
  mulai: number;
  selesai: number;
  /** Per bagian yang dikerjakan, untuk membuka pembahasannya lagi. */
  jawaban: Partial<Record<BagianItp, Jawaban>>;
  /** Jumlah benar, supaya skornya bisa tampil tanpa memuat soalnya. */
  benar: Partial<Record<BagianItp, number>>;
}

export interface TujuanTersimpan {
  /** Id di TUJUAN_ITP. */
  id: string;
  /** Hanya untuk tujuan "isi sendiri"; angka lainnya dibaca dari daftarnya. */
  isi: number | null;
  diubah: number;
}

export interface DataSimulasi {
  hasil: HasilSimulasi[];
  tujuan: Partial<Record<Tes, TujuanTersimpan>>;
}

const objek = (x: unknown): x is Record<string, unknown> =>
  !!x && typeof x === "object" && !Array.isArray(x);
const angka = (x: unknown): x is number =>
  typeof x === "number" && Number.isFinite(x);

const hasilUtuh = (x: unknown): x is HasilSimulasi =>
  objek(x) &&
  [x.id, x.tes, x.set, x.mode].every((s) => typeof s === "string") &&
  angka(x.mulai) &&
  angka(x.selesai) &&
  objek(x.jawaban) &&
  objek(x.benar);

const tujuanUtuh = (x: unknown): x is TujuanTersimpan =>
  objek(x) &&
  typeof x.id === "string" &&
  (x.isi === null || angka(x.isi)) &&
  angka(x.diubah);

/**
 * Data dari penyimpanan. Yang rusak dibuang; hasil dari tes atau set yang
 * tidak dikenal versi ini tetap disimpan.
 */
export const bacaData = (x: unknown): DataSimulasi => {
  const d = objek(x) ? x : {};
  return {
    hasil: Array.isArray(d.hasil) ? d.hasil.filter(hasilUtuh) : [],
    tujuan: objek(d.tujuan)
      ? Object.fromEntries(
          Object.entries(d.tujuan).filter(([, t]) => tujuanUtuh(t)),
        )
      : {},
  };
};

/** Hasil satu ujian; null kalau belum selesai atau bukan dari set ini. */
export const hasilDari = (set: SetItp, ujian: Ujian): HasilSimulasi | null => {
  const nilai = nilaiItp(set, ujian, null);
  if (!nilai) return null;
  const urutan = bagianUjian(ujian.mode);
  const { mulai } = ujian.bagian[urutan[0]]!;
  return {
    id: `${ujian.set}:${ujian.mode}:${mulai}`,
    tes: "itp",
    set: ujian.set,
    mode: ujian.mode,
    mulai,
    selesai: ujian.bagian[urutan.at(-1)!]!.ditutup!,
    jawaban: jawabanUjian(ujian),
    benar: Object.fromEntries(nilai.bagian.map((n) => [n.bagian, n.benar])),
  };
};

const lebihDulu = (a: HasilSimulasi, b: HasilSimulasi) =>
  a.mulai - b.mulai || (a.id < b.id ? -1 : 1);

/** Hasil terakhir satu set di satu mode. */
export const hasilTerakhir = (
  hasil: HasilSimulasi[],
  set: string,
  mode: Mode,
): HasilSimulasi | undefined =>
  hasil
    .filter((h) => h.set === set && h.mode === mode)
    .sort(lebihDulu)
    .at(-1);

/** Sebagian soalnya sudah pernah dikerjakan sebelum ujian ini. */
export const ulangan = (hasil: HasilSimulasi[], h: HasilSimulasi): boolean =>
  hasil.some(
    (x) =>
      x.id !== h.id &&
      x.set === h.set &&
      lebihDulu(x, h) < 0 &&
      bagianUjian(x.mode).some((b) => bagianUjian(h.mode).includes(b)),
  );

/** Perkiraan skor total sebuah ujian penuh. */
export const skorPenuh = (h: HasilSimulasi): Rentang =>
  skorTotalItp({ listening: 0, structure: 0, reading: 0, ...h.benar });

export interface TujuanAktif {
  label: string;
  /** Null = tanpa target. */
  target: number | null;
}

/** Tujuan yang dipilih; null kalau belum memilih atau tujuannya sudah dihapus
 * dari daftar. */
export const tujuanAktif = (
  t: TujuanTersimpan | undefined,
): TujuanAktif | null => {
  const x = TUJUAN_ITP.find((y) => y.id === t?.id);
  if (!x) return null;
  return { label: x.label, target: x.target === "isi" ? t!.isi : x.target };
};
