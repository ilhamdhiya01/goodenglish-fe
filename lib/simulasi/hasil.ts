import {
  TUJUAN_ITP,
  type TujuanSimulasi,
} from "@/const/simulasi-tujuan.constant";
import type { SetTes } from "@/lib/simulasi/daftar-set";
import type {
  HasilSimulasi,
  NilaiTugas,
  TujuanTersimpan,
  Versi,
} from "@/lib/simulasi/data";
import {
  bandBagianAi,
  jalurUjian,
  type NilaiBagianAiIbt,
  nilaiIbt,
} from "@/lib/simulasi/nilai-ibt";
import { bandAi, nilaiIelts } from "@/lib/simulasi/nilai-ielts";
import { nilaiItp } from "@/lib/simulasi/nilai-itp";
import { nilaiToeic } from "@/lib/simulasi/nilai-toeic";
import type { BagianTes } from "@/lib/simulasi/simulasi.types";
import { bandIbt } from "@/lib/simulasi/skor-ibt";
import { bandBagian, skorTotalIelts } from "@/lib/simulasi/skor-ielts";
import { type Rentang, skorTotalItp } from "@/lib/simulasi/skor-itp";
import { skorTotalToeic } from "@/lib/simulasi/skor-toeic";
import {
  bagianUjian,
  idHasil,
  jawabanUjian,
  type Mode,
  type Ujian,
} from "@/lib/simulasi/ujian";

// Yang dihitung dari hasil dan tujuan simulasi. Bentuk yang disimpan dan
// penggabungannya ada di data.ts. "Ulangan" tidak disimpan, tetapi dihitung
// dari semua hasil, supaya tetap benar setelah digabung.

export type { HasilSimulasi, TujuanTersimpan };

/** Hasil satu ujian; null kalau belum selesai atau bukan dari set ini. */
export const hasilDari = (set: SetTes, ujian: Ujian): HasilSimulasi | null => {
  const [tes, nilai] =
    "structure" in set
      ? (["itp", nilaiItp(set, ujian, null)] as const)
      : "part1" in set
        ? (["toeic", nilaiToeic(set, ujian, null)] as const)
        : "readingAcademic" in set
          ? (["ielts", nilaiIelts(set, ujian, { target: null })] as const)
          : (["ibt", nilaiIbt(set, ujian, null)] as const);
  if (!nilai) return null;
  const ai: NilaiBagianAiIbt[] = "ai" in nilai ? nilai.ai : [];
  const urutan = bagianUjian(ujian.mode, tes);
  const { mulai } = ujian.bagian[urutan[0]]!;
  return {
    id: idHasil(ujian)!,
    tes,
    set: ujian.set,
    mode: ujian.mode,
    ...(ujian.versi && { versi: ujian.versi }),
    ...(tes === "ibt" && { jalur: jalurUjian(ujian) }),
    mulai,
    selesai: ujian.bagian[urutan.at(-1)!]!.ditutup!,
    jawaban: jawabanUjian(ujian),
    benar: Object.fromEntries([
      ...nilai.bagian.map((n) => [n.bagian, n.benar]),
      ...ai.flatMap(({ bagian, susun }) =>
        susun ? [[bagian, susun.benar]] : [],
      ),
    ]),
  };
};

const lebihDulu = (a: HasilSimulasi, b: HasilSimulasi) =>
  a.mulai - b.mulai || (a.id < b.id ? -1 : 1);

/** Hasil terakhir satu set di satu mode. Di IELTS `versi` wajib: tiap versi
 * punya statusnya sendiri. */
export const hasilTerakhir = (
  hasil: HasilSimulasi[],
  set: string,
  mode: Mode,
  versi?: Versi,
): HasilSimulasi | undefined =>
  hasil
    .filter((h) => h.set === set && h.mode === mode && h.versi === versi)
    .sort(lebihDulu)
    .at(-1);

/** Bagian IELTS yang soalnya berbeda di tiap versi. */
const PER_VERSI: BagianTes[] = ["reading", "writing"];

/** Sebagian soalnya sudah pernah dikerjakan sebelum ujian ini. */
export const ulangan = (hasil: HasilSimulasi[], h: HasilSimulasi): boolean =>
  hasil.some(
    (x) =>
      x.id !== h.id &&
      x.set === h.set &&
      lebihDulu(x, h) < 0 &&
      bagianUjian(x.mode, h.tes).some(
        (b) =>
          bagianUjian(h.mode, h.tes).includes(b) &&
          (x.versi === h.versi || !PER_VERSI.includes(b)),
      ),
  );

/** Perkiraan skor total sebuah ujian penuh; null di IELTS dan iBT selama band
 * Writing atau Speaking belum ada. `nilaiAi` = nilai AI hasil ini. Tanpa
 * `teruji` dipakai tetapan tesnya sendiri. */
export const skorPenuh = (
  h: HasilSimulasi,
  nilaiAi: Partial<NilaiTugas> = {},
  teruji?: boolean,
): Rentang | null => {
  if (h.tes === "ielts") {
    const writing = bandAi("writing", nilaiAi, teruji);
    const speaking = bandAi("speaking", nilaiAi, teruji);
    return writing && speaking
      ? skorTotalIelts([
          bandBagian("listening", h.versi!, h.benar.listening ?? 0),
          bandBagian("reading", h.versi!, h.benar.reading ?? 0),
          writing,
          speaking,
        ])
      : null;
  }
  if (h.tes === "ibt") {
    const { reading = 0, listening = 0, writing: susun = 0 } = h.benar;
    const writing = bandBagianAi("writing", susun, nilaiAi, teruji);
    const speaking = bandBagianAi("speaking", 0, nilaiAi, teruji);
    return writing && speaking
      ? skorTotalIelts([
          bandIbt(h.jalur!.reading!, reading),
          bandIbt(h.jalur!.listening!, listening),
          writing,
          speaking,
        ])
      : null;
  }
  return h.tes === "toeic"
    ? skorTotalToeic({ listening: 0, reading: 0, ...h.benar })
    : skorTotalItp({ listening: 0, structure: 0, reading: 0, ...h.benar });
};

export interface TujuanAktif {
  label: string;
  /** Null = tanpa target. */
  target: number | null;
  /** Lihat TujuanSimulasi. */
  tertulis?: string;
  /** Targetnya berlaku di tiap bagian, bukan untuk skor total. */
  tiapBagian?: true;
  /** Selalu ada di IELTS. */
  versi?: Versi;
}

/** Tujuan yang dipilih; null kalau belum memilih atau tujuannya sudah dihapus
 * dari daftar. */
export const tujuanAktif = (
  t: TujuanTersimpan | undefined,
  daftar: TujuanSimulasi[] = TUJUAN_ITP,
): TujuanAktif | null => {
  const x = daftar.find((y) => y.id === t?.id);
  if (!x) return null;
  const versi = x.versi?.find((v) => v === t!.versi) ?? x.versi?.[0];
  return {
    label: x.label,
    target: x.target === "isi" ? t!.isi : x.target,
    ...(x.tertulis && { tertulis: x.tertulis }),
    ...(x.tiapBagian && { tiapBagian: x.tiapBagian }),
    ...(versi && { versi }),
  };
};
