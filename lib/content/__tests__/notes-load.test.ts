import { expect, it } from "vitest";

import {
  allNotesLoaded,
  loadExId,
  loadLevelNotes,
  loadNotes,
  noteOf,
  VOCAB_ID,
} from "../index";

// The notes files used to load all at once, in one order; now the active
// level's come first and the rest on demand. Whatever the order, notes and
// example translations must end up exactly as before.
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
  ..."beginner pre inter upper adv extra goal"
    .split(" ")
    .map((f) => `notes-v2-${f}`),
];
type Old = {
  VOCAB_ID: { map: Record<string, string> };
  VOCAB_NOTES: { get: (en: string) => unknown };
  VOCAB_NOTES_RAW: { M: Record<string, string> };
};

it("gives the same notes and translations when files load in reverse", async () => {
  const old = {} as Old;
  OLD_ORDER.forEach((n) => raw[`../raw/${n}.js`].default(old));

  await loadExId();
  // Later files first: the order that would change the outcome if wrong.
  for (const f of ["goal", "upper", "inter", "pre"]) await loadLevelNotes(f);
  expect(allNotesLoaded()).toBe(false);
  await loadNotes();
  expect(allNotesLoaded()).toBe(true);

  const map = (VOCAB_ID as unknown as { map: Record<string, string> }).map;
  expect(map).toEqual(old.VOCAB_ID.map);
  const words = Object.keys(old.VOCAB_NOTES_RAW.M);
  expect(words.length).toBeGreaterThan(3000);
  for (const w of words) expect(noteOf(w), w).toEqual(old.VOCAB_NOTES.get(w));
});
