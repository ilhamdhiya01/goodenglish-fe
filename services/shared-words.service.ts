import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/lib/types/api.types";
import type { SharedWord } from "@/lib/types/vocab.types";
import {
  API_ADMIN_SHARED_WORD,
  API_ADMIN_SHARED_WORDS,
  API_VOCAB_SHARED_WORDS,
} from "@/routes";

/** One level's words an admin added from Bacaan ("Dari bacaan"). */
export const getSharedWords = async (
  level: string,
): Promise<ApiResponse<SharedWord[]>> =>
  (await axiosInstance.get(API_VOCAB_SHARED_WORDS, { params: { level } })).data;

export type NewSharedWord = Omit<SharedWord, "id" | "note">;

/** Admin, from Bacaan: "Tambahkan untuk semua pelajar". */
export const addSharedWord = async (
  body: NewSharedWord,
): Promise<ApiResponse<SharedWord>> =>
  (await axiosInstance.post(API_ADMIN_SHARED_WORDS, body, { timeout: 40_000 }))
    .data;

export const getAdminSharedWords = async (
  level?: string,
): Promise<ApiResponse<SharedWord[]>> =>
  (
    await axiosInstance.get(API_ADMIN_SHARED_WORDS, {
      params: level ? { level } : {},
    })
  ).data;

export const updateSharedWord = async (
  id: string,
  body: Partial<Pick<SharedWord, "meaningId" | "pron" | "v2" | "v3">>,
): Promise<ApiResponse<SharedWord>> =>
  (await axiosInstance.patch(API_ADMIN_SHARED_WORD(id), body)).data;

export const deleteSharedWord = async (
  id: string,
): Promise<ApiResponse<null>> =>
  (await axiosInstance.delete(API_ADMIN_SHARED_WORD(id))).data;
