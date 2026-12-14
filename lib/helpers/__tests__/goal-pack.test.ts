import { beforeAll, describe, expect, it } from "vitest";

import { TUJUAN } from "@/const/tujuan.constant";
import {
  hasNote,
  idOf,
  loadGoalPacks,
  loadNotes,
  noteOf,
  VOCAB_GOAL,
} from "@/lib/content";
import {
  allLevelData,
  dueKeysOf,
  migrateProgress,
} from "@/lib/helpers/derived.helper";
import { flatten, levelData } from "@/lib/helpers/level-data.helper";
import { itemKey } from "@/lib/helpers/storage.helper";
import { wordsOfWeek } from "@/lib/helpers/week-words.helper";
import type { Item } from "@/lib/types/vocab.types";

import prePackKeys from "./__fixtures__/pre-pack-keys.json";

const goals = TUJUAN.map((t) => t.id);
type Goal = (typeof goals)[number];
// Levels with goal packs, and the fewest new cards a week must add per goal
// after dedupe (Pemula's packs are small on purpose).
const PACKED: Record<string, number> = {
  beginner: 10,
  pre: 20,
  inter: 20,
  upper: 20,
};
const levels = Object.keys(PACKED);
const cases = levels.flatMap((lv) => goals.map((g) => [lv, g] as const));

// Irregular forms change the verb ("paid … back", "laid off"), so the stem
// start or the phrase's last word is enough.
const uses = (ex: string, en: string) => {
  const s = ex.toLowerCase();
  const w = en.toLowerCase().replace(/…/g, "").trim().split(/\s+/);
  return s.includes(w[0].slice(0, 3)) || s.includes(w[w.length - 1]);
};
const keyOf = (lv: string, x: { w: number; it: Item }) =>
  itemKey(lv, x.w, x.it[0], x.it[1]);
// Cards a goal adds on top of the core words, after dedupe.
const added = (lv: string, g: Goal) => {
  const core = new Set(flatten(levelData(lv, []).V).map((x) => keyOf(lv, x)));
  return flatten(levelData(lv, [], g).V).filter((x) => !core.has(keyOf(lv, x)));
};

beforeAll(async () => {
  for (const g of goals) await loadGoalPacks(g);
});

describe("goal word packs", () => {
  it("only the planned levels have packs, for every goal", () => {
    expect(Object.keys(VOCAB_GOAL).sort()).toEqual([...levels].sort());
    for (const lv of levels)
      expect(Object.keys(VOCAB_GOAL[lv]).sort()).toEqual([...goals].sort());
  });

  it.each(cases)("%s %s: every week adds enough new cards", (lv, g) => {
    const base = levelData(lv, []).V;
    const V = levelData(lv, [], g).V;
    for (const w of Object.keys(base))
      expect(
        V[w].items.length - base[w].items.length,
        `week ${w}`,
      ).toBeGreaterThanOrEqual(PACKED[lv]);
  });

  it.each(cases)("%s %s: pack cards show only for their goal", (lv, g) => {
    const mine = added(lv, g).map((x) => x.it[1]);
    for (const other of goals.filter((o) => o !== g)) {
      const theirs = new Set(added(lv, other).map((x) => x.it[1]));
      // A word two packs share shows for both; most must be the goal's own.
      expect(
        mine.filter((en) => !theirs.has(en)).length,
        other,
      ).toBeGreaterThan(mine.length * 0.8);
    }
  });

  it.each(cases)("%s %s: no two cards share a progress key", (lv, g) => {
    const keys = flatten(levelData(lv, [], g).V).map((x) => keyOf(lv, x));
    expect(keys.length - new Set(keys).size).toBe(0);
  });

  it.each(cases)(
    "%s %s: every card is complete, translated, and its example uses the word",
    (lv, g) => {
      const bad = Object.values(VOCAB_GOAL[lv][g])
        .flat()
        .filter(
          (it: Item) =>
            !it[0] || !it[2] || !it[3] || !idOf(it[4]) || !uses(it[4], it[1]),
        )
        .map((it: Item) => `${it[1]} | ${it[4]}`);
      expect(bad).toEqual([]);
    },
  );

  // Weeks that teach one kind of word: the packs teach that kind too.
  it.each(
    goals.flatMap((g) => [
      ["inter", g, "2", "col"],
      ["inter", g, "3", "pv"],
      ["upper", g, "1", "col"],
      ["upper", g, "2", "w"],
    ]),
  )("%s %s week %s: 70%+ of the pack is %s", (lv, g, w, type) => {
    const p = VOCAB_GOAL[lv][g][w] as Item[];
    expect(p.filter((it) => it[0] === type).length).toBeGreaterThanOrEqual(
      p.length * 0.7,
    );
  });

  it("Pre packs keep exactly the progress keys they had", () => {
    for (const g of goals)
      expect(
        added("pre", g)
          .map((x) => keyOf("pre", x))
          .sort(),
      ).toEqual((prePackKeys as Record<string, string[]>)[g]);
  });

  it("levels without packs are the same for every goal", () => {
    for (const lv of ["beginner", "pre", "inter", "upper"].filter(
      (l) => !PACKED[l],
    ))
      for (const g of goals)
        expect(levelData(lv, [], g)).toEqual(levelData(lv, []));
  });

  it.each(levels)(
    "%s: changing goal keeps a pack card's progress, due again on return",
    (lv) => {
      const k = keyOf(lv, added(lv, "kerja")[0]);
      const srs = { [k]: { st: 1, due: 0 } };
      // Progress is read without packs (store, import): the key stays.
      expect(Object.keys(migrateProgress(srs, allLevelData([])))).toEqual([k]);
      expect(dueKeysOf(srs, { [k]: 1 }, allLevelData([], "harian"), 1)).toEqual(
        [],
      );
      expect(dueKeysOf(srs, { [k]: 1 }, allLevelData([], "kerja"), 1)).toEqual([
        k,
      ]);
    },
  );

  it.each(levels)("%s: words for Gemini put the goal's pack first", (lv) => {
    const x = added(lv, "luar-negeri")[0];
    const en = x.it[1].replace(/\s*\([^)]*\)/g, "").trim();
    expect(wordsOfWeek(lv, x.w, 60, "luar-negeri").slice(0, 30)).toContain(en);
    expect(wordsOfWeek(lv, x.w)).not.toContain(en);
  });

  it.each(
    ["inter", "upper"].flatMap((lv) => goals.map((g) => [lv, g] as const)),
  )("%s %s: every pack card has a translated note", async (lv, g) => {
    await loadNotes();
    for (const { it: card } of added(lv, g)) {
      expect(hasNote(card[1]), card[1]).toBe(true);
      const n = noteOf(card[1]);
      expect(n?.core, card[1]).toBeTruthy();
      for (const [en] of n?.use ?? []) expect(idOf(en), en).toBeTruthy();
    }
  });
});
