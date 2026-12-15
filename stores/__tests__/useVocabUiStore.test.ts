import { afterEach, describe, expect, it, vi } from "vitest";

import { useVocabUiStore } from "../useVocabUiStore";

afterEach(() => vi.useRealTimers());

describe("flashFocus", () => {
  it("keeps the focus until the card ends it, even past 2s (slow page)", () => {
    vi.useFakeTimers();
    const s = useVocabUiStore.getState();
    s.flashFocus("pre|1|w|be");
    vi.advanceTimersByTime(5000);
    expect(useVocabUiStore.getState().focusKey).toBe("pre|1|w|be");
    s.endFocus("other");
    expect(useVocabUiStore.getState().focusKey).toBe("pre|1|w|be");
    s.endFocus("pre|1|w|be");
    expect(useVocabUiStore.getState().focusKey).toBe("");
  });

  it("clears itself when the card never shows", () => {
    vi.useFakeTimers();
    useVocabUiStore.getState().flashFocus("pre|1|w|be");
    vi.advanceTimersByTime(15000);
    expect(useVocabUiStore.getState().focusKey).toBe("");
  });
});
