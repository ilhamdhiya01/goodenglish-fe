import { beforeAll, expect, it } from "vitest";

import {
  loadGoalPacks,
  VOCAB,
  VOCAB_GOAL,
  VOCAB_L,
  VOCAB_X,
} from "@/lib/content";
import { judgeTyped } from "@/lib/helpers/typed-answer.helper";

// Two cards with the very same meaning ask the same question, so each must
// accept the other's word: add it to ALTERNATIVES or tell the meanings apart.
type Card = [type: string, en: string, pron: string, id: string];

const cards: Card[] = [];
const collect = (v: unknown) => {
  if (Array.isArray(v)) {
    if (v.length >= 4 && v.slice(0, 4).every((x) => typeof x === "string"))
      cards.push(v as unknown as Card);
    else v.forEach(collect);
  } else if (v && typeof v === "object") Object.values(v).forEach(collect);
};

beforeAll(async () => {
  await Promise.all(["harian", "kerja", "luar-negeri"].map(loadGoalPacks));
  [VOCAB, VOCAB_X, VOCAB_L, VOCAB_GOAL].forEach(collect);
}, 60_000);

it("cards with the same meaning accept each other's word", () => {
  expect(cards.length).toBeGreaterThan(7000);
  const byMeaning = new Map<string, Card[]>();
  for (const c of cards) {
    const k = c[3].toLowerCase().replace(/[\s.,!…]+$/, "");
    byMeaning.set(k, [...(byMeaning.get(k) ?? []), c]);
  }
  const unfair = new Set<string>();
  for (const same of byMeaning.values())
    for (const [, en, , id] of same)
      for (const [, word] of same) {
        const other = word.replace(/[()]/g, "");
        if (judgeTyped(en, other, id) !== "ok")
          unfair.add(`${id}: ${en} ← ${other}`);
      }
  expect([...unfair]).toEqual([]);
}, 60_000);
