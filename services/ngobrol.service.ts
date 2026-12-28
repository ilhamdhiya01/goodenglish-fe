import axiosInstance from "@/lib/axios";
import type {
  IzinNgobrol,
  JatahNgobrol,
  TopikId,
  Tunggu,
  WaktuNgobrol,
} from "@/lib/ngobrol/ngobrol.types";
import type { ApiResponse } from "@/lib/types/api.types";
import type { LevelId } from "@/lib/types/session.types";
import {
  API_NGOBROL_END,
  API_NGOBROL_PAUSE,
  API_NGOBROL_RESUME,
  API_NGOBROL_SESSIONS,
  API_NGOBROL_TRANSCRIBE,
  API_NGOBROL_USAGE,
} from "@/routes";

// "Ngobrol Live" (goodenglish-be src/modules/ngobrol). Suaranya langsung dari
// browser ke Google; server hanya memberi izin dan menghitung waktu serta
// jatahnya.

export const getJatahNgobrol = async (): Promise<ApiResponse<JatahNgobrol>> =>
  (await axiosInstance.get(API_NGOBROL_USAGE)).data;

export const mulaiNgobrol = async (body: {
  topic: TopikId;
  level: LevelId;
  wait: Tunggu;
}): Promise<ApiResponse<IzinNgobrol>> =>
  (await axiosInstance.post(API_NGOBROL_SESSIONS, body)).data;

/** Yang diucapkan pelajar, apa adanya. `draf`: ia mungkin belum selesai. */
export const tulisNgobrol = async (
  id: string,
  audio: Blob,
  draf: boolean,
): Promise<ApiResponse<{ text: string; final: boolean }>> => {
  const form = new FormData();
  if (draf) form.append("draft", "1");
  form.append("audio", audio, "ucapan.wav");
  return (
    await axiosInstance.post(API_NGOBROL_TRANSCRIBE(id), form, {
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 30_000,
    })
  ).data;
};

// keepalive: tetap terkirim walaupun halamannya sedang ditutup.
const berhenti = async (url: string): Promise<ApiResponse<WaktuNgobrol>> =>
  (
    await axiosInstance.post(url, undefined, {
      adapter: "fetch",
      fetchOptions: { keepalive: true },
      timeout: 5_000,
    })
  ).data;
export const jedaNgobrol = (id: string) => berhenti(API_NGOBROL_PAUSE(id));
export const akhiriNgobrol = (id: string) => berhenti(API_NGOBROL_END(id));

/** `lostSec`: detik sejak sambungannya putus; server mengembalikannya, paling
 * banyak satu menit per obrolan. */
export const lanjutNgobrol = async (
  id: string,
  body: { wait: Tunggu; lostSec: number },
): Promise<ApiResponse<IzinNgobrol>> =>
  (await axiosInstance.post(API_NGOBROL_RESUME(id), body, { timeout: 15_000 }))
    .data;
