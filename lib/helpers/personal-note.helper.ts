import type { CustomWord } from "@/lib/types/vocab.types";
import { getWordNote } from "@/services/reading.service";
import { useProgressStore } from "@/stores/useProgressStore";

// A private card saved from Bacaan gets the AI's explanation of its word
// (once per word, meaning and level on the server, shared by every
// learner). Asked right after saving, and again whenever the card is shown
// until one answer arrives; the card itself is saved either way.
const inFlight = new Set<string>();

// The server refused this word for good (bad word, no Bacaan): stop asking.
const final = (err: unknown) => {
  const status = (err as { response?: { status?: number } })?.response?.status;
  return status === 400 || status === 403 || status === 422;
};

export const ensurePersonalNote = async (card: CustomWord): Promise<void> => {
  if (!card.personal || card.noteChecked || inFlight.has(card.key)) return;
  inFlight.add(card.key);
  const mark = (patch: Partial<CustomWord>) =>
    useProgressStore
      .getState()
      .setCustom((cs) =>
        cs.map((c) => (c.key === card.key ? { ...c, ...patch } : c)),
      );
  try {
    const { needsNote, note } = (
      await getWordNote({
        lemma: card.en,
        meaningId: card.id,
        level: card.level,
        sentence: card.ex || undefined,
      })
    ).data;
    mark({ noteChecked: true, ...(needsNote && note ? { note } : {}) });
  } catch (err) {
    if (final(err)) mark({ noteChecked: true });
  } finally {
    inFlight.delete(card.key);
  }
};
