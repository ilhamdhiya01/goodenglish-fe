import axiosInstance from "@/lib/axios";
import type {
  BantuanNgobrol,
  BarisNgobrol,
  CatatanNgobrol,
  IzinNgobrol,
  JatahNgobrol,
  KoreksiNgobrol,
  RiwayatNgobrol,
  TopikId,
  Tunggu,
  WaktuNgobrol,
} from "@/lib/ngobrol/ngobrol.types";
import type { ApiResponse } from "@/lib/types/api.types";
import type { LevelId } from "@/lib/types/session.types";
import {
  API_NGOBROL_END,
  API_NGOBROL_HELP,
  API_NGOBROL_MISTAKES,
  API_NGOBROL_NOTES,
  API_NGOBROL_PAUSE,
  API_NGOBROL_REMOVED,
  API_NGOBROL_RESUME,
  API_NGOBROL_SESSION,
  API_NGOBROL_SESSIONS,
  API_NGOBROL_TRANSCRIBE,
  API_NGOBROL_USAGE,
} from "@/routes";

// "Ngobrol Live" (goodenglish-be src/modules/ngobrol). Suaranya langsung dari
// browser ke Google; server hanya memberi izin dan menghitung waktu serta
// jatahnya, lalu menyimpan teks obrolannya untuk catatan dan riwayat.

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
): Promise<ApiResponse<{ text: string; final: boolean; sure: boolean }>> => {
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

/** Arti ucapan AI dan cara memulai jawabannya. */
export const bantuNgobrol = async (
  id: string,
  text: string,
): Promise<ApiResponse<BantuanNgobrol>> =>
  (
    await axiosInstance.post(
      API_NGOBROL_HELP(id),
      { text },
      { timeout: 12_000 },
    )
  ).data;

// keepalive: tetap terkirim walaupun halamannya sedang ditutup.
const berhenti = async <T = WaktuNgobrol>(
  url: string,
  transcript: BarisNgobrol[],
): Promise<ApiResponse<T>> =>
  (
    await axiosInstance.post(
      url,
      { transcript },
      {
        adapter: "fetch",
        fetchOptions: { keepalive: true },
        timeout: 5_000,
      },
    )
  ).data;
/** `resumesLeft`: berapa kali lagi obrolannya bisa dilanjutkan. */
export const jedaNgobrol = (id: string, isi: BarisNgobrol[]) =>
  berhenti<WaktuNgobrol & { resumesLeft: number }>(API_NGOBROL_PAUSE(id), isi);
/** Server menyusun catatannya sendiri setelah ini. */
export const akhiriNgobrol = (id: string, isi: BarisNgobrol[]) =>
  berhenti(API_NGOBROL_END(id), isi);

/** Obrolan yang sudah selesai, terbaru dulu. */
export const getRiwayatNgobrol = async (): Promise<
  ApiResponse<RiwayatNgobrol[]>
> => (await axiosInstance.get(API_NGOBROL_SESSIONS)).data;

/** Teks dan catatannya dihapus. Jatahnya tidak kembali. */
export const hapusNgobrol = async (id: string) =>
  void (await axiosInstance.delete(API_NGOBROL_SESSION(id)));

/** Menunggu catatannya jadi, atau menyusunnya lagi kalau tadi gagal. */
export const catatanNgobrol = async (
  id: string,
): Promise<ApiResponse<CatatanNgobrol>> =>
  (
    await axiosInstance.post(API_NGOBROL_NOTES(id), undefined, {
      timeout: 50_000,
    })
  ).data;

export const hapusKoreksiNgobrol = async (id: string, removed: number[]) =>
  void (await axiosInstance.put(API_NGOBROL_REMOVED(id), { removed }));

/** Koreksi untuk Buku kesalahanku. Hanya diberikan satu kali, supaya tidak
 * tersimpan dobel dari dua perangkat. */
export const ambilKoreksiNgobrol = async (
  id: string,
): Promise<ApiResponse<KoreksiNgobrol[]>> =>
  (await axiosInstance.post(API_NGOBROL_MISTAKES(id))).data;

/** `lostSec`: detik sejak sambungannya putus; server mengembalikannya, paling
 * banyak satu menit per obrolan. */
export const lanjutNgobrol = async (
  id: string,
  body: { wait: Tunggu; lostSec: number },
): Promise<ApiResponse<IzinNgobrol>> =>
  (await axiosInstance.post(API_NGOBROL_RESUME(id), body, { timeout: 15_000 }))
    .data;
