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
  API_NGOBROL_SESSIONS,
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

// keepalive: tetap terkirim walaupun halamannya sedang ditutup.
export const akhiriNgobrol = async (
  id: string,
): Promise<ApiResponse<WaktuNgobrol>> =>
  (
    await axiosInstance.post(API_NGOBROL_END(id), undefined, {
      adapter: "fetch",
      fetchOptions: { keepalive: true },
      timeout: 5_000,
    })
  ).data;
