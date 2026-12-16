import { expect, it } from "vitest";

import { allNotesLoaded, hasNote, loadLevelNotes, noteOf } from "../index";

it("fetches only the active level's notes in the background", async () => {
  // "hate" has a Pre-intermediate note; "a fish out of water" a goal one.
  expect(hasNote("hate")).toBe(true);
  expect(noteOf("hate")).toBeNull();
  await loadLevelNotes("pre");
  expect(noteOf("hate")?.core).toBeTruthy();
  expect(hasNote("a fish out of water")).toBe(true);
  expect(noteOf("a fish out of water")).toBeNull();
  expect(allNotesLoaded()).toBe(false);
});
