import { describe, expect, it } from "vitest";

import { CORE_COUNT, TENSES } from "@/const/tenses.constant";

// The Tense page promises one structure for every tense.
describe("tense page data", () => {
  it("has eight tenses, the first four to start with", () => {
    expect(TENSES).toHaveLength(8);
    expect(CORE_COUNT).toBe(4);
    expect(new Set(TENSES.map((t) => t.name)).size).toBe(8);
  });

  it.each(TENSES.map((t) => [t.name, t] as const))(
    "%s: every block filled",
    (_, t) => {
      expect(t.k).toBeTruthy();
      expect(t.inti).toBeTruthy();
      expect(t.note).toBeTruthy();
      expect(t.uses.length).toBeGreaterThanOrEqual(1);
      expect(t.uses.length).toBeLessThanOrEqual(3);
      for (const [what, , en, id] of t.uses) {
        expect(what && en && id).toBeTruthy();
      }
      // + − ?, each with a formula and a sentence to hear.
      expect(t.forms).toHaveLength(3);
      for (const [f, en] of t.forms) expect(f && en).toBeTruthy();
      expect(t.cmp.every(Boolean)).toBe(true);
      expect(t.traps.length).toBeGreaterThanOrEqual(1);
      expect(t.traps.length).toBeLessThanOrEqual(2);
      for (const [w, r, why] of t.traps) {
        expect(w).not.toBe(r);
        expect(why).toBeTruthy();
      }
    },
  );
});
