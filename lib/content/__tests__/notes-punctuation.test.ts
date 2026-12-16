import { expect, it } from "vitest";

import { hasNote, loadLevelNotes, noteOf } from "../index";

// A card written with punctuation ("less?") finds the note of the plain word.
// "less" gets its note only from the Pre-intermediate file, so the lookup
// must still work when that file arrives after the first punctuated lookup.
it("finds a punctuated card's note after its file loads", async () => {
  expect(hasNote("less")).toBe(false);
  expect(hasNote("less?")).toBe(false);
  await loadLevelNotes("pre");
  expect(hasNote("less")).toBe(true);
  expect(hasNote("less?")).toBe(true);
  expect(noteOf("less?")).toEqual(noteOf("less"));
});
