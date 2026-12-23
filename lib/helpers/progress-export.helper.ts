import { mergeActivity } from "@/lib/helpers/activity.helper";
import { allLevelData, migrateProgress } from "@/lib/helpers/derived.helper";
import { mergeExam, normalizeExam } from "@/lib/helpers/exam.helper";
import { mergeMistakeData } from "@/lib/helpers/mistakes.helper";
import {
  getProgressSnapshot,
  load,
  save,
  STORAGE_KEYS,
  today,
} from "@/lib/helpers/storage.helper";
import type { PlanData } from "@/lib/types/plan.types";
import type { ProgressSnapshot } from "@/lib/types/progress.types";
import type { CustomWord } from "@/lib/types/vocab.types";
import { useActivityStore } from "@/stores/useActivityStore";
import { useAskPracticeStore } from "@/stores/useAskPracticeStore";
import { useExamStore } from "@/stores/useExamStore";
import { useHasilSimulasiStore } from "@/stores/useHasilSimulasiStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { mergeListening, useListeningStore } from "@/stores/useListeningStore";
import { useMistakeStore } from "@/stores/useMistakeStore";
import { usePlanStore } from "@/stores/usePlanStore";
import { useProgressStore } from "@/stores/useProgressStore";
import { mergeReading, useReadingStore } from "@/stores/useReadingStore";
import {
  mergeRoleplay,
  useRoleplayStore,
  validRecord,
} from "@/stores/useRoleplayStore";

// Ekspor/impor progres — format v10, kompatibel dengan file ekspor lama
// (v1–v9). Kunci yang tidak ada di file lama diberi nilai default kosong.

export const exportProgress = () => {
  try {
    const P = useProgressStore.getState();
    const { level } = useLevelStore.getState();
    const d: ProgressSnapshot = {
      v: 10,
      exportedAt: new Date().toISOString(),
      known: P.known,
      srs: P.srs,
      own: P.own,
      custom: P.custom,
      level,
      plan: usePlanStore.getState().plan,
      askprac: useAskPracticeStore.getState().stats,
      roleplay: useRoleplayStore.getState().history,
      mistakes: (({ v, items, reviewOn, intro }) => ({
        v,
        items,
        reviewOn,
        intro,
      }))(useMistakeStore.getState()),
      listening: (({ results, stages, seen, pairs }) => ({
        results,
        stages,
        seen,
        pairs,
      }))(useListeningStore.getState()),
      activity: (({ v, since, days, events }) => ({ v, since, days, events }))(
        useActivityStore.getState(),
      ),
      exam: (({ placement, attempts, base }) => ({
        placement,
        attempts,
        base,
      }))(useExamStore.getState()),
      reading: (({ results, done, lookups }) => ({ results, done, lookups }))(
        useReadingStore.getState(),
      ),
      simulasi: getProgressSnapshot().simulasi,
    };
    const blob = new Blob([JSON.stringify(d, null, 1)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download =
      "vocab-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  } catch {
    /* ignore */
  }
};

export interface ImportOptions {
  /** "Wajib lulus ujian": a file must not open levels by itself. */
  requireExam?: boolean;
}

/** Terapkan snapshot ke stores. Return ringkasan untuk ditampilkan ke pengguna. */
export const applyImport = (
  d: ProgressSnapshot,
  opts: ImportOptions = {},
): string => {
  if (!d || !d.known) throw new Error("invalid");
  const P = useProgressStore.getState();

  // Kataku digabung dulu supaya kunci progres miliknya ikut ter-resolve saat migrasi.
  if (Array.isArray(d.custom)) {
    P.setCustom((c) => {
      const have = new Set(c.map((x) => x.key));
      return [
        ...c,
        ...(d.custom as CustomWord[]).filter(
          (x) => x && x.key && !have.has(x.key),
        ),
      ];
    });
  }

  // File ekspor lama memakai kunci tanpa tipe ("minggu:kata"); tulis ulang ke
  // format bertipe sebelum digabung supaya cocok dengan lookup itemKey sekarang.
  const all = allLevelData(useProgressStore.getState().custom);
  P.setKnown((k) => ({ ...k, ...migrateProgress(d.known, all) }));
  P.setSrs((s) => ({ ...s, ...migrateProgress(d.srs || {}, all) }));
  P.setOwn((o) => ({ ...o, ...migrateProgress(d.own || {}, all) }));

  // Riwayat tes digabung per tanggal; checklist hari/minggu yang lama menang.
  if (d.plan && typeof d.plan === "object") {
    const dp = d.plan as PlanData;
    usePlanStore.getState().setPlan((cur) => {
      const qz = [...(cur.quiz || []), ...(dp.quiz || [])];
      const seenQ = new Set<number>();
      return {
        ...dp,
        ...cur,
        days: { ...(dp.days || {}), ...(cur.days || {}) },
        week: { ...(dp.week || {}), ...(cur.week || {}) },
        quiz: qz
          .filter((q) => q && !seenQ.has(q.d) && (seenQ.add(q.d), true))
          .sort((a, b) => a.d - b.d),
      };
    });
  }

  // Statistik latihan Bertanya: ambil yang lebih maju per rumus.
  if (d.askprac && typeof d.askprac === "object") {
    try {
      const cur = load<Record<string, { seen?: number }>>(
        STORAGE_KEYS.askprac,
        {},
      );
      const m: Record<string, unknown> = {
        ...(d.askprac as Record<string, unknown>),
      };
      Object.keys(cur).forEach((k) => {
        const inc = m[k] as { seen?: number } | undefined;
        if (!inc || (cur[k]?.seen || 0) >= (inc.seen || 0)) m[k] = cur[k];
      });
      save(STORAGE_KEYS.askprac, m);
      useAskPracticeStore.setState({
        stats: m as ReturnType<typeof useAskPracticeStore.getState>["stats"],
      });
    } catch {
      /* ignore */
    }
  }

  // v4: riwayat Main peran & kesalahan, digabung per id (file lama: kosong).
  const rp = Array.isArray(d.roleplay)
    ? d.roleplay.filter(validRecord).length
    : 0;
  if (rp) {
    useRoleplayStore
      .getState()
      .setHistory((cur) => mergeRoleplay(cur, d.roleplay));
  }
  // v4–v6: an array; v7: { v: 2, items, … }. Combined per pattern.
  if (d.mistakes && typeof d.mistakes === "object") {
    useMistakeStore
      .getState()
      .setAll((cur) => mergeMistakeData(cur, d.mistakes, today()));
  }

  // v5: Menyimak (file lama: tidak ada, tidak diubah).
  if (d.listening && typeof d.listening === "object") {
    useListeningStore
      .getState()
      .setAll((cur) => mergeListening(cur, d.listening));
  }

  // v6: Bacaan (file lama: tidak ada, tidak diubah).
  if (d.reading && typeof d.reading === "object") {
    useReadingStore.getState().setAll((cur) => mergeReading(cur, d.reading));
  }

  // v8: tes penempatan + ujian (file lama: tidak ada, tidak diubah).
  // With "Wajib lulus ujian" passed attempts and the start level from a file
  // are left out: levels only open through exams taken here.
  if (d.exam && typeof d.exam === "object") {
    const inc = opts.requireExam
      ? (() => {
          const e = normalizeExam(d.exam);
          return {
            ...e,
            attempts: e.attempts.filter((a) => !a.passed),
            base: null,
          };
        })()
      : d.exam;
    useExamStore.getState().setAll((cur) => mergeExam(cur, inc));
  }

  // v9: log aktivitas Progres (file lama: tidak ada, tidak diubah).
  if (d.activity && typeof d.activity === "object") {
    useActivityStore
      .getState()
      .setAll((cur) => mergeActivity(cur, d.activity, today()));
  }

  // v10: Simulasi tes (file lama: tidak ada, tidak diubah).
  if (d.simulasi && typeof d.simulasi === "object") {
    useHasilSimulasiStore.getState().gabung(d.simulasi);
  }

  return (
    "Progres diimpor: " +
    Object.keys(d.known).length +
    " kata hafal" +
    (Array.isArray(d.custom) ? ", " + d.custom.length + " kata tambahan" : "") +
    (rp ? ", " + rp + " sesi main peran" : "") +
    "."
  );
};

/**
 * Read an export file, ask before merging it into the current progress, then
 * apply it. onDone gets the message to show (nothing when cancelled).
 */
export const importProgressFile = (
  file: File,
  onDone: (msg: string) => void,
  opts: ImportOptions & {
    confirm?: (summary: string) => Promise<boolean>;
  } = {},
) => {
  const rd = new FileReader();
  rd.onload = async () => {
    let d: ProgressSnapshot;
    try {
      d = JSON.parse(String(rd.result));
      if (!d || !d.known) throw new Error("invalid");
    } catch {
      onDone("File tidak valid.");
      return;
    }
    const known = Object.keys(d.known).length;
    const custom = Array.isArray(d.custom) ? d.custom.length : 0;
    const summary =
      known +
      " kata hafal" +
      (custom ? " dan " + custom + " kata tambahan" : "") +
      " dari file ini digabung dengan progresmu sekarang. Tidak ada yang dihapus.";
    if (opts.confirm && !(await opts.confirm(summary))) return;
    try {
      onDone(applyImport(d, opts));
    } catch {
      onDone("File tidak valid.");
    }
  };
  rd.readAsText(file);
};
