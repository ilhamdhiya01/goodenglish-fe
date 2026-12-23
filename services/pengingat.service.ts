import axiosInstance from "@/lib/axios";
import { API_PENGINGAT } from "@/routes";

// "Pengingat belajar" of this device (goodenglish-be pengingat).

export interface PengingatPayload {
  endpoint: string;
  keys: { p256dh: string; auth: string };
  /** 0–23, in the token's time zone. */
  hour: number;
}

export const putPengingat = async (body: PengingatPayload): Promise<void> => {
  await axiosInstance.put(API_PENGINGAT, body);
};

export const deletePengingat = async (): Promise<void> => {
  await axiosInstance.delete(API_PENGINGAT);
};
