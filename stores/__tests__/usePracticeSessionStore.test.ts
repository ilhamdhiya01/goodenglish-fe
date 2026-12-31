import { beforeEach, describe, expect, it } from "vitest";

import { ASK_GEN } from "@/lib/helpers/ask-gen.helper";
import { save, STORAGE_KEYS } from "@/lib/helpers/storage.helper";
import type { AskQ } from "@/lib/types/ask-practice.types";
import { usePracticeSessionStore } from "@/stores/usePracticeSessionStore";

const saved = (qs: AskQ[]) => ({
  stage: "type",
  P: { stage: "type", qs, i: 0, picked: null, typed: "", built: [] },
});

describe("saved Bertanya sessions", () => {
  beforeEach(() => localStorage.clear());

  it("one with questions from the old generator starts again", () => {
    const [q] = ASK_GEN.make("r2", 1, 1, {});
    save(STORAGE_KEYS.practiceSession, {
      sessions: {
        r1: saved([{ ...q, ans: "Has you called the car?" }]),
        r2: saved([q]),
        // Topic banks keep theirs.
        whb1: saved([{ ...q, ans: "I was here." }]),
      },
      sets: {},
    });
    usePracticeSessionStore.getState().hydrate();
    const { sessions } = usePracticeSessionStore.getState();
    expect(sessions.r1).toEqual({ stage: "type", P: null });
    expect(sessions.r2.P?.qs[0].ans).toBe(q.ans);
    expect(sessions.whb1.P).not.toBeNull();
  });
});
