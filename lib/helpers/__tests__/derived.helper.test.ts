import { describe, expect, it } from "vitest";

import { allLevelData, migrateProgress } from "@/lib/helpers/derived.helper";

describe("migrateProgress", () => {
  const all = allLevelData([]);

  it("moves progress of a renamed card to its new key", () => {
    expect(
      migrateProgress(
        { "beginner|2:w:grey": 1, "10:col:ball park figure": 1 },
        all,
      ),
    ).toEqual({ "beginner|2:w:gray": 1, "10:col:ballpark figure": 1 });
  });

  it("keeps the new card's own progress when both keys exist", () => {
    expect(
      migrateProgress(
        { "beginner|2:w:grey": "old", "beginner|2:w:gray": "new" },
        all,
      )["beginner|2:w:gray"],
    ).toBe("new");
  });
});
