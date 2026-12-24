import type { HasilSimulasi, SemuaTugasAi, Tes } from "@/lib/simulasi/data";
import type { SetIbt, TugasBicara } from "@/lib/simulasi/ibt.types";
import type { BagianAi, SetIelts } from "@/lib/simulasi/ielts.types";
import { soalSpeaking } from "@/lib/simulasi/soal-speaking";
import {
  type NomorTugas,
  teksGrafik,
  teksTugas,
  tugasWriting,
} from "@/lib/simulasi/soal-writing";
import { NAMA_TUGAS } from "@/lib/simulasi/tampilan-ielts";
import {
  NO_DISKUSI,
  NO_EMAIL,
  soalBicaraIbt,
  teksDiskusi,
  teksEmail,
} from "@/lib/simulasi/tulis-bicara-ibt";
import { bagianUjian } from "@/lib/simulasi/ujian";

// Isi permintaan ke penilai AI IELTS dan TOEFL iBT (modul simulasi di goodenglish-be).

export interface MintaWriting {
  tugas: "task1-academic" | "task1-umum" | "task2";
  soal: string;
  /** Angka grafiknya; hanya Academic Task 1. */
  data?: string;
  jawaban: string;
}

export interface MintaSpeaking {
  /** `detik` 0 = tidak dijawab. */
  soal: { part: 1 | 2 | 3; pertanyaan: string; detik: number }[];
  /** `no` = urutan pertanyaannya di `soal`, mulai dari 1. */
  rekaman: { no: number; isi: Blob }[];
}

export interface MintaWritingIbt {
  tugas: "email" | "discussion";
  soal: string;
  jawaban: string;
}

export interface MintaSpeakingIbt {
  soal: { jenis: TugasBicara; teks: string; detik: number }[];
  rekaman: MintaSpeaking["rekaman"];
}

/** Yang dinilai AI di satu hasil. */
const TUGAS_AI: Partial<Record<Tes, Record<BagianAi, SemuaTugasAi[]>>> = {
  ielts: { writing: ["writing-1", "writing-2"], speaking: ["speaking"] },
  ibt: { writing: ["email", "discussion"], speaking: ["speaking-ibt"] },
};
export const tugasHasil = ({
  tes,
  mode,
  jawaban,
}: HasilSimulasi): SemuaTugasAi[] =>
  bagianUjian(mode, tes).flatMap((b) =>
    // Hasil iBT lama hanya punya Reading dan Listening.
    (b === "writing" || b === "speaking") && (tes !== "ibt" || jawaban[b])
      ? (TUGAS_AI[tes]?.[b] ?? [])
      : [],
  );

/** Nama pendek tiap tugas, di tab dan kabar penilaiannya. */
export const NAMA_TUGAS_AI: Record<SemuaTugasAi, string> = {
  ...NAMA_TUGAS,
  email: "Email",
  discussion: "Discussion",
  "speaking-ibt": "Speaking",
};

/** Nomor jawabannya di Writing; Speaking tidak punya tulisan. */
const NO_TULISAN: Partial<Record<SemuaTugasAi, number>> = {
  "writing-1": 1,
  "writing-2": 2,
  email: NO_EMAIL,
  discussion: NO_DISKUSI,
};

/** Tulisan pelajar; null di Speaking. */
export const tulisanTugas = (
  h: HasilSimulasi,
  tugas: SemuaTugasAi,
): string | null => {
  const no = NO_TULISAN[tugas];
  return no ? String(h.jawaban.writing?.[no] ?? "") : null;
};

/** Tidak ada jawaban yang bisa dinilai. */
export const tidakDijawab = (h: HasilSimulasi, tugas: SemuaTugasAi): boolean =>
  !(
    tulisanTugas(h, tugas) ??
    Object.values(h.jawaban.speaking ?? {}).some((d) => Number(d) > 0)
  );

export const mintaWriting = (
  set: SetIelts,
  h: HasilSimulasi,
  no: NomorTugas,
): MintaWriting => {
  const { task1, task2 } = tugasWriting(set, h.versi!);
  const jawaban = String(h.jawaban.writing?.[no] ?? "");
  if (no === 2) return { tugas: "task2", soal: teksTugas(task2, 2), jawaban };
  const soal = teksTugas(task1, 1);
  return "grafik" in task1
    ? {
        tugas: "task1-academic",
        soal,
        data: teksGrafik(task1.grafik),
        jawaban,
      }
    : { tugas: "task1-umum", soal, jawaban };
};

/** Rekaman yang dikirim, dan lama tiap jawaban: 0 kalau tidak dijawab atau
 * rekamannya `hilang` (dijawab, tetapi tidak ada di perangkat ini). */
const kumpulkan = (
  nomor: number[],
  h: HasilSimulasi,
  rekaman: Map<number, Blob>,
) => {
  const dijawab = (no: number) => Number(h.jawaban.speaking?.[no] ?? 0);
  return {
    detik: (no: number) => (rekaman.has(no) ? dijawab(no) : 0),
    rekaman: nomor.flatMap((no) => {
      const isi = rekaman.get(no);
      return isi && dijawab(no) ? [{ no, isi }] : [];
    }),
    hilang: nomor.filter((no) => dijawab(no) > 0 && !rekaman.has(no)),
  };
};

export const mintaSpeaking = (
  set: SetIelts,
  h: HasilSimulasi,
  rekaman: Map<number, Blob>,
): MintaSpeaking & { hilang: number[] } => {
  const semua = soalSpeaking(set);
  const { detik, ...kirim } = kumpulkan(
    semua.map((s) => s.no),
    h,
    rekaman,
  );
  return {
    soal: semua.map(({ no, part, pertanyaan }) => ({
      part,
      pertanyaan,
      detik: detik(no),
    })),
    ...kirim,
  };
};

export const mintaWritingIbt = (
  { writing }: SetIbt,
  h: HasilSimulasi,
  tugas: MintaWritingIbt["tugas"],
): MintaWritingIbt => {
  const email = tugas === "email";
  return {
    tugas,
    soal: email ? teksEmail(writing.email) : teksDiskusi(writing.diskusi),
    jawaban: String(h.jawaban.writing?.[email ? NO_EMAIL : NO_DISKUSI] ?? ""),
  };
};

export const mintaSpeakingIbt = (
  set: SetIbt,
  h: HasilSimulasi,
  rekaman: Map<number, Blob>,
): MintaSpeakingIbt & { hilang: number[] } => {
  const semua = soalBicaraIbt(set);
  const { detik, ...kirim } = kumpulkan(
    semua.map((s) => s.no),
    h,
    rekaman,
  );
  return {
    soal: semua.map(({ no, tugas, teks }) => ({
      jenis: tugas,
      teks,
      detik: detik(no),
    })),
    ...kirim,
  };
};
