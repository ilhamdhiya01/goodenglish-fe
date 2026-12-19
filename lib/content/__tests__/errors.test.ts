import { describe, expect, it } from "vitest";

import { LEVELS } from "@/const/levels.constant";
import { VOCAB_ERRORS } from "@/lib/content";
import type { ErrorGroup } from "@/lib/types/scenario.types";

describe("Kesalahan umum", () => {
  const groups = VOCAB_ERRORS as ErrorGroup[];

  it("has at least one category for every level", () => {
    for (const [id] of LEVELS) {
      // A group without lv belongs to pre (ErrorsPage).
      expect(
        groups.filter((g) => (g.lv || "pre") === id).length,
        id,
      ).toBeGreaterThan(0);
    }
  });

  it("gives every item a wrong and a different right sentence", () => {
    for (const g of groups) {
      for (const [wrong, right] of g.items) {
        expect(wrong.trim(), g.cat).not.toBe("");
        expect(right.split(" / ")[0].trim(), g.cat).not.toBe(wrong.trim());
      }
    }
  });
});
