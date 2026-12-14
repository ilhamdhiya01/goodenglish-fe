import type { Tujuan } from "@/const/tujuan.constant";
import { levelData } from "@/lib/helpers/level-data.helper";
import type { Item } from "@/lib/types/vocab.types";

// The week's own vocabulary and tense, sent to Gemini when an admin
// generates Menyimak items or Bacaan texts (the backend has no course data).

// Most useful types first.
const WORD_TYPES = ["w", "pv", "col", "ex", "cj", "st"];

const byType = (a: Item, b: Item) =>
  WORD_TYPES.indexOf(a[0]) - WORD_TYPES.indexOf(b[0]);

// With a goal: that goal's pack words first (the text is for those learners),
// then the core words. The packs must be loaded (useGoalPacks).
export const wordsOfWeek = (
  level: string,
  week: number,
  max = 60,
  tujuan?: Tujuan,
) => {
  const core = levelData(level, []).V[week]?.items ?? [];
  const inCore = new Set(core.map((it) => it[0] + "|" + it[1]));
  const pack = tujuan
    ? (levelData(level, [], tujuan).V[week]?.items ?? []).filter(
        (it) => !inCore.has(it[0] + "|" + it[1]),
      )
    : [];
  const seen = new Set<string>();
  return [...[...pack].sort(byType), ...[...core].sort(byType)]
    .map((it) => it[1].replace(/\s*\([^)]*\)/g, "").trim())
    .filter(
      (w) =>
        w && !seen.has(w.toLowerCase()) && (seen.add(w.toLowerCase()), true),
    )
    .slice(0, max);
};

export const tenseOfWeek = (level: string, week: number) => {
  const d = levelData(level, []);
  const t = d.V[week]?.tense;
  if (t?.name) return { name: t.name, use: t.use };
  const row = d.plan.find((p) => p[0] === week);
  return row?.[2] ? { name: row[2] } : undefined;
};
