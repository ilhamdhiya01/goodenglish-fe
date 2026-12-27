import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { accessErrorText } from "@/const/access.constant";
import { toast } from "@/lib/toast";
import type { ErrorResponse } from "@/lib/types/api.types";
import type { UpdateReadingBody, WordMeaning } from "@/lib/types/reading.types";
import type { LevelId } from "@/lib/types/session.types";
import type { SharedWord, WordNote } from "@/lib/types/vocab.types";
import {
  deleteReading,
  deleteWordMeaning,
  deleteWordNote,
  getAdminReading,
  getReadingTexts,
  getWordMeanings,
  getWordNotes,
  lookupWord,
  setReadingPublished,
  updateReading,
  updateWordMeaning,
  updateWordNote,
} from "@/services/reading.service";
import {
  deleteSharedWord,
  getAdminSharedWords,
  updateSharedWord,
} from "@/services/shared-words.service";
import { useTujuan } from "@/stores/usePlanStore";
import { sentenceHash, useReadingStore } from "@/stores/useReadingStore";

export const readingKeys = {
  all: ["reading"] as const,
  texts: (level: string, goal: string) =>
    [...readingKeys.all, "texts", level, goal] as const,
  lookup: (level: string, word: string, ctx: string) =>
    [...readingKeys.all, "lookup", level, word, ctx] as const,
  admin: (level?: string) =>
    [...readingKeys.all, "admin", level ?? ""] as const,
};

/** Published texts of a level (learners). */
export const useReadingTexts = (level: LevelId, enabled = true) => {
  const goal = useTujuan();
  const { data, isLoading, isLoadingError, refetch } = useQuery({
    queryKey: readingKeys.texts(level, goal),
    queryFn: () => getReadingTexts(level, goal),
    select: (r) => r.data ?? [],
    enabled,
    staleTime: 5 * 60_000,
  });
  // Fetched again and failed: what is already shown stays.
  return { texts: data, isLoading, isError: isLoadingError, refetch };
};

const lookupErrorText = (code: string) =>
  code === "Network Error" ||
  (typeof navigator !== "undefined" && !navigator.onLine)
    ? "Kamu sedang offline. Arti kata ini belum bisa dicari."
    : code === "ai_unavailable" || code === "ai_failed"
      ? "Arti kata ini belum bisa dicari sekarang. Coba lagi sebentar lagi."
      : accessErrorText(code);

/**
 * Meaning of a tapped word from the server (Gemini once, then cached for
 * everyone). Only runs when `enabled`; the answer is also kept locally.
 */
export const useWordLookup = (
  level: LevelId,
  word: string,
  sentence: string,
  enabled: boolean,
) => {
  const cacheLookup = useReadingStore((s) => s.cacheLookup);
  const q = useQuery({
    // One meaning per sentence: the same word elsewhere is looked up again.
    queryKey: readingKeys.lookup(
      level,
      word.toLowerCase(),
      sentenceHash(sentence),
    ),
    queryFn: async () => {
      const r = await lookupWord({ word, level, sentence });
      const { lemma, meaningId, pron, v2 = "", v3 = "" } = r.data;
      cacheLookup(level, word, { lemma, meaningId, pron, v2, v3 }, sentence);
      return r.data;
    },
    enabled: enabled && !!word,
    retry: false,
    staleTime: Infinity,
  });
  const err = q.error as AxiosError<ErrorResponse> | null;
  return {
    result: q.data,
    isLoading: q.isLoading,
    error: err ? lookupErrorText(err.message) : null,
    retry: () => void q.refetch(),
  };
};

/** Admin › Bacaan: list + edit / publish / delete. */
export const useAdminReading = (level?: LevelId) => {
  const qc = useQueryClient();
  const list = useQuery({
    queryKey: readingKeys.admin(level),
    queryFn: () => getAdminReading({ level }),
    select: (r) => r.data ?? [],
  });
  // Learner lists too: publishing changes what they see.
  const refresh = () =>
    void qc.invalidateQueries({ queryKey: readingKeys.all });
  const onError = (e: AxiosError<ErrorResponse>) =>
    toast.error(accessErrorText(e.message));

  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateReadingBody }) =>
      updateReading(id, body),
    onSuccess: () => {
      refresh();
      toast.success("Bacaan disimpan");
    },
    onError,
  });
  const publish = useMutation({
    mutationFn: ({
      id,
      published,
      force,
    }: {
      id: string;
      published: boolean;
      force?: boolean;
    }) => setReadingPublished(id, published, force),
    onSuccess: (_r, v) => {
      refresh();
      toast.success(
        v.published ? "Bacaan diterbitkan" : "Bacaan disembunyikan",
      );
    },
    onError,
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteReading(id),
    onSuccess: () => {
      refresh();
      toast.success("Bacaan dihapus");
    },
    onError,
  });

  return {
    texts: list.data,
    isLoading: list.isLoading,
    isError: list.isError,
    update: update.mutateAsync,
    isSaving: update.isPending,
    setPublished: publish.mutateAsync,
    remove: remove.mutateAsync,
    busyId:
      (publish.isPending && publish.variables?.id) ||
      (remove.isPending && remove.variables) ||
      null,
  };
};

/** Admin › Bacaan › Arti kata: meanings saved from learners' taps. */
export const useAdminWordMeanings = (level: LevelId, q: string) => {
  const qc = useQueryClient();
  const list = useQuery({
    queryKey: [...readingKeys.all, "meanings", level, q.trim()] as const,
    queryFn: () => getWordMeanings({ level, q }),
    select: (r) => r.data ?? [],
  });
  const refresh = () =>
    void qc.invalidateQueries({
      queryKey: [...readingKeys.all, "meanings"],
    });
  const onError = (e: AxiosError<ErrorResponse>) =>
    toast.error(accessErrorText(e.message));
  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Partial<WordMeaning> }) =>
      updateWordMeaning(id, body),
    onSuccess: () => {
      refresh();
      toast.success("Arti kata disimpan");
    },
    onError,
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteWordMeaning(id),
    onSuccess: () => {
      refresh();
      toast.success("Arti kata dihapus");
    },
    onError,
  });
  return {
    meanings: list.data,
    isLoading: list.isLoading,
    isError: list.isError,
    update: update.mutateAsync,
    isSaving: update.isPending,
    remove: remove.mutateAsync,
  };
};

/** Admin › Bacaan › Penjelasan kata. */
export const useAdminWordNotes = (level: LevelId, q: string) => {
  const qc = useQueryClient();
  const list = useQuery({
    queryKey: [...readingKeys.all, "notes", level, q.trim()] as const,
    queryFn: () => getWordNotes({ level, q }),
    select: (r) => r.data ?? [],
  });
  const refresh = () =>
    void qc.invalidateQueries({ queryKey: [...readingKeys.all, "notes"] });
  const onError = (e: AxiosError<ErrorResponse>) =>
    toast.error(accessErrorText(e.message));
  const update = useMutation({
    mutationFn: ({
      id,
      body,
    }: {
      id: string;
      body: { needsNote?: boolean; note?: WordNote };
    }) => updateWordNote(id, body),
    onSuccess: () => {
      refresh();
      toast.success("Penjelasan disimpan");
    },
    onError,
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteWordNote(id),
    onSuccess: () => {
      refresh();
      toast.success("Penjelasan dihapus");
    },
    onError,
  });
  return {
    notes: list.data,
    isLoading: list.isLoading,
    isError: list.isError,
    update: update.mutateAsync,
    isSaving: update.isPending,
    remove: remove.mutateAsync,
  };
};

/** Admin › Bacaan › Kata bersama ("Dari bacaan"). */
export const useAdminSharedWords = (level: LevelId) => {
  const qc = useQueryClient();
  const list = useQuery({
    queryKey: [...readingKeys.all, "shared", level] as const,
    queryFn: () => getAdminSharedWords(level),
    select: (r) => r.data ?? [],
  });
  const refresh = () =>
    void qc.invalidateQueries({ queryKey: [...readingKeys.all, "shared"] });
  const onError = (e: AxiosError<ErrorResponse>) =>
    toast.error(accessErrorText(e.message));
  const update = useMutation({
    mutationFn: ({
      id,
      body,
    }: {
      id: string;
      body: Partial<Pick<SharedWord, "meaningId" | "pron" | "v2" | "v3">>;
    }) => updateSharedWord(id, body),
    onSuccess: () => {
      refresh();
      toast.success("Kata bersama disimpan");
    },
    onError,
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteSharedWord(id),
    onSuccess: () => {
      refresh();
      toast.success("Kata bersama dihapus");
    },
    onError,
  });
  return {
    words: list.data,
    isLoading: list.isLoading,
    isError: list.isError,
    update: update.mutateAsync,
    isSaving: update.isPending,
    remove: remove.mutateAsync,
  };
};
