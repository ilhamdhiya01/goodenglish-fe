import { describe, expect, it } from "vitest";

import { VOCAB, VOCAB_L, VOCAB_X } from "@/lib/content";
import { MEANING_CONTEXT } from "@/lib/content/meaning-context";
import verbCards from "@/lib/content/verb-forms.json";
import { formsOf } from "@/lib/helpers/verb-forms.helper";
import type { Item } from "@/lib/types/vocab.types";

// Every vocabulary card as the app shows it (meanings already with context).
const cards: Item[] = [];
const walk = (x: unknown): void => {
  if (Array.isArray(x)) {
    if (
      /^[a-z]{1,4}$/.test(x[0]) &&
      typeof x[1] === "string" &&
      typeof x[3] === "string"
    )
      cards.push(x as Item);
    else x.forEach(walk);
  } else if (x && typeof x === "object") Object.values(x).forEach(walk);
};
walk([VOCAB, VOCAB_X, VOCAB_L]);

// verb-forms.json is keyed by the meaning as written in raw/*.js.
const ORIGINAL = new Map(
  Object.entries(MEANING_CONTEXT).map(([k, shown]) => {
    const at = k.indexOf("|");
    return [`${k.slice(0, at)}|${shown}`, k.slice(at + 1)];
  }),
);
const original = (it: Item) => ORIGINAL.get(`${it[1]}|${it[3]}`) ?? it[3];

describe("verb forms after meaning context", () => {
  it("a card keeps its V2/V3 when its meaning got context", () => {
    const lost = cards
      .filter((it) => `${it[0]}|${it[1]}|${original(it)}` in verbCards)
      .filter((it) => !formsOf(it))
      .map((it) => `${it[1]} · ${it[3]}`);
    expect(lost).toEqual([]);
  });

  it("e.g. sleep (with context) is still sleep → slept → slept", () => {
    const sleep = cards.find(
      (it) => it[1] === "sleep" && it[3].startsWith("tidur ("),
    )!;
    expect(sleep).toBeTruthy();
    expect(formsOf(sleep)).toMatchObject({ v2: "slept", v3: "slept" });
  });
});
