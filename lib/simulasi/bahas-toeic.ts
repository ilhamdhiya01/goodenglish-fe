import type { HasilSimulasi } from "@/lib/simulasi/data";
import { PART_TOEIC } from "@/lib/simulasi/soal-toeic";
import { nomoriRumpang } from "@/lib/simulasi/tampilan-toeic";
import type {
  Blok,
  KelompokTeks,
  RekamanToeic,
  SetToeic,
  SoalFoto,
  SoalIsi,
  SoalKalimat,
  SoalRekaman,
  SoalRespons,
  SoalTeks,
} from "@/lib/simulasi/toeic.types";
import { bagianUjian, type Pilihan } from "@/lib/simulasi/ujian";

/** Satu soal TOEIC di pembahasan, dengan bahan yang dibutuhkannya. */
type Bahan =
  | { part: 1; soal: SoalFoto }
  | { part: 2; soal: SoalRespons }
  | { part: 3 | 4; soal: SoalRekaman; rekaman: RekamanToeic }
  | { part: 5; soal: SoalKalimat }
  /** Rumpangnya sudah bernomor (nomoriRumpang). */
  | { part: 6; soal: SoalIsi; teks: Blok[] }
  | { part: 7; soal: SoalTeks; kelompok: KelompokTeks };

export type SoalBahasToeic = Bahan & {
  /** "Listening, Part 1" */
  letak: string;
  /** Kosong kalau tidak dijawab. */
  jawab?: Pilihan;
  pilihan: readonly string[];
};

const semuaBahan = (set: SetToeic): Bahan[] => [
  ...set.part1.map((soal) => ({ part: 1 as const, soal })),
  ...set.part2.map((soal) => ({ part: 2 as const, soal })),
  ...([3, 4] as const).flatMap((part) =>
    set[`part${part}`].flatMap((rekaman) =>
      rekaman.soal.map((soal) => ({ part, soal, rekaman })),
    ),
  ),
  ...set.part5.map((soal) => ({ part: 5 as const, soal })),
  ...set.part6.flatMap((t) => {
    const teks = nomoriRumpang(
      t.teks,
      t.soal.map((s) => s.no),
    );
    return t.soal.map((soal) => ({ part: 6 as const, soal, teks }));
  }),
  ...set.part7.flatMap((kelompok) =>
    kelompok.soal.map((soal) => ({ part: 7 as const, soal, kelompok })),
  ),
];

/** Semua soal satu hasil beserta jawabannya, urut seperti saat ujian. */
export const soalBahasToeic = (
  set: SetToeic,
  hasil: HasilSimulasi,
): SoalBahasToeic[] =>
  semuaBahan(set).flatMap((b) => {
    const { bagian } = PART_TOEIC[b.part];
    if (!bagianUjian(hasil.mode, "toeic").includes(bagian)) return [];
    return [
      {
        ...b,
        letak: `${bagian === "listening" ? "Listening" : "Reading"}, Part ${b.part}`,
        jawab: hasil.jawaban[bagian]?.[b.soal.no] as Pilihan | undefined,
        pilihan: b.soal.pilihan,
      },
    ];
  });
