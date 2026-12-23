import type { BagianItp, SetItp } from "@/lib/simulasi/simulasi.types";
import {
  type Rentang,
  skorBagianItp,
  skorTotalItp,
} from "@/lib/simulasi/skor-itp";
import { bagianUjian, type Jawaban, type Ujian } from "@/lib/simulasi/ujian";

interface BenarJenis {
  /** "Part A", "Written Expression", dan seterusnya. */
  kelompok: string;
  jenis: string;
  benar: number;
  jumlah: number;
}

export interface NilaiBagian {
  bagian: BagianItp;
  benar: number;
  kosong: number;
  jumlah: number;
  skor: Rentang;
  /** Urut seperti kemunculannya di soal. */
  perJenis: BenarJenis[];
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
      r.soal.map((soal) => ({ kelompok: `Part ${r.part}`, soal })),
    );
  if (bagian === "structure")
    return set.structure.map((soal) => ({
      kelompok: soal.tipe === "rumpang" ? "Structure" : "Written Expression",
      soal,
    }));
  return set.reading.flatMap((b) =>
    b.soal.map((soal) => ({ kelompok: "Reading", soal })),
  );
};

export const nilaiBagian = (
  set: SetItp,
  bagian: BagianItp,
  jawaban: Jawaban,
): NilaiBagian => {
  const semua = soalBagian(set, bagian);
  const perJenis: BenarJenis[] = [];
  let benar = 0;
  let kosong = 0;
  semua.forEach(({ kelompok, soal }) => {
    let baris = perJenis.find(
      (j) => j.kelompok === kelompok && j.jenis === soal.jenis,
    );
    if (!baris) {
      baris = { kelompok, jenis: soal.jenis, benar: 0, jumlah: 0 };
      perJenis.push(baris);
    }
    baris.jumlah++;
    if (jawaban[soal.no] === undefined) kosong++;
    if (jawaban[soal.no] === soal.kunci) {
      benar++;
      baris.benar++;
    }
  });
  return {
    bagian,
    benar,
    kosong,
    jumlah: semua.length,
    skor: skorBagianItp(bagian, benar),
    perJenis,
  };
};

/** Nilai ujian yang semua bagiannya sudah ditutup; selain itu null. */
export const nilaiItp = (
  set: SetItp,
  ujian: Ujian,
  target: number | null,
): NilaiItp | null => {
  const urutan = bagianUjian(ujian.mode);
  if (set.id !== ujian.set || urutan.some((b) => !ujian.bagian[b]?.ditutup))
    return null;
  const bagian = urutan.map((b) =>
    nilaiBagian(set, b, ujian.bagian[b]!.jawaban),
  );
  const penuh = ujian.mode === "penuh";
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
