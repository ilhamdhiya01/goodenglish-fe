import { describe, expect, it } from "vitest";

import { VOCAB_SCEN } from "@/lib/content";
import { levelData } from "@/lib/helpers/level-data.helper";
import type { ListeningItem } from "@/lib/types/listening.types";
import type { Scenario } from "@/lib/types/scenario.types";

import {
  cleanSentence,
  dictationMeaning,
  dictationPool,
  lastStageScores,
  pickListeningQuestions,
  pickListenItem,
  stageOf,
} from "../listening.helper";

const SC = VOCAB_SCEN as Scenario[];

describe("cleanSentence", () => {
  it("drops sentences that can't be dictated and strips glosses", () => {
    expect(cleanSentence("The train departs at 9. / I'm leaving.")).toBeNull();
    expect(cleanSentence("Well…")).toBeNull();
    expect(cleanSentence("Yes — of course.")).toBeNull();
    expect(cleanSentence("Thank you.")).toBeNull();
    expect(cleanSentence("A quarter past nine. (9:15)")).toBe(
      "A quarter past nine.",
    );
  });
});

// Mistake cards look the meaning up later (old cards too): every dictation
// sentence that had a meaning still finds one.
describe("dictationMeaning", () => {
  it("finds a meaning for every pool sentence that has one", () => {
    for (const level of ["beginner", "pre", "inter", "upper"]) {
      const data = levelData(level, []);
      for (const s of dictationPool(data, SC, level, 99))
        if (s.meaning)
          expect(dictationMeaning(s.text, SC), s.text).not.toBe("");
    }
  });
});

describe("dictation pool and stages", () => {
  it("has plenty of sentences on every level", () => {
    for (const level of ["beginner", "pre", "inter", "upper"]) {
      const data = levelData(level, []);
      expect(dictationPool(data, SC, level, 99).length).toBeGreaterThan(100);
    }
  });

  it("only takes weeks up to the active week (plus scenario lines)", () => {
    const data = levelData("pre", []);
    const pool = dictationPool(data, SC, "pre", 2);
    expect(pool.every((s) => s.source === "skenario" || s.week <= 2)).toBe(
      true,
    );
    expect(pool.some((s) => s.source === "skenario")).toBe(true);
  });

  it("groups by length and fast speech", () => {
    expect(stageOf({ words: 7, fast: false })).toBe(1);
    expect(stageOf({ words: 8, fast: false })).toBe(2);
    expect(stageOf({ words: 13, fast: false })).toBe(3);
    expect(stageOf({ words: 5, fast: true })).toBe(3);
  });
});

const item = (id: string, week: number): ListeningItem => ({
  id,
  level: "pre",
  week,
  day: null,
  status: "published",
  type: "dialog",
  title: id,
  lines: [],
  questions: [],
  wordCount: 60,
  createdBy: null,
  publishedAt: null,
  createdAt: "",
  updatedAt: "",
});

describe("listen items and the shared picker", () => {
  it("picks a published item of the active week or earlier, unseen first", () => {
    const items = [item("a", 1), item("b", 2), item("c", 5)];
    expect(pickListenItem(items, 2, { a: 1 }, 1)?.id).toBe("b");
    expect(pickListenItem(items, 1, { a: 1 }, 1)?.id).toBe("a");
    expect(pickListenItem([], 3, {}, 1)).toBeNull();
  });

  // Menyimak harian (week 0) is open in every week, and new ones come first.
  it("pickListenItem serves a fresh daily item before a seen weekly one", () => {
    const items = [
      item("weekly", 1),
      { ...item("daily", 0), day: "2026-11-23" },
    ];
    expect(pickListenItem(items, 1, { weekly: 1 }, 1)?.id).toBe("daily");
  });

  it("pickListeningQuestions mixes stages and returns the asked numbers", () => {
    const r = pickListeningQuestions({
      data: levelData("pre", []),
      scenarios: SC,
      level: "pre",
      items: [item("a", 1), item("b", 3), item("c", 12)],
      upToWeek: 6,
      dictation: 6,
      listen: 5,
      seed: 9,
    });
    expect(r.dictation).toHaveLength(6);
    expect(new Set(r.dictation.map((s) => stageOf(s))).size).toBe(3);
    expect(r.items.map((i) => i.id).sort()).toEqual(["a", "b"]);
  });
});

describe("lastStageScores", () => {
  const r = (
    tab: "dikte" | "dengar" | "bunyi",
    stage: number,
    score: number,
    total: number,
    date: string,
  ) => ({
    id: date,
    date,
    tab,
    stage,
    score,
    total,
    questions: 10,
    level: "pre",
    week: 1,
  });

  it("gives the newest result of each stage of one tab, as a percent", () => {
    const got = lastStageScores(
      [
        r("dikte", 1, 6, 10, "2026-12-01T00:00:00Z"),
        r("dikte", 1, 9, 10, "2026-12-03T00:00:00Z"),
        r("dikte", 2, 13, 20, "2026-12-02T00:00:00Z"),
        r("bunyi", 3, 20, 20, "2026-12-04T00:00:00Z"),
      ],
      "dikte",
    );
    expect(got).toEqual({ 1: 90, 2: 65, 3: null });
  });

  it("is null for every stage when nothing was done", () => {
    expect(lastStageScores([], "dengar")).toEqual({
      1: null,
      2: null,
      3: null,
    });
  });
});
