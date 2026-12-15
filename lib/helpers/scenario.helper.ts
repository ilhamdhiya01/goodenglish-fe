import type { Tujuan } from "@/const/tujuan.constant";
import type { Scenario } from "@/lib/types/scenario.types";

/** The scenario fits the goal (an untagged one fits every goal). */
export const cocokTujuan = (s: Scenario, t: Tujuan) =>
  !s.tujuan || s.tujuan.includes(t);

/** A level's scenarios for the goal; all of the level's when none fit. */
export const skenarioUntuk = (list: Scenario[], level: string, t: Tujuan) => {
  const lv = list.filter((s) => s.level === level);
  const fit = lv.filter((s) => cocokTujuan(s, t));
  return fit.length ? fit : lv;
};
