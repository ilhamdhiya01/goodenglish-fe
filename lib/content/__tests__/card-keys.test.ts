import { describe, expect, it } from "vitest";

import { TUJUAN } from "@/const/tujuan.constant";
import { loadGoalPacks } from "@/lib/content";
import { ALTERNATIVES } from "@/lib/content/alternatives";
import { flatten, levelData } from "@/lib/helpers/level-data.helper";
import { itemKey } from "@/lib/helpers/storage.helper";

describe("card keys", () => {
  // Progress (memorised, review schedule, Kalimatku) is stored per key: two
  // cards with one key would share it.
  it.each(["beginner", "pre", "inter", "upper", "adv"])(
    "%s: no two cards share a progress key",
    (lv) => {
      const seen = new Map<string, string>();
      const twice: string[] = [];
      for (const x of flatten(levelData(lv, []).V)) {
        const k = itemKey(lv, x.w, x.it[0], x.it[1]);
        if (seen.has(k)) twice.push(`${k} (${seen.get(k)} / ${x.it[3]})`);
        seen.set(k, x.it[3]);
      }
      expect(twice).toEqual([]);
    },
  );

  it("every answer alternative belongs to a card", async () => {
    const goals = TUJUAN.map((t) => t.id);
    await Promise.all(goals.map(loadGoalPacks));
    const cards = ["beginner", "pre", "inter", "upper", "adv"].flatMap((lv) =>
      goals.flatMap((goal) =>
        flatten(levelData(lv, [], goal).V).map((x) => x.it),
      ),
    );
    const lost = Object.keys(ALTERNATIVES).filter((k) => {
      const [en, meaning = ""] = k.split("|");
      return !cards.some((it) => it[1] === en && it[3].startsWith(meaning));
    });
    expect(lost).toEqual([]);
  });
});

describe('"X vs Y" cards', () => {
  it("are reading only: out of items (counts, Ulang, quiz), in compare", () => {
    const V = levelData("upper", []).V;
    const all = Object.values(V);
    expect(all.flatMap((d) => d.items).some((it) => / vs /.test(it[1]))).toBe(
      false,
    );
    expect(all.flatMap((d) => d.compare ?? []).length).toBeGreaterThan(40);
  });
});
