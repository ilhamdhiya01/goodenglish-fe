import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/helpers/progress-sync.helper", () => ({
  queueProgress: vi.fn(),
}));
const getWordNote = vi.fn();
vi.mock("@/services/reading.service", () => ({
  getWordNote: (...a: unknown[]) => getWordNote(...a),
}));

const { useProgressStore } = await import("@/stores/useProgressStore");
const { ensurePersonalNote } = await import("../personal-note.helper");
const { hasNote, idOf, noteOf } = await import("@/lib/content");

const card = {
  key: "c1",
  level: "pre",
  week: 1,
  type: "w",
  en: "lift",
  id: "mengangkat",
  pron: "lift",
  ex: "She lifts weights.",
  personal: true,
};
const note = {
  core: "Lift artinya mengangkat sesuatu ke atas.",
  forms: [["lifted", "bentuk lampau"]],
  use: [["He lifted the box.", "Dia mengangkat kotak itu."]],
  traps: [],
};
const stored = () =>
  useProgressStore.getState().custom.find((c) => c.key === "c1")!;

describe("ensurePersonalNote", () => {
  beforeEach(() => {
    getWordNote.mockReset();
    useProgressStore.getState().setCustom(() => [card]);
  });

  it("keeps the AI note on the card, so Kosakata, Ulang and Tanya AI show it", async () => {
    getWordNote.mockResolvedValue({
      data: { needsNote: true, note, cached: false },
    });
    await ensurePersonalNote(stored());
    expect(getWordNote).toHaveBeenCalledWith({
      lemma: "lift",
      meaningId: "mengangkat",
      level: "pre",
      sentence: "She lifts weights.",
    });
    expect(stored()).toMatchObject({ note, noteChecked: true });
    expect(hasNote("lift")).toBe(true);
    expect(noteOf("lift")?.core).toBe(note.core);
    expect(idOf("He lifted the box.")).toBe("Dia mengangkat kotak itu.");
  });

  it("asks once: a word that needs no note is not asked again", async () => {
    getWordNote.mockResolvedValue({
      data: { needsNote: false, note: null, cached: true },
    });
    await ensurePersonalNote(stored());
    await ensurePersonalNote(stored());
    expect(getWordNote).toHaveBeenCalledTimes(1);
    expect(stored()).toMatchObject({ noteChecked: true });
    expect(stored().note).toBeUndefined();
  });

  it("keeps the card when the request fails, and tries again later", async () => {
    getWordNote.mockRejectedValueOnce(new Error("offline"));
    await ensurePersonalNote(stored());
    expect(stored().noteChecked).toBeUndefined();
    getWordNote.mockResolvedValue({
      data: { needsNote: true, note, cached: true },
    });
    await ensurePersonalNote(stored());
    expect(stored().note?.core).toBe(note.core);
  });

  it("stops asking when the server refuses the word for good", async () => {
    getWordNote.mockRejectedValue({ response: { status: 400 } });
    await ensurePersonalNote(stored());
    expect(stored().noteChecked).toBe(true);
  });
});
