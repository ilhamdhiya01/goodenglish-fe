import type { HasilSimulasi } from "@/lib/simulasi/hasil";
import type {
  Bacaan,
  BagianItp,
  Rekaman,
  SetItp,
  SoalBaca,
  SoalDengar,
  SoalRumpang,
  SoalSalah,
} from "@/lib/simulasi/simulasi.types";
import { pecahKalimat } from "@/lib/simulasi/tampilan-itp";
import { bagianUjian, type Pilihan } from "@/lib/simulasi/ujian";

/** Satu soal di pembahasan, dengan bahan yang dibutuhkannya. */
export type SoalBahas = {
  /** "Listening, Part A" */
  letak: string;
  /** Kosong kalau tidak dijawab. */
  jawab?: Pilihan;
  pilihan: readonly string[];
} & (
  | { bagian: "listening"; soal: SoalDengar; rekaman: Rekaman }
  | { bagian: "structure"; soal: SoalRumpang | SoalSalah }
  | { bagian: "reading"; soal: SoalBaca; bacaan: Bacaan }
);

const semuaSoal = (set: SetItp, bagian: BagianItp): SoalBahas[] => {
  if (bagian === "listening")
    return set.listening.flatMap((rekaman) =>
      rekaman.soal.map((soal) => ({
        bagian,
        letak: `Listening, Part ${rekaman.part}`,
        pilihan: soal.pilihan,
        soal,
        rekaman,
      })),
    );
  if (bagian === "structure")
    return set.structure.map((soal) => ({
      bagian,
      letak: soal.tipe === "rumpang" ? "Structure" : "Written Expression",
      pilihan:
        soal.tipe === "rumpang"
          ? soal.pilihan
          : pecahKalimat(soal.kalimat).flatMap((p) =>
              p.pilihan === null ? [] : [p.teks],
            ),
      soal,
    }));
  return set.reading.flatMap((bacaan) =>
    bacaan.soal.map((soal) => ({
      bagian,
      letak: "Reading",
      pilihan: soal.pilihan,
      soal,
      bacaan,
    })),
  );
};

/** Semua soal satu hasil beserta jawabannya, urut seperti saat ujian. */
export const soalBahas = (set: SetItp, hasil: HasilSimulasi): SoalBahas[] =>
  (bagianUjian(hasil.mode, "itp") as BagianItp[]).flatMap((b) =>
    semuaSoal(set, b).map((s) => ({
      ...s,
      jawab: hasil.jawaban[b]?.[s.soal.no] as Pilihan | undefined,
    })),
  );

/** Salah atau tidak dijawab. */
export const salah = (s: { jawab?: Pilihan; soal: { kunci: Pilihan } }) =>
  s.jawab !== s.soal.kunci;
