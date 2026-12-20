import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { usePathname } from "next/navigation";
import { useCallback } from "react";

import { accessErrorText } from "@/const/access.constant";
import { typeDef } from "@/const/vocab-types.constant";
import { hasNote, idOf, loadNotes, noteOf, type WordNote } from "@/lib/content";
import { laporAktivitas } from "@/lib/rencana/lapor";
import type {
  AiContext,
  AiConversation,
  AiMessage,
  AiRole,
  AiWord,
} from "@/lib/types/ai.types";
import type { ErrorResponse } from "@/lib/types/api.types";
import type { LevelId } from "@/lib/types/session.types";
import type { Item } from "@/lib/types/vocab.types";
import {
  AiError,
  deleteAiConversation,
  getAiConversation,
  getAiUsage,
  listAiConversations,
  streamChat,
} from "@/services/ai.service";
import { type AiPending, useAiChatStore } from "@/stores/useAiChatStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { addMistake } from "@/stores/useMistakeStore";
import { useTujuan } from "@/stores/usePlanStore";

export const aiKeys = {
  usage: ["ai-usage"] as const,
  conversations: ["ai-conversations"] as const,
};

// The backend's limits (ChatDto): 30 turns, a question ≤ 1000 characters,
// earlier answers ≤ 6000.
const HISTORY_TURNS = 30;
export const MAX_QUESTION = 1000;
const MAX_ANSWER = 6000;

const newId = () => Math.random().toString(36).slice(2, 10);

// A word's explanation from the app, flattened so the model answers in line
// with what the card already teaches.
const noteText = (n: WordNote): string =>
  [
    n.core,
    ...(n.forms ?? []).map(([a, b]) => `- ${a}: ${b}`),
    ...(n.traps ?? []).map(
      ([wrong, right, why]) =>
        `- Salah: ${wrong} → Benar: ${right}${why ? ` (${why})` : ""}`,
    ),
  ]
    .join("\n")
    .slice(0, 3000);

/** What the card a question came from adds to the context. A mistake card
 * goes as text plus its sentence (stored as the question's card), not as a
 * word: the server would store the sentence as a word. */
export const cardContext = (word: AiWord, note: WordNote | null): AiContext =>
  word.mistake
    ? { mistake: word.mistake, card: word.word }
    : {
        word: word.word,
        meaning: word.meaning,
        example: word.example,
        exampleId: word.exampleId,
        wordType: word.type,
        note: note ? noteText(note) : undefined,
      };

/** A Kosakata card as the word Tanya AI is asked about: with its example
 * (and that sentence's meaning) and type, so a word with several senses is
 * explained in the one the card uses. */
export const aiWordOf = ([t, en, , id, ex]: Item): AiWord => ({
  word: en,
  meaning: id,
  example: ex ? ex.slice(0, 300) : undefined,
  exampleId: ex ? idOf(ex)?.slice(0, 300) || undefined : undefined,
  type: typeDef(t).label,
});

// Stored messages → what Gemini sees. Failed replies are dropped, and
// same-role neighbours are merged so the turns alternate and start with the
// learner.
export const toHistory = (messages: AiMessage[]) => {
  const turns: { role: AiRole; text: string }[] = [];
  for (const m of messages) {
    if (m.error || !m.text.trim()) continue;
    const text = m.text;
    const last = turns[turns.length - 1];
    if (last?.role === m.role) last.text += "\n\n" + text;
    else turns.push({ role: m.role, text });
  }
  const recent = turns.slice(-HISTORY_TURNS);
  while (recent[0]?.role === "model") recent.shift();
  return recent.map((t) => ({
    role: t.role,
    text: t.text.slice(0, t.role === "user" ? MAX_QUESTION : MAX_ANSWER),
  }));
};

const errorCode = (err: unknown): string =>
  (err as AxiosError<ErrorResponse>).response?.data?.errors?.[0]?.message ??
  "ai_failed";

const errorText = (err: unknown): string => {
  if (err instanceof AiError)
    return err.status === 401
      ? accessErrorText("session_invalid")
      : accessErrorText(err.message);
  const axiosErr = err as AxiosError<ErrorResponse>;
  if (axiosErr.response?.status === 401)
    return accessErrorText("session_invalid");
  return accessErrorText(axiosErr.message);
};

export const useAiUsage = (enabled: boolean) => {
  const { data } = useQuery({
    queryKey: aiKeys.usage,
    queryFn: getAiUsage,
    select: (r) => r.data,
    enabled,
  });
  return data;
};

// The answer being streamed, so "Berhenti" can cut it off.
let streaming: AbortController | null = null;

/** Stops the answer that is streaming in; what arrived so far is kept. */
export const stopAiAnswer = () => streaming?.abort();

// A failed check from Kalimatku keeps where it came from, so "Coba lagi" can
// still put a wrong sentence in Buku kesalahanku. Keyed by the failed reply.
const failedFrom = new Map<string, AiPending["mistake"]>();

// Worth a second try: the model failed or the connection broke. Not a used-up
// quota, an ended session or a token without Tanya AI.
const retryable = (err: unknown) =>
  !(err instanceof AiError) ||
  (err.message === "ai_failed" && err.status !== 401);

// Sends a message (a question, or a sentence to check: the model tells them
// apart), writing both sides of the exchange into useAiChatStore (the answer
// grows as it streams in).
export const useAiChat = () => {
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const level = useLevelStore((s) => s.level) as LevelId;
  const week = useLevelStore((s) => s.week);
  const tujuan = useTujuan();
  const word = useAiChatStore((s) => s.word);

  // Read when the question goes, after its note file has loaded (ask).
  const context = useCallback((): AiContext => {
    return {
      page: pathname.split("/")[1] || undefined,
      level,
      week,
      tujuan,
      ...(word ? cardContext(word, noteOf(word.word)) : {}),
    };
  }, [pathname, level, week, tujuan, word]);

  const ask = useCallback(
    async (text: string, from?: AiPending["mistake"]) => {
      const store = useAiChatStore.getState();
      const question = text.trim().slice(0, MAX_QUESTION);
      if (!question || store.busy) return;

      store.append({
        id: newId(),
        role: "user",
        text: question,
        ...(store.word?.mistake
          ? { card: store.word.word }
          : { word: store.word ?? undefined }),
      });
      const replyId = newId();
      const history = toHistory(useAiChatStore.getState().messages);
      store.append({ id: replyId, role: "model", text: "" });
      store.setBusy(true);
      const controller = new AbortController();
      streaming = controller;
      // A word whose note file isn't loaded yet (another level, Cari): wait
      // for it once, so the note goes with the question.
      const w = store.word;
      if (w && !w.mistake && !noteOf(w.word) && hasNote(w.word))
        await loadNotes().catch(() => undefined);

      let answer = "";
      try {
        await streamChat(
          {
            messages: history,
            context: context(),
            conversationId: store.conversationId ?? undefined,
          },
          {
            onMeta: (id) => useAiChatStore.getState().setConversationId(id),
            onText: (t) => {
              answer += t;
              useAiChatStore.getState().update(replyId, { text: answer });
            },
            // Every checked sentence counts for Rencana. Only a sentence sent
            // by a check button (Kalimatku: `from`) goes to Buku kesalahanku
            // when wrong; what is typed in the chat never does, since the
            // learner may just be asking ("boleh gak bilang …?").
            onCheck: (c) => {
              // Asked from an Ulang mistake card: that card is already in Buku
              // kesalahanku, and a check of it would add it again (as
              // "coba cek ini" → the right sentence, Nov 2026).
              if (store.word?.mistake) return;
              laporAktivitas("kalimat_dicek", {
                data: { benar: c.isCorrect, sumber: "tanya_ai" },
              });
              if (!from || c.isCorrect || !c.corrected) return;
              addMistake({
                source: from.source,
                wrong: from.wrong || c.original || question,
                correct: c.corrected,
                explanation_id: c.explanationId,
                category: c.category,
                rule: c.rule,
                level,
              });
            },
          },
          controller.signal,
        );
        if (!answer) {
          store.update(replyId, {
            text: accessErrorText("ai_failed"),
            error: true,
            retry: true,
          });
          if (from) failedFrom.set(replyId, from);
        }
      } catch (err) {
        // Stopped by the learner: keep what arrived (or a dash if nothing did).
        if (controller.signal.aborted)
          store.update(replyId, { text: answer || "—" });
        else {
          const retry = retryable(err);
          store.update(replyId, { text: errorText(err), error: true, retry });
          if (retry && from) failedFrom.set(replyId, from);
        }
      } finally {
        if (streaming === controller) streaming = null;
        store.setBusy(false);
        void queryClient.invalidateQueries({ queryKey: aiKeys.usage });
        void queryClient.invalidateQueries({
          queryKey: aiKeys.conversations,
        });
      }
    },
    [context, queryClient, level],
  );

  // "Coba lagi" on a failed reply: the question and the failure leave the
  // chat, then the question goes again (so the model doesn't get it twice).
  const retry = useCallback(
    (replyId: string) => {
      const store = useAiChatStore.getState();
      const i = store.messages.findIndex((m) => m.id === replyId);
      const question = store.messages[i - 1];
      if (store.busy || i < 1 || question.role !== "user") return;
      const from = failedFrom.get(replyId);
      failedFrom.delete(replyId);
      store.remove([question.id, replyId]);
      void ask(question.text, from);
    },
    [ask],
  );

  return { ask, retry };
};

/** The saved threads of this token, newest first (the "Riwayat" list). */
export const useAiConversations = (enabled: boolean) =>
  useQuery({
    queryKey: aiKeys.conversations,
    queryFn: listAiConversations,
    select: (r) => r.data,
    enabled,
  });

const fromServer = (messages: AiConversation["messages"]): AiMessage[] =>
  messages.map(({ id, role, text, word, card }) => ({
    id,
    role,
    text,
    word,
    card,
  }));

// Opening and deleting saved threads. Both throw the backend's error code
// (e.g. "ai_conversation_not_found") for the caller to show.
export const useAiConversationActions = () => {
  const queryClient = useQueryClient();

  const open = useCallback(
    async (id: string, restore = false) => {
      try {
        const { data } = await getAiConversation(id);
        const s = useAiChatStore.getState();
        // Restoring on start must not wipe a chat begun while it loaded.
        if (restore && s.messages.length) return;
        s.load(data.id, fromServer(data.messages), data.hasMore, restore);
      } catch (err) {
        // Deleted on another device: forget it here too.
        if ((err as AxiosError).response?.status === 404) {
          if (useAiChatStore.getState().conversationId === id)
            useAiChatStore.getState().reset();
          void queryClient.invalidateQueries({
            queryKey: aiKeys.conversations,
          });
        }
        throw new Error(errorCode(err));
      }
    },
    [queryClient],
  );

  const remove = useCallback(
    async (id: string) => {
      try {
        await deleteAiConversation(id);
      } catch (err) {
        if ((err as AxiosError).response?.status !== 404)
          throw new Error(errorCode(err));
      } finally {
        void queryClient.invalidateQueries({ queryKey: aiKeys.conversations });
      }
      if (useAiChatStore.getState().conversationId === id)
        useAiChatStore.getState().reset();
    },
    [queryClient],
  );

  /** Loads the page before the oldest message on screen. */
  const older = useCallback(async () => {
    const { conversationId, messages } = useAiChatStore.getState();
    if (!conversationId || !messages[0]) return;
    try {
      const { data } = await getAiConversation(conversationId, messages[0].id);
      // Another thread was opened meanwhile: this page isn't its.
      if (useAiChatStore.getState().conversationId !== data.id) return;
      useAiChatStore
        .getState()
        .prepend(fromServer(data.messages), data.hasMore);
    } catch (err) {
      throw new Error(errorCode(err));
    }
  }, []);

  return { open, remove, older };
};
