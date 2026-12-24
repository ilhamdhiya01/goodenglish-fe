import axiosInstance from "@/lib/axios";
import { extensionOf } from "@/lib/hooks/useVoiceRecorder";
import type {
  HasilBicaraIbt,
  HasilPenilai,
  HasilTulisIbt,
} from "@/lib/simulasi/data";
import type {
  MintaSpeaking,
  MintaSpeakingIbt,
  MintaWriting,
  MintaWritingIbt,
} from "@/lib/simulasi/penilaian";
import type { ApiResponse } from "@/lib/types/api.types";
import {
  API_SIMULASI_IBT_SPEAKING,
  API_SIMULASI_IBT_WRITING,
  API_SIMULASI_SPEAKING,
  API_SIMULASI_WRITING,
} from "@/routes";

// Penilaian IELTS dan TOEFL iBT oleh AI. Tiap panggilan memakai satu jatah Tanya AI.

/** Server sendiri berhenti setelah 50 detik. */
const kirimTulisan = async <T>(
  url: string,
  isi: object,
): Promise<ApiResponse<T>> =>
  (await axiosInstance.post(url, isi, { timeout: 60_000 })).data;

/** Server sendiri berhenti setelah 85 detik, ditambah waktu mengunggah. */
const kirimRekaman = async <T>(
  url: string,
  { soal, rekaman }: MintaSpeaking | MintaSpeakingIbt,
): Promise<ApiResponse<T>> => {
  const form = new FormData();
  form.append("soal", JSON.stringify(soal));
  rekaman.forEach(({ no, isi }) =>
    form.append(`rekaman${no}`, isi, `rekaman${no}.${extensionOf(isi.type)}`),
  );
  return (
    await axiosInstance.post(url, form, {
      // Batas multipart-nya diisi browser (bawaannya JSON).
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 180_000,
    })
  ).data;
};

export const nilaiWriting = (isi: MintaWriting) =>
  kirimTulisan<HasilPenilai>(API_SIMULASI_WRITING, isi);
export const nilaiSpeaking = (isi: MintaSpeaking) =>
  kirimRekaman<HasilPenilai>(API_SIMULASI_SPEAKING, isi);
export const nilaiWritingIbt = (isi: MintaWritingIbt) =>
  kirimTulisan<HasilTulisIbt>(API_SIMULASI_IBT_WRITING, isi);
export const nilaiSpeakingIbt = (isi: MintaSpeakingIbt) =>
  kirimRekaman<HasilBicaraIbt>(API_SIMULASI_IBT_SPEAKING, isi);
