import axiosInstance from "@/lib/axios";
import type { JatahNgobrol } from "@/lib/ngobrol/ngobrol.types";
import type { ApiResponse } from "@/lib/types/api.types";
import { API_NGOBROL_USAGE } from "@/routes";

// "Ngobrol Live" (goodenglish-be src/modules/ngobrol). Suaranya langsung dari
// browser ke Google; server hanya memberi izin dan menghitung waktu serta
// jatahnya.

export const getJatahNgobrol = async (): Promise<ApiResponse<JatahNgobrol>> =>
  (await axiosInstance.get(API_NGOBROL_USAGE)).data;
