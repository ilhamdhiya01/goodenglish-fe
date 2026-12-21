import { useCallback, useMemo } from "react";

import { LEVELS } from "@/const/levels.constant";
import { allLevelData, dueKeysOf } from "@/lib/helpers/derived.helper";
import { flatten, levelData } from "@/lib/helpers/level-data.helper";
import { dueMistakesOf } from "@/lib/helpers/mistakes.helper";
import { itemKey } from "@/lib/helpers/storage.helper";
import { useGoalPacks } from "@/lib/hooks/useGoalPacks";
import { useToday } from "@/lib/hooks/useToday";
import { useLevelStore } from "@/stores/useLevelStore";
import { useMistakeStore } from "@/stores/useMistakeStore";
import { useTujuan } from "@/stores/usePlanStore";
import { useProgressStore } from "@/stores/useProgressStore";

// Data turunan yang dipakai banyak komponen shell & halaman: level aktif,
// data level, semua item, progres, dan kunci jatuh tempo.
export const useShellData = () => {
  const level = useLevelStore((s) => s.level);
  const week = useLevelStore((s) => s.week);
  const custom = useProgressStore((s) => s.custom);
  const known = useProgressStore((s) => s.known);
  const srs = useProgressStore((s) => s.srs);
  const own = useProgressStore((s) => s.own);
  const doneTodayRaw = useProgressStore((s) => s.doneToday);
  const doneDay = useProgressStore((s) => s.doneDay);
  const tujuan = useTujuan();
  // Re-read once the goal's word packs have arrived (after a goal change).
  const packs = useGoalPacks(tujuan);

  const data = useMemo(
    () => levelData(level, custom, tujuan),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- packs: VOCAB_GOAL is filled in place
    [level, custom, tujuan, packs],
  );
  const allLevels = useMemo(
    () => allLevelData(custom, tujuan),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- packs: as above
    [custom, tujuan, packs],
  );
  const all = useMemo(() => flatten(data.V), [data]);
  // Re-read when the learning day changes while the app stays open.
  const T = useToday();
  // Counted for today only (the tab may have stayed open past midnight).
  const doneToday = doneDay === T ? doneTodayRaw : 0;
  const dueKeys = useMemo(
    () => dueKeysOf(srs, known, allLevels, T),
    [srs, known, allLevels, T],
  );
  const scheduled = useMemo(
    () => Object.keys(srs).filter((k) => known[k]).length,
    [srs, known],
  );
  const keyOf = useCallback(
    (w: number | string, type: string, en: string) =>
      itemKey(level, w, type, en),
    [level],
  );
  const LV = LEVELS.find((l) => l[0] === level) || LEVELS[1];
  const knownCount = useMemo(
    () => all.filter((x) => known[keyOf(x.w, x.it[0], x.it[1])]).length,
    [all, known, keyOf],
  );
  // Ujian akhir level dibuka dari kata level tanpa paket tujuan: paket
  // (±25 kata/minggu) tidak membuat ujian lebih sulit dibuka.
  const examWords = useMemo(() => {
    const core = flatten(levelData(level, custom).V);
    return {
      total: core.length,
      known: core.filter((x) => known[keyOf(x.w, x.it[0], x.it[1])]).length,
    };
  }, [level, custom, known, keyOf]);

  return {
    level,
    week,
    data,
    all,
    allLevels,
    known,
    srs,
    own,
    doneToday,
    dueKeys,
    scheduled,
    keyOf,
    LV,
    knownCount,
    examWords,
  };
};

// "Buku kesalahanku" cards due in Ulang (none when switched off there).
// Separate from useShellData so switching them on/off only re-renders the
// components that show them.
export const useDueMistakes = () => {
  const items = useMistakeStore((s) => s.items);
  const reviewOn = useMistakeStore((s) => s.reviewOn);
  const intro = useMistakeStore((s) => s.intro);
  const T = useToday();
  return useMemo(
    () => dueMistakesOf({ v: 2, items, reviewOn, intro }, T),
    [items, reviewOn, intro, T],
  );
};

/** Only how many: re-renders when the number changes (the Ulang badge). */
export const useDueMistakeCount = () => {
  const T = useToday();
  return useMistakeStore((s) => dueMistakesOf(s, T).length);
};
