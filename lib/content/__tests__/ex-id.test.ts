import { expect, it } from "vitest";

import { exIdLoaded, idOf, loadExId, VOCAB_ID } from "../index";

// ex-id.js used to run in the pack order of index.ts; now it loads later.
// After loadExId() every translation must be what the old order gave.
const raw = import.meta.glob("../raw/*.js", { eager: true }) as Record<
  string,
  { default: (w: object) => void }
>;
const OLD_ORDER = [
  ..."w1 w2 w3 w4 w5 w6 w7 w8 w9 w10 w11 w12 x1 x2 x3 x4 x5 x6 x7".split(" "),
  ..."beginner inter upper adv extras forms pron ask askgen id notes".split(
    " ",
  ),
  ..."notes-v2-index notes-v2-goal-index extras2 ttt ex-id".split(" "),
  "extras3",
  "extras4",
  "extras5",
];

it("gives the same example translations as before, once loaded", async () => {
  const old: { VOCAB_ID?: { map: Record<string, string> } } = {};
  OLD_ORDER.forEach((n) => raw[`../raw/${n}.js`].default(old));
  const map = (VOCAB_ID as unknown as { map: Record<string, string> }).map;
  const fixed = "I get up at six.";

  expect(exIdLoaded()).toBe(false);
  expect(idOf(fixed)).not.toBe(old.VOCAB_ID!.map[fixed]);

  await loadExId();
  expect(exIdLoaded()).toBe(true);
  expect(map).toEqual(old.VOCAB_ID!.map);
});
