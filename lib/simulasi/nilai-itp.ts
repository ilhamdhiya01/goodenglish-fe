import { type Hitungan, hitungBenar } from "@/lib/simulasi/nilai";
import type { BagianItp, SetItp } from "@/lib/simulasi/simulasi.types";
import {
  type Rentang,
  skorBagianItp,
  skorTotalItp,
} from "@/lib/simulasi/skor-itp";
import {
  bagianUjian,
  type Jawaban,
  jawabanUjian,
  type Mode,
  sudahSelesai,
  type Ujian,
} from "@/lib/simulasi/ujian";

export interface NilaiBagian extends Hitungan {
  bagian: BagianItp;
  skor: Rentang;
}

export interface NilaiItp {
  bagian: NilaiBagian[];
  /** Skor total di ujian penuh, skor bagian itu di mode per bagian. */
  skor: Rentang;
  /** Target, atau target ÷ 10 di mode per bagian. */
  patokan: number | null;
  /** Kurangnya batas bawah skor dari patokan; 0 = tercapai. */
  jarak: number | null;
}

const soalBagian = (set: SetItp, bagian: BagianItp) => {
  if (bagian === "listening")
    return set.listening.flatMap((r) =>
      r.soal.map((soal) => ({
        kelompok: `Part ${r.part}`,
        jenis: soal.jenis,
        soal,
      })),
    );
  if (bagian === "structure")
    return set.structure.map((soal) => ({
      kelompok: soal.tipe === "rumpang" ? "Structure" : "Written Expression",
      jenis: soal.jenis,
      soal,
    }));
  return set.reading.flatMap((b) =>
    b.soal.map((soal) => ({ kelompok: "Reading", jenis: soal.jenis, soal })),
  );
};

export const nilaiBagian = (
  set: SetItp,
  bagian: BagianItp,
  jawaban: Jawaban,
): NilaiBagian => {
  const hitungan = hitungBenar(soalBagian(set, bagian), jawaban);
  return { bagian, ...hitungan, skor: skorBagianItp(bagian, hitungan.benar) };
};

/** Nilai dari jawaban tiap bagian di satu mode. */
export const nilaiJawaban = (
  set: SetItp,
  mode: Mode,
  jawaban: Partial<Record<BagianItp, Jawaban>>,
  target: number | null,
): NilaiItp => {
  const bagian = (bagianUjian(mode, "itp") as BagianItp[]).map((b) =>
    nilaiBagian(set, b, jawaban[b] ?? {}),
  );
  const penuh = mode === "penuh";
  const skor = penuh
    ? skorTotalItp(
        Object.fromEntries(bagian.map((n) => [n.bagian, n.benar])) as Record<
          BagianItp,
          number
        >,
      )
    : bagian[0].skor;
  const patokan = target === null || penuh ? target : target / 10;
  const jarak = patokan === null ? null : Math.max(0, patokan - skor[0]);
  return { bagian, skor, patokan, jarak };
};

/** Nilai ujian yang semua bagiannya sudah ditutup; selain itu null. */
export const nilaiItp = (
  set: SetItp,
  ujian: Ujian,
  target: number | null,
): NilaiItp | null =>
  set.id === ujian.set && sudahSelesai(ujian)
    ? nilaiJawaban(set, ujian.mode, jawabanUjian(ujian), target)
    : null;
