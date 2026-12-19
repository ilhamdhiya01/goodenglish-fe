import { describe, expect, it } from "vitest";

import type { Tense } from "@/lib/types/vocab.types";

import { idOf, VOCAB, VOCAB_L } from "../index";

// The "Fokus tense" card of every week, every level: short enough to learn
// from, and complete (formula, one translated example per row).
const cards: [string, Tense][] = [
  ...Object.keys(VOCAB).map(
    (w) => ["pre " + w, VOCAB[w].tense] as [string, Tense],
  ),
  ...["beginner", "inter", "upper", "adv"].flatMap((l) =>
    Object.keys(VOCAB_L[l].weeks).map(
      (w) => [l + " " + w, VOCAB_L[l].weeks[w].tense] as [string, Tense],
    ),
  ),
];

describe("fokus tense", () => {
  it("covers all 44 weeks", () => {
    expect(cards).toHaveLength(44);
  });

  it.each(cards)("%s: formula, one example per row, short notes", (_, t) => {
    expect(t.rule).toBeTruthy();
    // Sent to the backend with these limits (reading / listening generators).
    expect(t.name.length).toBeLessThanOrEqual(80);
    expect(t.use.length).toBeLessThanOrEqual(300);

    expect(t.form.length).toBeGreaterThanOrEqual(2);
    expect(t.form.length).toBeLessThanOrEqual(4);
    for (const [label, en] of t.form) {
      expect(label).toBeTruthy();
      // One sentence, not a "·" list; "(" would cut the translation key.
      expect(en).not.toMatch(/ · |\(/);
      expect(idOf(en), en).toBeTruthy();
    }

    if (t.markers) expect(t.markers.split(",").length).toBeLessThanOrEqual(5);
    expect(t.tip.length).toBeLessThanOrEqual(140);
    if (t.trap) {
      expect(t.trap[0]).not.toBe(t.trap[1]);
      expect(t.trap[2]).toBeTruthy();
    }
  });

  it("week labels in the plan match the card titles they shorten", () => {
    expect(VOCAB_L.beginner.plan[2][2]).toBe(
      VOCAB_L.beginner.weeks[3].tense.name,
    );
  });
});
