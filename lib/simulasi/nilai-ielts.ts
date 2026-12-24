import type { NilaiAi, TugasAi, Versi } from "@/lib/simulasi/data";
import type {
  BagianAi,
  BagianIelts,
  SetIelts,
} from "@/lib/simulasi/ielts.types";
import {
  type Hitungan,
  hitungBenar,
  type Letak,
  letakPatokan,
} from "@/lib/simulasi/nilai";
import {
  BAND_AI_TERUJI,
  bandBagian,
  bandWriting,
  rentangBand,
  skorTotalIelts,
} from "@/lib/simulasi/skor-ielts";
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

/** Nilai AI satu ujian; tugas yang belum dinilai tidak ada. */
export type NilaiAiUjian = Partial<Record<TugasAi, NilaiAi>>;

export interface NilaiBagianAi {
  bagian: BagianAi;
  /** Null selama belum dinilai lengkap, atau penilainya belum teruji. */
  skor: Rentang | null;
  letak: Letak | null;
}

export interface NilaiIelts {
  /** Listening dan Reading. */
  bagian: NilaiBagianIelts[];
  /** Writing dan Speaking. */
  ai: NilaiBagianAi[];
  /** Mode per bagian: band bagian itu. Ujian penuh: rata-rata keempatnya, null
   * selama band Writing atau Speaking belum ada. */
  skor: Rentang | null;
}

/** Rentang band Writing atau Speaking dari penilai AI. Hanya di sini angkanya
 * dikeluarkan, supaya BAND_AI_TERUJI berlaku di semua layar. */
export const bandAi = (
  bagian: BagianAi,
  nilai: NilaiAiUjian,
  teruji = BAND_AI_TERUJI,
): Rentang | null => {
  if (!teruji) return null;
  if (bagian === "speaking")
    return nilai.speaking ? rentangBand(nilai.speaking.band) : null;
  const [satu, dua] = [nilai["writing-1"], nilai["writing-2"]];
  return satu && dua ? rentangBand(bandWriting(satu.band, dua.band)) : null;
};

/** Kriteria satu tugas dengan band-nya, dan rata-ratanya dibulatkan ke
 * setengah terdekat. Band null selama penilainya belum teruji. */
export const bandTugas = (
  { band, kriteria }: NilaiAi,
  teruji = BAND_AI_TERUJI,
): {
  band: number | null;
  kriteria: { id: string; band: number | null; catatan: string }[];
} => ({
  band: teruji ? Math.floor(band * 2 + 0.5) / 2 : null,
  kriteria: kriteria.map((k) => ({ ...k, band: teruji ? k.band : null })),
});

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
  nilaiAi: NilaiAiUjian = {},
  teruji = BAND_AI_TERUJI,
): NilaiIelts => {
  const penuh = mode === "penuh";
  // Di mode per bagian patokannya target itu sendiri (RENCANA bagian 4).
  const target = !penuh || tujuan.tiapBagian ? tujuan.target : null;
  const urutan = bagianUjian(mode, "ielts") as (BagianIelts | BagianAi)[];
  const bagian = urutan.flatMap((b) =>
    b === "writing" || b === "speaking"
      ? []
      : [nilaiBagianIelts(set, versi, b, jawaban[b] ?? {}, target)],
  );
  const ai = urutan.flatMap((b): NilaiBagianAi[] => {
    if (b !== "writing" && b !== "speaking") return [];
    const skor = bandAi(b, nilaiAi, teruji);
    return [
      {
        bagian: b,
        skor,
        letak: target === null || !skor ? null : letakPatokan(target, skor),
      },
    ];
  });
  const skor = [...bagian, ...ai].flatMap((n) => (n.skor ? [n.skor] : []));
  return {
    bagian,
    ai,
    skor:
      skor.length < urutan.length
        ? null
        : penuh
          ? skorTotalIelts(skor)
          : skor[0],
  };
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
