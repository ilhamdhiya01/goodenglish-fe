import type { HasilSimulasi } from "@/lib/simulasi/data";
import type { BagianIbt, SetIbt, SoalSusun } from "@/lib/simulasi/ibt.types";
import {
  kataBerlubang,
  type SoalDinilaiIbt,
  soalDinilaiIbt,
} from "@/lib/simulasi/soal-ibt";
import { HURUF, NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import {
  kalimatBenar,
  kalimatSusun,
  nilaiSusun,
  potonganDari,
} from "@/lib/simulasi/tulis-bicara-ibt";
import { bagianUjian, type IsiJawaban } from "@/lib/simulasi/ujian";

/** Satu soal Reading atau Listening di pembahasan, juga yang tanpa skor. */
interface SoalBahasBaca extends SoalDinilaiIbt {
  bagian: BagianIbt;
  /** "Listening, Modul 1" */
  letak: string;
}

/** Satu soal Build a Sentence. */
export interface SoalBahasSusun {
  bagian: "writing";
  letak: string;
  no: number;
  tugas: "susun";
  soal: SoalSusun;
  tanpaSkor: false;
  jawab: IsiJawaban | undefined;
  benar: boolean;
}

export type SoalBahasIbt = SoalBahasBaca | SoalBahasSusun;

/** Soal yang dikerjakan di satu hasil, urut seperti saat ujian: Reading,
 * Listening, dan Build a Sentence. Jalur yang tidak dikerjakan tidak ikut. */
export const soalBahasIbt = (
  set: SetIbt,
  hasil: HasilSimulasi,
): SoalBahasIbt[] =>
  bagianUjian(hasil.mode, "ibt").flatMap((bagian): SoalBahasIbt[] => {
    const jawaban = hasil.jawaban[bagian] ?? {};
    if (bagian === "writing")
      return set.writing.susun.map((soal) => ({
        bagian,
        letak: "Writing, Build a Sentence",
        no: soal.no,
        tugas: "susun",
        soal,
        tanpaSkor: false,
        jawab: jawaban[soal.no],
        benar: nilaiSusun(soal, jawaban[soal.no]),
      }));
    if (bagian !== "reading" && bagian !== "listening") return [];
    return soalDinilaiIbt(set, bagian, hasil.jalur?.[bagian], jawaban).map(
      (s) => ({
        ...s,
        bagian,
        letak: `${NAMA_BAGIAN[bagian].pendek}, Modul ${s.modul}`,
      }),
    );
  });

/** Jawaban benarnya, untuk "Kenapa …": "B", atau "“small”". */
export const kunciBahasIbt = (s: SoalBahasIbt): string => {
  if (s.tugas === "susun") return "susunannya begitu";
  const { k, i } = s;
  return k.tugas === "kata"
    ? `“${kataBerlubang(k)[i]}”`
    : HURUF[k.soal[i].kunci];
};

export const alasanBahasIbt = (s: SoalBahasIbt): string =>
  s.tugas === "susun" ? s.soal.bahas : s.k.soal[s.i].bahas;

const tulis = (kalimat: string, akhir: string) =>
  kalimat.charAt(0).toUpperCase() + kalimat.slice(1) + akhir;

/** Kalimat di pembahasan Build a Sentence. Kalau jawabannya benar, `benar`
 * adalah susunan pelajar sendiri. */
export const kalimatBahas = ({
  soal,
  jawab,
  benar,
}: SoalBahasSusun): {
  benar: string;
  /** Susunan lain yang juga diterima. */
  lain: string[];
  /** Susunan pelajar yang salah. */
  salah: string | null;
  /** Potongan yang belum dipakai pelajar. */
  sisa: number;
} => {
  const urutan = potonganDari(jawab);
  const sisa = soal.potongan.length - urutan.length;
  const punya = kalimatSusun(soal, urutan);
  const semua = [...new Set(kalimatBenar(soal))];
  const utama = benar ? punya : semua[0];
  return {
    benar: tulis(utama, soal.akhir),
    lain: semua.filter((x) => x !== utama).map((x) => tulis(x, soal.akhir)),
    salah:
      benar || !urutan.length ? null : tulis(punya, sisa ? " …" : soal.akhir),
    sisa,
  };
};
