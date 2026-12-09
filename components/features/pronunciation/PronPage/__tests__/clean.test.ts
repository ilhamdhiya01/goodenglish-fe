import { describe, expect, it } from "vitest";

import { VOCAB_PRON } from "@/lib/content";

import { clean } from "../PronPage";

describe("clean (what the voice reads)", () => {
  it("drops only the tune arrows, so a list is read whole", () => {
    expect(clean("I need EGGS ↗, MILK ↗, and BREAD ↘.")).toBe(
      "I need EGGS, MILK, and BREAD.",
    );
    expect(clean("Are you COming? ↗")).toBe("Are you COming?");
  });

  it("drops a slip note and asides", () => {
    expect(clean("kar ✗ (getar)")).toBe("kar");
    expect(clean("deVElop (bukan di depan)")).toBe("deVElop");
  });
});

describe("Tekanan kata data", () => {
  // Every capital block is shown as the stressed syllable, so an example
  // may hold only one: the right one.
  it("marks one stressed syllable per example, outside the asides", () => {
    for (const s of VOCAB_PRON.stress as { ex: string[] }[])
      for (const w of s.ex)
        expect(clean(w).match(/[A-Z]{2,}/g), w).toHaveLength(1);
  });

  it("has no spaces inside a word or arrows left to read", () => {
    for (const s of VOCAB_PRON.stress as { ex: string[] }[])
      for (const w of s.ex) expect(clean(w), w).toMatch(/^[A-Za-z]+$/);
  });
});
