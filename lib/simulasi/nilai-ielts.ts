import type { Versi } from "@/lib/simulasi/data";
import type { BagianIelts, SetIelts } from "@/lib/simulasi/ielts.types";
import {
  type Hitungan,
  hitungBenar,
  type Letak,
  letakPatokan,
} from "@/lib/simulasi/nilai";
import { bandBagian } from "@/lib/simulasi/skor-ielts";
import type { Rentang } from "@/lib/simulasi/skor-itp";
import { soalDinilai } from "@/lib/simulasi/soal-ielts";
import {
  bagianUjian,
  type Jawaban,
  jawabanUjian,
  type Mode,
  sudahSelesai,
  type Ujian,
} from "@/lib/simulasi/ujian";

export interface NilaiBagianIelts extends Hitungan {
  bagian: BagianIelts;
  skor: Rentang;
  /** Letak target terhadap band bagian ini. Hanya ada kalau targetnya berlaku
   * di bagian ini: mode per bagian, atau tujuan dengan target di tiap bagian. */
  letak: Letak | null;
}

export interface NilaiIelts {
  bagian: NilaiBagianIelts[];
  /** Mode per bagian: band bagian itu. Ujian penuh: null sampai Writing dan
   * Speaking ada (Tahap 3b). */
  skor: Rentang | null;
}

export const nilaiBagianIelts = (
  set: SetIelts,
  versi: Versi,
  bagian: BagianIelts,
  jawaban: Jawaban,
  target: number | null = null,
): NilaiBagianIelts => {
  const hitungan = hitungBenar(
    soalDinilai(set, versi, bagian, jawaban).map((s) => ({
      ...s,
      soal: { no: s.no },
    })),
    jawaban,
  );
  const skor = bandBagian(bagian, versi, hitungan.benar);
  return {
    bagian,
    ...hitungan,
    skor,
    letak: target === null ? null : letakPatokan(target, skor),
  };
};

/** Nilai dari jawaban tiap bagian di satu mode. */
export const nilaiJawabanIelts = (
  set: SetIelts,
  versi: Versi,
  mode: Mode,
  jawaban: Partial<Record<BagianIelts, Jawaban>>,
  tujuan: { target: number | null; tiapBagian?: boolean },
): NilaiIelts => {
  const penuh = mode === "penuh";
  // Di mode per bagian patokannya target itu sendiri (RENCANA bagian 4).
  const target = !penuh || tujuan.tiapBagian ? tujuan.target : null;
  const bagian = (bagianUjian(mode, "ielts") as BagianIelts[]).map((b) =>
    nilaiBagianIelts(set, versi, b, jawaban[b] ?? {}, target),
  );
  return { bagian, skor: penuh ? null : bagian[0].skor };
};

/** Nilai ujian yang semua bagiannya sudah ditutup; selain itu null. */
export const nilaiIelts = (
  set: SetIelts,
  ujian: Ujian,
  tujuan: { target: number | null; tiapBagian?: boolean },
): NilaiIelts | null =>
  set.id === ujian.set && sudahSelesai(ujian)
    ? nilaiJawabanIelts(
        set,
        ujian.versi!,
        ujian.mode,
        jawabanUjian(ujian),
        tujuan,
      )
    : null;
