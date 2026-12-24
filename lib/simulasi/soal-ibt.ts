import type { Jalur } from "@/lib/simulasi/data";
import type {
  BagianIbt,
  KelompokIbt,
  KelompokKata,
  SetIbt,
  TugasIbt,
} from "@/lib/simulasi/ibt.types";
import { pilihJalur } from "@/lib/simulasi/skor-ibt";
import type { IsiJawaban, Jawaban } from "@/lib/simulasi/ujian";

// Membaca isi satu set iBT: lubang di Complete the Words, soal tiap modul, dan
// menilai jawabannya.

// ── Complete the Words ───────────────────────────────────────────────────────

const LUBANG = /\[([^[\]]*)\]/;

/**
 * Paruh akhir kata dihapus. Kalau hurufnya ganjil, yang dihapus lebih banyak
 * satu huruf, seperti di mock: "small" → "sm" + "all", "the" → "t" + "he".
 */
export const pecahKata = (kata: string): { tampil: string; hilang: string } => {
  const n = Math.floor(kata.length / 2);
  return { tampil: kata.slice(0, n), hilang: kata.slice(n) };
};

/** Kata utuh di tiap lubang, urut. */
export const kataBerlubang = ({
  paragraf,
}: Pick<KelompokKata, "paragraf">): string[] =>
  paragraf.split(LUBANG).filter((_, i) => i % 2);

export type PotonganKata =
  | { teks: string }
  | { no: number; kata: string; tampil: string; hilang: string };

/** Paragrafnya dipotong di tiap lubang, untuk digambar. */
export const potonganKata = (k: KelompokKata): PotonganKata[] =>
  k.paragraf
    .split(LUBANG)
    .map((x, i): PotonganKata =>
      i % 2
        ? { no: k.soal[(i - 1) / 2].no, kata: x, ...pecahKata(x) }
        : { teks: x },
    )
    .filter((p) => !("teks" in p) || p.teks);

/** Ketikan = huruf yang hilang saja. Huruf besar kecil diabaikan, salah eja
 * salah. */
export const nilaiKata = (kata: string, ketikan: string): boolean =>
  ketikan.normalize("NFC").trim().toLowerCase() ===
  pecahKata(kata).hilang.toLowerCase();

// ── Modul ────────────────────────────────────────────────────────────────────

export type Modul = 1 | 2;

/** Kelompok yang dikerjakan di satu jalur, urut. Tanpa `jalur` hanya modul 1. */
export const kelompokIbt = (
  set: SetIbt,
  bagian: BagianIbt,
  jalur?: Jalur,
): { modul: Modul; k: KelompokIbt }[] => {
  const b = set[bagian];
  return [
    ...b.modul1.map((k) => ({ modul: 1 as const, k })),
    ...(jalur ? b[jalur].map((k) => ({ modul: 2 as const, k })) : []),
  ];
};

export const nomorIbt = (kelompok: KelompokIbt[]): number[] =>
  kelompok.flatMap((k) => k.soal.map((s) => s.no));

const jawabanBenar = (
  k: KelompokIbt,
  i: number,
  jawab: IsiJawaban | undefined,
): boolean =>
  k.tugas === "kata"
    ? typeof jawab === "string" && nilaiKata(kataBerlubang(k)[i], jawab)
    : jawab === k.soal[i].kunci;

export interface SoalDinilaiIbt {
  no: number;
  modul: Modul;
  tugas: TugasIbt;
  k: KelompokIbt;
  /** Urutannya di `k.soal`. */
  i: number;
  tanpaSkor: boolean;
  jawab: IsiJawaban | undefined;
  benar: boolean;
}

/** Semua soal yang dikerjakan di satu bagian, urut nomor, juga yang tanpa
 * skor. */
export const soalDinilaiIbt = (
  set: SetIbt,
  bagian: BagianIbt,
  jalur: Jalur | undefined,
  jawaban: Jawaban,
): SoalDinilaiIbt[] =>
  kelompokIbt(set, bagian, jalur).flatMap(({ modul, k }) =>
    k.soal.map(({ no }, i) => ({
      no,
      modul,
      tugas: k.tugas,
      k,
      i,
      tanpaSkor: !!k.tanpaSkor,
      jawab: jawaban[no],
      benar: jawabanBenar(k, i, jawaban[no]),
    })),
  );

/** Jalur modul 2 dari jawaban modul 1. */
export const jalurDari = (
  set: SetIbt,
  bagian: BagianIbt,
  jawaban: Jawaban,
): Jalur => {
  const berskor = soalDinilaiIbt(set, bagian, undefined, jawaban).filter(
    (s) => !s.tanpaSkor,
  );
  return pilihJalur(berskor.filter((s) => s.benar).length, berskor.length);
};
