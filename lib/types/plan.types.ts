import type { Tujuan } from "@/const/tujuan.constant";
// Rencana belajar harian — dipersist ke localStorage (kunci vocab-plan-v1).
// Semua field opsional karena data lama bisa kosong atau versi sebelumnya.
import type { QuizScope } from "@/lib/types/quiz.types";

export interface PlanQuizEntry {
  /** Hari epoch (Date.now() / 86400000) — dipakai buat dedupe & urutkan riwayat. */
  d: number;
  score: number;
  scope: QuizScope;
  level: string;
  week: number;
  /** Number of questions (older entries: 20). */
  total?: number;
}

/** Hitungan aktivitas satu hari — dasar centang otomatis blok 2 & 3. */
export interface PlanTally {
  /** Hari epoch, sama dengan today(). Beda hari → hitungan mulai dari nol. */
  day: number;
  /** Kata yang ditandai hafal hari ini. */
  known?: number;
  /** Soal latihan Bertanya yang dijawab hari ini. */
  ask?: number;
  /** Bagian Pelafalan yang ditandai selesai hari ini ("sudah, lanjut"). */
  pron?: number;
  /** Kartu Ulang (kata + kesalahan) yang dijawab hari ini. */
  rev?: number;
  /** Kuis 5 soal pengganti Ulang (hari tanpa kartu jatuh tempo) selesai. */
  q1?: boolean;
  /** "Lanjut" dijawab saat menandai lebih dari 6 kata: tidak ditanya lagi. */
  lebih?: boolean;
}

/** Per level|week. rec/gpt: old manual checkpoint ticks (kept, unused). */
export interface PlanWeek {
  rec?: boolean;
  gpt?: boolean;
  /** New Rencana: day the weekly checkpoint passed. */
  lulus?: number;
  /** New Rencana: "Mulai ulang minggu ini" — evidence counts from this day. */
  mulai?: number;
}

export interface PlanData {
  /**
   * Day records. Old Rencana: { b1, b2, b3 }. New Rencana: { v2: true, s,
   * ulang, kata, … } (s = the day counts for the streak).
   */
  days?: Record<string, Record<string, boolean>>;
  tally?: PlanTally;
  week?: Record<string, PlanWeek>;
  /** New Rencana: chosen duration (minutes). */
  durasi?: 15 | 25 | 40;
  /** Tujuan belajar (const/tujuan.constant.ts); none = TUJUAN_BAWAAN. */
  tujuan?: Tujuan;
  quiz?: PlanQuizEntry[];
  rule?: string;
  pronIdx?: number;
}
