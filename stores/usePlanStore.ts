import { create } from "zustand";

import { type Tujuan, TUJUAN_BAWAAN } from "@/const/tujuan.constant";
import { load, save, STORAGE_KEYS, today } from "@/lib/helpers/storage.helper";
import type { PlanData, PlanWeek } from "@/lib/types/plan.types";
import { useActivityStore } from "@/stores/useActivityStore";

// Rencana belajar harian: catatan per hari (plan.days), checkpoint
// mingguan, durasi, riwayat tes. Kunci: vocab-plan-v1 (sama dengan versi HTML).

interface PlanState {
  plan: PlanData;
  setPlan: (f: (p: PlanData) => PlanData) => void;
  logQuiz: (
    score: number,
    scope: "week" | "all",
    level: string,
    week: number,
    total: number,
  ) => void;
  /** Tulis catatan Rencana hari ini (dari RencanaWriter), hanya jika berubah. */
  setDayBlocks: (flags: Record<string, boolean>) => void;
  /** Tambah hitungan aktivitas hari ini (by negatif saat dibatalkan). */
  bumpTally: (k: "known" | "ask" | "pron" | "rev", by?: number) => void;
  /** Kuis pengganti Ulang selesai hari ini (blok Ulang). */
  markQuizDone: () => void;
  /** Setuju menambah kata di atas 6 hari ini (tidak ditanya lagi). */
  markMoreWords: () => void;
  reset: () => void;
  /** Rencana: duration chosen for the day (kept as the last choice). */
  setDurasi: (d: 15 | 25 | 40) => void;
  /** Tujuan belajar: applies at once to goal-tagged content. */
  setTujuan: (t: Tujuan) => void;
  /** Rencana: per level|week (lulus, mulai). Older fields are kept. */
  setMinggu: (weekKey: string, patch: PlanWeek) => void;
  hydrate: () => void;
}

export const usePlanStore = create<PlanState>((set, get) => ({
  plan: load<PlanData>(STORAGE_KEYS.plan, {}),
  hydrate: () => set({ plan: load<PlanData>(STORAGE_KEYS.plan, {}) }),

  setPlan: (f) =>
    set((s) => {
      const plan = f(s.plan);
      save(STORAGE_KEYS.plan, plan);
      return { plan };
    }),

  logQuiz: (score, scope, level, week, total) => {
    get().setPlan((p) => ({
      ...p,
      quiz: [
        ...(p.quiz || []),
        { d: today(), score, scope, level, week, total },
      ].slice(-60),
    }));
    useActivityStore
      .getState()
      .log("quick_test", { meta: { score, total, scope, level, week } });
  },

  // Menimpa total isi hari ini, jadi centang manual lama (termasuk "b4")
  // tidak ikut terbawa.
  setDayBlocks: (flags) => {
    const key = String(today());
    const cur = get().plan.days?.[key] || {};
    const same =
      Object.keys(cur).length === Object.keys(flags).length &&
      Object.entries(flags).every(([id, on]) => cur[id] === on);
    if (same) return;
    get().setPlan((p) => ({
      ...p,
      days: { ...(p.days || {}), [key]: flags },
    }));
  },

  bumpTally: (k, by = 1) =>
    get().setPlan((p) => {
      const T = today();
      const cur = p.tally?.day === T ? p.tally : { day: T };
      return {
        ...p,
        tally: { ...cur, [k]: Math.max(0, (cur[k] || 0) + by) },
      };
    }),

  markQuizDone: () =>
    get().setPlan((p) => {
      const T = today();
      const cur = p.tally?.day === T ? p.tally : { day: T };
      return { ...p, tally: { ...cur, q1: true } };
    }),

  markMoreWords: () =>
    get().setPlan((p) => {
      const T = today();
      const cur = p.tally?.day === T ? p.tally : { day: T };
      return { ...p, tally: { ...cur, lebih: true } };
    }),

  reset: () => get().setPlan(() => ({})),

  setDurasi: (durasi) => get().setPlan((p) => ({ ...p, durasi })),

  setTujuan: (tujuan) => get().setPlan((p) => ({ ...p, tujuan })),

  setMinggu: (weekKey, patch) =>
    get().setPlan((p) => ({
      ...p,
      week: {
        ...(p.week || {}),
        [weekKey]: { ...(p.week?.[weekKey] || {}), ...patch },
      },
    })),
}));

/** The learner's goal; learners from before goals existed get the default. */
export const useTujuan = (): Tujuan =>
  usePlanStore((s) => s.plan.tujuan ?? TUJUAN_BAWAAN);
