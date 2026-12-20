import type { Tujuan } from "@/const/tujuan.constant";
import type { LevelId } from "@/lib/types/session.types";
import type { WordNote } from "@/lib/types/vocab.types";

// "Bacaan" (graded reading). Texts come from goodenglish-be reading.

export type ReadingSlot = "A" | "B";

/** Word range per slot (product spec). */
export const SLOT_WORDS: Record<ReadingSlot, [number, number]> = {
  A: [150, 200],
  B: [200, 300],
};

export interface ReadingParagraph {
  en: string;
  id: string;
}

export interface GlossaryEntry {
  word: string;
  meaningId: string;
}

export type ReadingQuestion =
  | {
      type: "mcq";
      question: string;
      options: string[];
      answerIndex: number;
      explanationId: string;
    }
  | {
      type: "true_false";
      statement: string;
      answer: boolean;
      explanationId: string;
    }
  | { type: "find_word"; promptId: string; answer: string };

/** Content rules a draft misses (computed by the backend). */
export type ReadingWarning =
  | { code: "word_count"; count: number; min: number; max: number }
  | { code: "few_target_words"; found: number; min: number }
  | { code: "targets_not_in_text"; words: string[] }
  | { code: "find_word_not_in_text"; word: string };

export interface ReadingText {
  id: string;
  level: LevelId;
  week: number;
  slot: ReadingSlot;
  status: "draft" | "published";
  title: string;
  paragraphs: ReadingParagraph[];
  targetWordsUsed: string[];
  glossary: GlossaryEntry[];
  questions: ReadingQuestion[];
  wordCount: number;
  warnings: ReadingWarning[];
  createdBy: string | null;
  publishedAt: string | null;
  /** The WIB day the server made it for (YYYY-MM-DD). */
  day: string;
  /** Tujuan belajar it is for; null = every goal. Optional: older backends. */
  goal?: Tujuan | null;
  createdAt: string;
  updatedAt: string;
}

/** Admin edit. */
export interface UpdateReadingBody {
  title?: string;
  paragraphs?: ReadingParagraph[];
  targetWordsUsed?: string[];
  glossary?: GlossaryEntry[];
  questions?: ReadingQuestion[];
}

export interface WordMeaning {
  lemma: string;
  meaningId: string;
  pron: string;
  /** Past simple / past participle when a verb in that sentence ("" = not a
   * verb there; missing = looked up before forms existed). */
  v2?: string;
  v3?: string;
}

/** Admin › Bacaan › Arti kata: a meaning saved from a learner's tap. */
export interface SavedWordMeaning extends WordMeaning {
  id: string;
  word: string;
  level: LevelId;
  /** The sentence it was looked up in ("" = saved before sentences). */
  sentence: string;
  createdAt: string;
  updatedAt: string;
}

export interface LookupResult extends WordMeaning {
  word: string;
  cached: boolean;
}

/** One finished text (quiz answered). */
export interface ReadingResult {
  id: string;
  /** ISO date-time. */
  date: string;
  textId: string;
  title: string;
  level: LevelId;
  week: number;
  score: number;
  total: number;
  /** Words saved to Ulang while reading. */
  savedWords: number;
}

/** Progress doc `reading` (Export/Import v6). */
export interface ReadingData {
  results: ReadingResult[];
  /** textId → ISO date first finished. */
  done: Record<string, string>;
  /** "level|word" → meaning from /reading/lookup (local cache). */
  lookups: Record<string, WordMeaning>;
}

/** Admin › Bacaan › Penjelasan kata: an explanation the AI wrote for a word
 * learners saved (shared by every learner). */
export interface SavedWordNote {
  id: string;
  lemma: string;
  meaningId: string;
  level: LevelId;
  needsNote: boolean;
  note: WordNote | null;
  createdAt: string;
  updatedAt: string;
}
