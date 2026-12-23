import {
  TUJUAN_ITP,
  type TujuanSimulasi,
} from "@/const/simulasi-tujuan.constant";
import type { HasilSimulasi, TujuanTersimpan } from "@/lib/simulasi/data";
import { nilaiItp } from "@/lib/simulasi/nilai-itp";
import { nilaiToeic } from "@/lib/simulasi/nilai-toeic";
import type { SetItp } from "@/lib/simulasi/simulasi.types";
import { type Rentang, skorTotalItp } from "@/lib/simulasi/skor-itp";
import { skorTotalToeic } from "@/lib/simulasi/skor-toeic";
import type { SetToeic } from "@/lib/simulasi/toeic.types";
import {
  bagianUjian,
  jawabanUjian,
  type Mode,
  type Ujian,
} from "@/lib/simulasi/ujian";

// Yang dihitung dari hasil dan tujuan simulasi. Bentuk yang disimpan dan
// penggabungannya ada di data.ts. "Ulangan" tidak disimpan, tetapi dihitung
// dari semua hasil, supaya tetap benar setelah digabung.

export type { HasilSimulasi, TujuanTersimpan };

/** Hasil satu ujian; null kalau belum selesai atau bukan dari set ini. */
export const hasilDari = (
  set: SetItp | SetToeic,
  ujian: Ujian,
): HasilSimulasi | null => {
  const tes = "structure" in set ? "itp" : "toeic";
  const nilai =
    "structure" in set
      ? nilaiItp(set, ujian, null)
      : nilaiToeic(set, ujian, null);
  if (!nilai) return null;
  const urutan = bagianUjian(ujian.mode, tes);
  const { mulai } = ujian.bagian[urutan[0]]!;
  return {
    id: `${ujian.set}:${ujian.mode}:${mulai}`,
    tes,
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
      bagianUjian(x.mode, h.tes).some((b) =>
        bagianUjian(h.mode, h.tes).includes(b),
      ),
  );

/** Perkiraan skor total sebuah ujian penuh. */
export const skorPenuh = (h: HasilSimulasi): Rentang =>
  h.tes === "toeic"
    ? skorTotalToeic({ listening: 0, reading: 0, ...h.benar })
    : skorTotalItp({ listening: 0, structure: 0, reading: 0, ...h.benar });

export interface TujuanAktif {
  label: string;
  /** Null = tanpa target. */
  target: number | null;
}

/** Tujuan yang dipilih; null kalau belum memilih atau tujuannya sudah dihapus
 * dari daftar. */
export const tujuanAktif = (
  t: TujuanTersimpan | undefined,
  daftar: TujuanSimulasi[] = TUJUAN_ITP,
): TujuanAktif | null => {
  const x = daftar.find((y) => y.id === t?.id);
  if (!x) return null;
  return { label: x.label, target: x.target === "isi" ? t!.isi : x.target };
};
