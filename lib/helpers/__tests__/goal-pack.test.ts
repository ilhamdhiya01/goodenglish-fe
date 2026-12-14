import { describe, expect, it } from "vitest";

import { TUJUAN } from "@/const/tujuan.constant";
import { idOf, VOCAB_GOAL } from "@/lib/content";
import { flatten, levelData } from "@/lib/helpers/level-data.helper";
import { itemKey } from "@/lib/helpers/storage.helper";

const goals = TUJUAN.map((t) => t.id);
// Irregular forms change the verb ("paid … back", "laid off"), so the stem
// start or the phrase's last word is enough.
const uses = (ex: string, en: string) => {
  const s = ex.toLowerCase();
  const w = en.toLowerCase().replace(/…/g, "").trim().split(/\s+/);
  return s.includes(w[0].slice(0, 3)) || s.includes(w[w.length - 1]);
};
const words = (V: ReturnType<typeof levelData>["V"], w: string) =>
  V[w].items.map((it) => it[1]);

describe("Pre-intermediate word packs per goal", () => {
  const base = levelData("pre", []).V;

  it.each(goals)("%s: every week adds 20+ new cards after dedupe", (g) => {
    const V = levelData("pre", [], g).V;
    for (const w of Object.keys(base))
      expect(V[w].items.length - base[w].items.length).toBeGreaterThanOrEqual(
        20,
      );
  });

  it("a pack word shows only for its goal", () => {
    const w = "3";
    const en = VOCAB_GOAL.kerja[w].find(
      (it) => !words(levelData("pre", [], "harian").V, w).includes(it[1]),
    )![1];
    expect(words(levelData("pre", [], "kerja").V, w)).toContain(en);
    expect(words(base, w)).not.toContain(en);
  });

  it.each(goals)("%s: no two cards share a progress key", (g) => {
    const keys = flatten(levelData("pre", [], g).V).map((x) =>
      itemKey("pre", x.w, x.it[0], x.it[1]),
    );
    expect(keys.length - new Set(keys).size).toBe(0);
  });

  it.each(goals)(
    "%s: every card is complete and its example uses the word",
    (g) => {
      const bad = Object.values(VOCAB_GOAL[g])
        .flat()
        .filter((it) => !it[2] || !it[3] || !idOf(it[4]) || !uses(it[4], it[1]))
        .map((it) => it[1]);
      expect(bad).toEqual([]);
    },
  );

  it("other levels have no goal pack", () => {
    expect(levelData("inter", [], "kerja")).toEqual(levelData("inter", []));
  });
});
