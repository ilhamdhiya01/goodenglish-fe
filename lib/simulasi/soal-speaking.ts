import type { SetIelts, Speaking } from "@/lib/simulasi/ielts.types";

// Urutan pertanyaan IELTS Speaking dan batas waktunya. Nomornya 1–15 dari Part
// 1 sampai 3, dan dipakai di jawaban, rekaman, dan endpoint penilaian.

export type PartSpeaking = 1 | 2 | 3;

export interface SoalSpeaking {
  no: number;
  part: PartSpeaking;
  /** Urutan di partnya: "Question 3 of 9". */
  ke: number;
  dari: number;
  audio: string;
  /** Yang harus dijawab, untuk penilai. Part 2: isi kartunya. */
  pertanyaan: string;
  /** Rekaman berhenti sendiri setelah sekian detik. */
  detik: number;
}

/** Jawaban terpanjang per part, dalam detik. Sama dengan batas di server. */
const JAWAB: Record<PartSpeaking, number> = { 1: 30, 2: 120, 3: 60 };
/** Persiapan Part 2. */
const SIAP = 60;

export const detikSiap = (set: SetIelts) => set.waktu?.bicara?.siap ?? SIAP;

type Kartu = Speaking["part2"]["kartu"];

/** Isi kartu Part 2 sebagai teks, seperti di layar. */
export const teksKartu = ({ judul, poin, akhir }: Kartu): string =>
  [judul, "You should say:", ...poin.map((p) => `- ${p}`), akhir].join("\n");

export const soalSpeaking = (set: SetIelts): SoalSpeaking[] => {
  const { part1, part2, part3 } = set.speaking;
  const isi = {
    1: part1
      .flatMap((t) => t.soal)
      .map((s) => ({ audio: s.audio, pertanyaan: s.teks })),
    2: [{ audio: part2.pengantar.audio, pertanyaan: teksKartu(part2.kartu) }],
    3: part3.map((s) => ({ audio: s.audio, pertanyaan: s.teks })),
  };
  return ([1, 2, 3] as const)
    .flatMap((part) =>
      isi[part].map((s, i, semua) => ({
        ...s,
        part,
        ke: i + 1,
        dari: semua.length,
        detik: set.waktu?.bicara?.jawab ?? JAWAB[part],
      })),
    )
    .map((s, i) => ({ ...s, no: i + 1 }));
};
