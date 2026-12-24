import type {
  BagianToeic,
  Blok,
  SetToeic,
  SoalToeic,
} from "@/lib/simulasi/toeic.types";
import type { CatatanBagian } from "@/lib/simulasi/ujian";

// Membaca isi satu set TOEIC: semua soal dalam satu daftar, teks di dalam
// blok, dan ringkasan untuk layar Review.

export type PartToeic = 1 | 2 | 3 | 4 | 5 | 6 | 7;

/** Isi tiap part di tes asli. */
export const PART_TOEIC: Record<
  PartToeic,
  { bagian: BagianToeic; awal: number; jumlah: number }
> = {
  1: { bagian: "listening", awal: 1, jumlah: 6 },
  2: { bagian: "listening", awal: 7, jumlah: 25 },
  3: { bagian: "listening", awal: 32, jumlah: 39 },
  4: { bagian: "listening", awal: 71, jumlah: 30 },
  5: { bagian: "reading", awal: 101, jumlah: 30 },
  6: { bagian: "reading", awal: 131, jumlah: 16 },
  7: { bagian: "reading", awal: 147, jumlah: 54 },
};

export interface SoalPart {
  part: PartToeic;
  /** Untuk rincian hasil. */
  jenis: string;
  soal: SoalToeic;
}

/** Semua soal, urut seperti tesnya. */
export const semuaSoalToeic = (set: SetToeic): SoalPart[] => [
  ...set.part1.map((soal) => ({ part: 1 as const, jenis: soal.jenis, soal })),
  ...set.part2.map((soal) => ({ part: 2 as const, jenis: soal.jenis, soal })),
  ...([3, 4] as const).flatMap((part) =>
    set[`part${part}`].flatMap((r) =>
      r.soal.map((soal) => ({ part, jenis: soal.jenis, soal })),
    ),
  ),
  ...set.part5.map((soal) => ({ part: 5 as const, jenis: soal.jenis, soal })),
  ...set.part6.flatMap((t) =>
    t.soal.map((soal) => ({
      part: 6 as const,
      jenis: soal.tipe === "kalimat" ? "Pilih kalimat" : "Isi rumpang",
      soal,
    })),
  ),
  ...set.part7.flatMap((k) =>
    k.soal.map((soal) => ({
      part: 7 as const,
      jenis: k.teks.length > 1 ? "Teks ganda dan tiga" : "Teks tunggal",
      soal,
    })),
  ),
];

export const soalBagianToeic = (
  set: SetToeic,
  bagian: BagianToeic,
): SoalPart[] =>
  semuaSoalToeic(set).filter((s) => PART_TOEIC[s.part].bagian === bagian);

/** Semua tulisan di dalam teks, urut seperti di layar. */
export const isiBlok = (blok: Blok[]): string[] =>
  blok.flatMap((b) => {
    if (b.tipe === "isian") return b.isi.flat();
    if (b.tipe === "daftar") return b.isi;
    if (b.tipe === "tabel") return [...b.kolom, ...b.baris.flat()];
    if (b.tipe === "pesan") return [b.oleh, b.jam, b.teks];
    return [b.teks];
  });

/** Nomor soal Reading menurut keadaannya, untuk layar Review. Soal yang
 * ditandai juga masuk di terjawab atau kosong. */
export const ringkasanReading = (
  set: SetToeic,
  { jawaban, ditandai = [] }: Pick<CatatanBagian, "jawaban" | "ditandai">,
): Record<"terjawab" | "kosong" | "ditandai", number[]> => {
  const nomor = soalBagianToeic(set, "reading").map((s) => s.soal.no);
  return {
    terjawab: nomor.filter((no) => jawaban[no] !== undefined),
    kosong: nomor.filter((no) => jawaban[no] === undefined),
    ditandai: nomor.filter((no) => ditandai.includes(no)),
  };
};
