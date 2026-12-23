import { type Hitungan, hitungBenar } from "@/lib/simulasi/nilai";
import { barisNilai } from "@/lib/simulasi/saran-itp";
import type { Rentang } from "@/lib/simulasi/skor-itp";
import { skorBagianToeic, skorTotalToeic } from "@/lib/simulasi/skor-toeic";
import { soalBagianToeic } from "@/lib/simulasi/soal-toeic";
import type { BagianToeic, SetToeic } from "@/lib/simulasi/toeic.types";
import {
  bagianUjian,
  type Jawaban,
  jawabanUjian,
  type Mode,
  sudahSelesai,
  type Ujian,
} from "@/lib/simulasi/ujian";

export interface NilaiBagianToeic extends Hitungan {
  bagian: BagianToeic;
  skor: Rentang;
}

export interface NilaiToeic {
  bagian: NilaiBagianToeic[];
  /** Skor total di ujian penuh, skor bagian itu di mode per bagian. */
  skor: Rentang;
  /** Target, atau setengahnya (dibulatkan ke kelipatan 5) di mode per
   * bagian. */
  patokan: number | null;
  /**
   * Letak patokan terhadap rentang skor. "bawah" = seluruh rentang sudah
   * mencapainya, "dalam" = mungkin tercapai, "atas" = belum tercapai.
   */
  letak: "bawah" | "dalam" | "atas" | null;
  /** Kurangnya batas atas skor dari patokan; 0 kalau tidak di atas rentang. */
  jarak: number | null;
}

export const nilaiBagianToeic = (
  set: SetToeic,
  bagian: BagianToeic,
  jawaban: Jawaban,
): NilaiBagianToeic => {
  const hitungan = hitungBenar(
    soalBagianToeic(set, bagian).map((s) => ({
      ...s,
      kelompok: `Part ${s.part}`,
    })),
    jawaban,
  );
  return { bagian, ...hitungan, skor: skorBagianToeic(hitungan.benar) };
};

/** Nilai dari jawaban tiap bagian di satu mode. */
export const nilaiJawabanToeic = (
  set: SetToeic,
  mode: Mode,
  jawaban: Partial<Record<BagianToeic, Jawaban>>,
  target: number | null,
): NilaiToeic => {
  const bagian = (bagianUjian(mode, "toeic") as BagianToeic[]).map((b) =>
    nilaiBagianToeic(set, b, jawaban[b] ?? {}),
  );
  const penuh = mode === "penuh";
  const skor = penuh
    ? skorTotalToeic({
        listening: bagian[0].benar,
        reading: bagian[1].benar,
      })
    : bagian[0].skor;
  if (target === null)
    return { bagian, skor, patokan: null, letak: null, jarak: null };
  const patokan = penuh ? target : Math.round(target / 10) * 5;
  const letak =
    patokan <= skor[0] ? "bawah" : patokan <= skor[1] ? "dalam" : "atas";
  return {
    bagian,
    skor,
    patokan,
    letak,
    jarak: Math.max(0, patokan - skor[1]),
  };
};

/** Nilai ujian yang semua bagiannya sudah ditutup; selain itu null. */
export const nilaiToeic = (
  set: SetToeic,
  ujian: Ujian,
  target: number | null,
): NilaiToeic | null =>
  set.id === ujian.set && sudahSelesai(ujian)
    ? nilaiJawabanToeic(set, ujian.mode, jawabanUjian(ujian), target)
    : null;

export interface SaranToeic {
  bagian: BagianToeic;
  /** "Part 7" */
  part: string;
  benar: number;
  jumlah: number;
}

/**
 * "Paling cepat naik lewat": bagian dengan salah terbanyak, lalu part dengan
 * salah terbanyak di dalamnya. Di sana ruang naiknya paling besar. Tabel skor
 * tidak dipakai seperti di ITP: batas tiap sepuluh jawaban itu buatan sendiri,
 * jadi "tinggal 1 soal lagi" di sana tidak berarti apa-apa. Kalau dua bagian
 * sama, dipilih yang punya part dengan salah lebih banyak. Null kalau semuanya
 * benar.
 */
export const saranToeic = (bagian: NilaiBagianToeic[]): SaranToeic | null => {
  const salah = (x: { benar: number; jumlah: number }) => x.jumlah - x.benar;
  const calon = bagian.map((n) => ({
    n,
    part: barisNilai(n).sort((a, b) => salah(b) - salah(a))[0],
  }));
  const { n, part } = calon.sort(
    (a, b) => salah(b.n) - salah(a.n) || salah(b.part) - salah(a.part),
  )[0];
  if (!salah(n)) return null;
  return {
    bagian: n.bagian,
    part: part.nama,
    benar: part.benar,
    jumlah: part.jumlah,
  };
};
