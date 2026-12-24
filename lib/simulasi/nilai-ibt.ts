import type { Jalur } from "@/lib/simulasi/data";
import type { BagianIbt, SetIbt } from "@/lib/simulasi/ibt.types";
import {
  type Hitungan,
  hitungBenar,
  type Letak,
  letakPatokan,
} from "@/lib/simulasi/nilai";
import { bandIbt } from "@/lib/simulasi/skor-ibt";
import type { Rentang } from "@/lib/simulasi/skor-itp";
import { soalDinilaiIbt } from "@/lib/simulasi/soal-ibt";
import { NAMA_TUGAS_IBT } from "@/lib/simulasi/tampilan-ibt";
import {
  bagianUjian,
  type Jawaban,
  jawabanUjian,
  type Mode,
  sudahSelesai,
  type Ujian,
} from "@/lib/simulasi/ujian";

/** Hanya soal berskor. Di `perJenis`, `kelompok` = jenis tugasnya ("Academic
 * Talk") dan `jenis` = "Modul 1" atau "Modul 2". */
export interface NilaiBagianIbt extends Hitungan {
  bagian: BagianIbt;
  jalur: Jalur;
  skor: Rentang;
  /** Letak target terhadap band bagian ini; hanya di mode per bagian. */
  letak: Letak | null;
}

export interface NilaiIbt {
  bagian: NilaiBagianIbt[];
  /** Mode per bagian: band bagian itu. Ujian penuh: null sampai Writing dan
   * Speaking ada (Tahap 4b). */
  skor: Rentang | null;
}

type JalurBagian = Partial<Record<BagianIbt, Jalur>>;

export const nilaiBagianIbt = (
  set: SetIbt,
  bagian: BagianIbt,
  jalur: Jalur,
  jawaban: Jawaban,
  target: number | null = null,
): NilaiBagianIbt => {
  const hitungan = hitungBenar(
    soalDinilaiIbt(set, bagian, jalur, jawaban)
      .filter((s) => !s.tanpaSkor)
      .map(({ no, modul, tugas, benar }) => ({
        kelompok: NAMA_TUGAS_IBT[tugas].nama,
        jenis: `Modul ${modul}`,
        soal: { no },
        benar,
      })),
    jawaban,
  );
  const skor = bandIbt(jalur, hitungan.benar);
  return {
    bagian,
    jalur,
    ...hitungan,
    skor,
    letak: target === null ? null : letakPatokan(target, skor),
  };
};

/** Nilai dari jawaban dan jalur tiap bagian di satu mode. */
export const nilaiJawabanIbt = (
  set: SetIbt,
  mode: Mode,
  jawaban: Partial<Record<BagianIbt, Jawaban>>,
  jalur: JalurBagian,
  target: number | null,
): NilaiIbt => {
  const penuh = mode === "penuh";
  const bagian = (bagianUjian(mode, "ibt") as BagianIbt[]).map((b) =>
    nilaiBagianIbt(
      set,
      b,
      jalur[b]!,
      jawaban[b] ?? {},
      // Di mode per bagian patokannya target itu sendiri (RENCANA bagian 4).
      penuh ? null : target,
    ),
  );
  return { bagian, skor: penuh ? null : bagian[0].skor };
};

export const jalurUjian = ({ bagian }: Ujian): JalurBagian => ({
  ...(bagian.reading?.modul?.dua && {
    reading: bagian.reading.modul.dua.jalur,
  }),
  ...(bagian.listening?.modul?.dua && {
    listening: bagian.listening.modul.dua.jalur,
  }),
});

/** Nilai ujian yang semua bagiannya sudah ditutup; selain itu null. */
export const nilaiIbt = (
  set: SetIbt,
  ujian: Ujian,
  target: number | null,
): NilaiIbt | null =>
  set.id === ujian.set && sudahSelesai(ujian)
    ? nilaiJawabanIbt(
        set,
        ujian.mode,
        jawabanUjian(ujian),
        jalurUjian(ujian),
        target,
      )
    : null;
