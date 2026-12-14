import type { Tujuan } from "@/const/tujuan.constant";
import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/lib/types/api.types";
import type {
  GenerateReadingBody,
  LookupResult,
  ReadingText,
  SavedWordMeaning,
  UpdateReadingBody,
  WordMeaning,
} from "@/lib/types/reading.types";
import type { LevelId } from "@/lib/types/session.types";
import {
  API_ADMIN_READING,
  API_ADMIN_READING_GENERATE,
  API_ADMIN_READING_PUBLISH,
  API_ADMIN_READING_TEXT,
  API_ADMIN_READING_UNPUBLISH,
  API_ADMIN_WORD_MEANING,
  API_ADMIN_WORD_MEANINGS,
  API_READING_LOOKUP,
  API_READING_TEXTS,
} from "@/routes";

// "Bacaan" texts (goodenglish-be reading).

/** Learners: published texts of one level, for their goal. */
export const getReadingTexts = async (
  level: LevelId,
  goal: Tujuan,
): Promise<ApiResponse<ReadingText[]>> =>
  (await axiosInstance.get(API_READING_TEXTS, { params: { level, goal } }))
    .data;

/** Meaning of a word in neither Kosakata nor the glossary (cached server-side). */
export const lookupWord = async (body: {
  word: string;
  level: LevelId;
  sentence?: string;
}): Promise<ApiResponse<LookupResult>> =>
  (await axiosInstance.post(API_READING_LOOKUP, body, { timeout: 40_000 }))
    .data;

/** Admin: everything, drafts included. */
export const getAdminReading = async (params: {
  level?: LevelId;
  week?: number;
}): Promise<ApiResponse<ReadingText[]>> =>
  (await axiosInstance.get(API_ADMIN_READING, { params })).data;

export const generateReading = async (
  body: GenerateReadingBody,
): Promise<ApiResponse<ReadingText>> =>
  // Gemini writes a whole text with translation and questions: give it time.
  (
    await axiosInstance.post(API_ADMIN_READING_GENERATE, body, {
      timeout: 120_000,
    })
  ).data;

export const updateReading = async (
  id: string,
  body: UpdateReadingBody,
): Promise<ApiResponse<ReadingText>> =>
  (await axiosInstance.patch(API_ADMIN_READING_TEXT(id), body)).data;

/** force: publish although the text misses a content rule (warnings). */
export const setReadingPublished = async (
  id: string,
  published: boolean,
  force = false,
): Promise<ApiResponse<ReadingText>> =>
  (
    await axiosInstance.post(
      published
        ? API_ADMIN_READING_PUBLISH(id)
        : API_ADMIN_READING_UNPUBLISH(id),
      published && force ? { force: true } : undefined,
    )
  ).data;

export const deleteReading = async (id: string): Promise<ApiResponse<null>> =>
  (await axiosInstance.delete(API_ADMIN_READING_TEXT(id))).data;

export const getWordMeanings = async (q: {
  level?: LevelId;
  q?: string;
}): Promise<ApiResponse<SavedWordMeaning[]>> =>
  (
    await axiosInstance.get(API_ADMIN_WORD_MEANINGS, {
      params: {
        ...(q.level ? { level: q.level } : {}),
        ...(q.q?.trim() ? { q: q.q.trim() } : {}),
      },
    })
  ).data;

export const updateWordMeaning = async (
  id: string,
  body: Partial<WordMeaning>,
): Promise<ApiResponse<SavedWordMeaning>> =>
  (await axiosInstance.patch(API_ADMIN_WORD_MEANING(id), body)).data;

export const deleteWordMeaning = async (
  id: string,
): Promise<ApiResponse<null>> =>
  (await axiosInstance.delete(API_ADMIN_WORD_MEANING(id))).data;
