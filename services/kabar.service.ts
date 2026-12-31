import axiosInstance from "@/lib/axios";
import type { ApiResponse } from "@/lib/types/api.types";
import type { Kabar, KabarAdmin, KabarKirim } from "@/lib/types/kabar.types";
import {
  API_ADMIN_KABAR,
  API_ADMIN_KABAR_ONE,
  API_KABAR,
  API_KABAR_ONE,
} from "@/routes";

// "Kirim pesan" (goodenglish-be kabar).

export const getKabar = async (): Promise<ApiResponse<Kabar | null>> => {
  const res = await axiosInstance.get(API_KABAR);
  return res.data;
};

/** The bubble was seen, or closed for good. */
export const putKabar = async (id: string, closed: boolean): Promise<void> => {
  await axiosInstance.put(API_KABAR_ONE(id), { closed });
};

export const getKabarAdmin = async (): Promise<ApiResponse<KabarAdmin>> => {
  const res = await axiosInstance.get(API_ADMIN_KABAR);
  return res.data;
};

export const postKabar = async (body: KabarKirim): Promise<void> => {
  await axiosInstance.post(API_ADMIN_KABAR, body);
};

export const deleteKabar = async (id: string): Promise<void> => {
  await axiosInstance.delete(API_ADMIN_KABAR_ONE(id));
};
