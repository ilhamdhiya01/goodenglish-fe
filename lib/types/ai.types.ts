import type { Tujuan } from "@/const/tujuan.constant";
import type { LevelId } from "@/lib/types/session.types";

// "Tanya AI" (Gemini via the backend). Roles use Gemini's own names.
export type AiRole = "user" | "model";

/** What the learner is looking at — sent with every question. */
export interface AiContext {
  page?: string;
  level?: LevelId;
  week?: number;
  tujuan?: Tujuan;
  word?: string;
  meaning?: string;
  note?: string;
  /** The card's example sentence, its Indonesian meaning and word type. */
  example?: string;
  exampleId?: string;
  wordType?: string;
  /** An Ulang mistake card, flattened to text (instead of word/meaning/note). */
  mistake?: string;
  /** That card's right sentence, stored with the question. */
  card?: string;
}

/** The word card a question came from. */
export interface AiWord {
  word: string;
  meaning?: string;
  /** The card's example sentence and its Indonesian meaning. */
  example?: string;
  exampleId?: string;
  /** Its type as the app names it ("Phrasal verb", "Kata dasar", …). */
  type?: string;
  /** Set when it is an Ulang mistake card: the card as text, sent as
   * context.mistake; `word` is then its right sentence. */
  mistake?: string;
}

// GET /ai/usage
export interface AiUsage {
  used: number;
  /** null = unlimited. */
  limit: number | null;
}

// GET /ai/conversations: a saved thread, newest first.
export interface AiConversationSummary {
  id: string;
  title: string;
  updatedAt: string;
  messageCount: number;
}

// GET /ai/conversations/:id?before=<message id>: the newest page of
// messages (oldest first), or the page before that message.
export interface AiConversation {
  id: string;
  title: string;
  updatedAt: string;
  messages: (AiMessage & { createdAt: string })[];
  /** Older messages are left to load. */
  hasMore: boolean;
}

export interface AiMessage {
  id: string;
  role: AiRole;
  text: string;
  /** The word this message was about, shown above it. */
  word?: AiWord;
  /** The Ulang mistake card it was about: that card's right sentence. */
  card?: string;
  /** The reply failed; `text` holds the error to show. */
  error?: boolean;
  /** The failure may pass on a second try ("Coba lagi"). */
  retry?: boolean;
}
