import { describe, expect, it } from "vitest";

import { noteOf, setSharedWords, sharedItemsOf } from "@/lib/content";
import {
  allLevelData,
  dueKeysOf,
  resolveItemKey,
} from "@/lib/helpers/derived.helper";
import { flatten } from "@/lib/helpers/level-data.helper";
import { itemKey } from "@/lib/helpers/storage.helper";
import { formsOf } from "@/lib/helpers/verb-forms.helper";
import type { SharedWord } from "@/lib/types/vocab.types";

const lift: SharedWord = {
  id: "s1",
  level: "pre",
  type: "w",
  en: "hoist",
  pron: "HOIST",
  meaningId: "mengerek",
  example: "They hoisted the flag.",
  v2: "hoisted",
  v3: "hoisted",
  source: "Bacaan: Flag day",
  note: {
    core: "Hoist artinya mengangkat dengan tali.",
    forms: [],
    use: [],
    traps: [],
  },
};

describe("shared words (Dari bacaan)", () => {
  it("count for no level total, exam or practice", () => {
    const before = flatten(allLevelData([]).pre.V).length;
    setSharedWords("pre", [lift]);
    expect(flatten(allLevelData([]).pre.V).length).toBe(before);
    setSharedWords("pre", []);
  });

  it("are found by Ulang under week 0 and dropped once removed", () => {
    setSharedWords("pre", [lift]);
    const all = allLevelData([]);
    const k = itemKey("pre", 0, "w", "hoist");
    expect(resolveItemKey(all, k)?.it[3]).toBe("mengerek");
    const srs = { [k]: { st: 1, due: 0 } };
    expect(dueKeysOf(srs, { [k]: 1 }, all, 5)).toEqual([k]);
    setSharedWords("pre", []);
    expect(resolveItemKey(all, k)).toBeNull();
    expect(dueKeysOf(srs, { [k]: 1 }, all, 5)).toEqual([]);
  });

  it("carry their verb forms and note like a built-in card", () => {
    setSharedWords("pre", [lift]);
    const [it] = sharedItemsOf("pre");
    expect(it.slice(0, 5)).toEqual([
      "w",
      "hoist",
      "HOIST",
      "mengerek",
      "They hoisted the flag.",
    ]);
    expect(formsOf(it)).toMatchObject({ v2: "hoisted", v3: "hoisted" });
    expect(noteOf("hoist")?.core).toContain("tali");
    setSharedWords("pre", []);
    expect(noteOf("hoist")).toBeNull();
  });
});
