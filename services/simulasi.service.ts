import axiosInstance from "@/lib/axios";
import { extensionOf } from "@/lib/hooks/useVoiceRecorder";
import type { HasilPenilai } from "@/lib/simulasi/data";
import type { MintaSpeaking, MintaWriting } from "@/lib/simulasi/penilaian";
import type { ApiResponse } from "@/lib/types/api.types";
import { API_SIMULASI_SPEAKING, API_SIMULASI_WRITING } from "@/routes";

// Penilaian IELTS oleh AI. Tiap panggilan memakai satu jatah Tanya AI.

/** Server sendiri berhenti setelah 50 detik. */
export const nilaiWriting = async (
  isi: MintaWriting,
): Promise<ApiResponse<HasilPenilai>> =>
  (await axiosInstance.post(API_SIMULASI_WRITING, isi, { timeout: 60_000 }))
    .data;

/** Server sendiri berhenti setelah 85 detik, ditambah waktu mengunggah. */
export const nilaiSpeaking = async ({
  soal,
  rekaman,
}: MintaSpeaking): Promise<ApiResponse<HasilPenilai>> => {
  const form = new FormData();
  form.append("soal", JSON.stringify(soal));
  rekaman.forEach(({ no, isi }) =>
    form.append(`rekaman${no}`, isi, `rekaman${no}.${extensionOf(isi.type)}`),
  );
  return (
    await axiosInstance.post(API_SIMULASI_SPEAKING, form, {
      // Batas multipart-nya diisi browser (bawaannya JSON).
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 180_000,
    })
  ).data;
};
