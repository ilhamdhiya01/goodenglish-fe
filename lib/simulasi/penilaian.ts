import type { HasilSimulasi, TugasAi } from "@/lib/simulasi/data";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import { soalSpeaking } from "@/lib/simulasi/soal-speaking";
import {
  type NomorTugas,
  teksGrafik,
  teksTugas,
  tugasWriting,
} from "@/lib/simulasi/soal-writing";
import { bagianUjian } from "@/lib/simulasi/ujian";

// Isi permintaan ke penilai AI IELTS (modul simulasi di goodenglish-be).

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

/** Yang dinilai AI di satu hasil. */
export const tugasHasil = ({ tes, mode }: HasilSimulasi): TugasAi[] =>
  tes !== "ielts"
    ? []
    : bagianUjian(mode, tes).flatMap((b): TugasAi[] =>
        b === "writing"
          ? ["writing-1", "writing-2"]
          : b === "speaking"
            ? ["speaking"]
            : [],
      );

/** Tidak ada jawaban yang bisa dinilai. */
export const tidakDijawab = (h: HasilSimulasi, tugas: TugasAi): boolean =>
  tugas === "speaking"
    ? !Object.values(h.jawaban.speaking ?? {}).some((d) => Number(d) > 0)
    : !h.jawaban.writing?.[tugas === "writing-1" ? 1 : 2];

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

/** `hilang` = dijawab, tetapi rekamannya tidak ada di perangkat ini. */
export const mintaSpeaking = (
  set: SetIelts,
  h: HasilSimulasi,
  rekaman: Map<number, Blob>,
): MintaSpeaking & { hilang: number[] } => {
  const semua = soalSpeaking(set);
  const detik = (no: number) => Number(h.jawaban.speaking?.[no] ?? 0);
  return {
    soal: semua.map(({ no, part, pertanyaan }) => ({
      part,
      pertanyaan,
      detik: rekaman.has(no) ? detik(no) : 0,
    })),
    rekaman: semua.flatMap(({ no }) => {
      const isi = rekaman.get(no);
      return isi && detik(no) ? [{ no, isi }] : [];
    }),
    hilang: semua
      .map((s) => s.no)
      .filter((no) => detik(no) > 0 && !rekaman.has(no)),
  };
};
