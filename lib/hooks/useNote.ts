import { useEffect, useSyncExternalStore } from "react";

import {
  allNotesLoaded,
  hasNote,
  loadNotes,
  noteOf,
  notesVersionNow,
  onNotesLoaded,
  type WordNote,
} from "@/lib/content";

// The note of one word (null while its file is still loading, or without a
// word). The notes come in separate files: the active level's arrive in the
// background (AppShell); a note that isn't in yet fetches the rest.
export const useNote = (en?: string): WordNote | null => {
  useSyncExternalStore(onNotesLoaded, notesVersionNow, notesVersionNow);
  const note = noteOf(en);
  const missing = !!en && !note && hasNote(en) && !allNotesLoaded();
  useEffect(() => {
    if (missing) loadNotes().catch(() => {});
  }, [missing]);
  return note;
};
