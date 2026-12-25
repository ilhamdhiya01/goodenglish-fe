import { describe, expect, it } from "vitest";

import { allLevelData, dueKeysOf } from "../derived.helper";

describe("due cards", () => {
  it("cards of words that no longer exist are not counted (Ulang skips them)", () => {
    const all = allLevelData([]);
    const T = 30_000;
    const srs = {
      "1:w:be": { st: 1, due: T - 1 },
      "s:deleted-shared-word": { st: 1, due: T - 1 },
      "1:w:have": { st: 1, due: T + 3 },
    };
    const known = {
      "1:w:be": 1 as const,
      "s:deleted-shared-word": 1 as const,
      "1:w:have": 1 as const,
    };
    expect(dueKeysOf(srs, known, all, T)).toEqual(["1:w:be"]);
    // Without level data (older callers) every due key still counts.
    expect(dueKeysOf(srs, known, undefined, T)).toHaveLength(2);
  });

  it("the longest overdue comes first, the same day in learning order", () => {
    const T = 30_000;
    const srs = {
      "1:w:be": { st: 1, due: T },
      "1:w:have": { st: 1, due: T - 5 },
      "1:w:do": { st: 1, due: T },
      "1:w:go": { st: 1, due: T - 9 },
    };
    const known = Object.fromEntries(
      Object.keys(srs).map((k) => [k, 1 as const]),
    );
    expect(dueKeysOf(srs, known, undefined, T)).toEqual([
      "1:w:go",
      "1:w:have",
      "1:w:be",
      "1:w:do",
    ]);
  });

  it("words just forgotten come before everything else", () => {
    const T = 30_000;
    const srs = {
      // Overdue for long, never forgotten.
      "1:w:be": { st: 2, due: T - 9 },
      // Marked yesterday: also at the start, but not forgotten.
      "1:w:have": { st: 0, due: T },
      "1:w:do": { st: 0, due: T, lapses: 1 },
      // Forgotten once, remembered since.
      "1:w:go": { st: 1, due: T - 2, lapses: 1 },
      "1:w:make": { st: 0, due: T - 1, lapses: 3 },
    };
    const known = Object.fromEntries(
      Object.keys(srs).map((k) => [k, 1 as const]),
    );
    expect(dueKeysOf(srs, known, undefined, T)).toEqual([
      "1:w:make",
      "1:w:do",
      "1:w:be",
      "1:w:go",
      "1:w:have",
    ]);
  });
});
