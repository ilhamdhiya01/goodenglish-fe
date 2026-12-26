import type { AxiosError } from "axios";
import { create } from "zustand";

import {
  bicaraIbtUtuh,
  type HasilBicaraIbt,
  type HasilPenilai,
  type HasilSimulasi,
  type HasilTulisIbt,
  penilaiUtuh,
  type SemuaTugasAi,
  tulisIbtUtuh,
} from "@/lib/simulasi/data";
import type { SetIbt } from "@/lib/simulasi/ibt.types";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import {
  type MintaSpeaking,
  mintaSpeaking,
  type MintaSpeakingIbt,
  mintaSpeakingIbt,
  type MintaWriting,
  mintaWriting,
  type MintaWritingIbt,
  mintaWritingIbt,
} from "@/lib/simulasi/penilaian";
import { bacaRekaman, hapusRekaman } from "@/lib/simulasi/rekaman";
import type { ApiResponse, ErrorResponse } from "@/lib/types/api.types";
import {
  nilaiSpeaking,
  nilaiSpeakingIbt,
  nilaiWriting,
  nilaiWritingIbt,
} from "@/services/simulasi.service";
import { useHasilSimulasiStore } from "@/stores/useHasilSimulasiStore";

// Penilaian AI yang sedang berjalan atau gagal, per hasil dan per tugas.
// Nilainya sendiri disimpan di useHasilSimulasiStore. Berjalan di luar layar,
// jadi pindah halaman tidak membatalkannya.

export type StatusTugas =
  | { jenis: "jalan" }
  /** `kode` untuk accessErrorText. */
  | { jenis: "gagal"; kode: string }
  /** Speaking: tidak ada satu pun pertanyaan yang dijawab. */
  | { jenis: "kosong" }
  /** Speaking: dijawab, tetapi rekamannya tidak ada di perangkat ini. */
  | { jenis: "tanpa-rekaman" }
  /** Token tanpa menu Tanya AI (paket Basic): tidak dikirim ke penilai. */
  | { jenis: "tanpa-ai" };

export interface Penilai {
  writing: (isi: MintaWriting) => Promise<ApiResponse<HasilPenilai>>;
  speaking: (isi: MintaSpeaking) => Promise<ApiResponse<HasilPenilai>>;
  writingIbt: (isi: MintaWritingIbt) => Promise<ApiResponse<HasilTulisIbt>>;
  speakingIbt: (isi: MintaSpeakingIbt) => Promise<ApiResponse<HasilBicaraIbt>>;
}
const SERVER: Penilai = {
  writing: nilaiWriting,
  speaking: nilaiSpeaking,
  writingIbt: nilaiWritingIbt,
  speakingIbt: nilaiSpeakingIbt,
};

const kodeGalat = (e: unknown): string => {
  const res = (e as AxiosError<ErrorResponse>).response;
  if (res?.status === 401) return "session_invalid";
  return (
    res?.data?.errors?.[0]?.message ??
    // Ditolak proxy sebelum sampai ke aplikasi server.
    (res?.status === 413 ? "simulasi_audio_too_large" : "")
  );
};

export const kunciTugas = (id: string, tugas: SemuaTugasAi) => `${id}|${tugas}`;

interface PenilaianState {
  status: Partial<Record<string, StatusTugas>>;
  /** Menilai satu tugas. Diabaikan kalau sedang berjalan atau sudah dinilai.
   * `penilai` hanya diganti di pintu coba dan test. */
  nilai: (
    owner: string,
    set: SetIelts | SetIbt,
    h: HasilSimulasi,
    tugas: SemuaTugasAi,
    penilai?: Penilai,
  ) => Promise<void>;
}

export const usePenilaianStore = create<PenilaianState>((set, get) => ({
  status: {},
  nilai: async (owner, isi, h, tugas, penilai = SERVER) => {
    const kunci = kunciTugas(h.id, tugas);
    const simpan = useHasilSimulasiStore.getState();
    const catat = (s: StatusTugas | undefined) =>
      set(({ status }) => ({ status: { ...status, [kunci]: s } }));
    if (get().status[kunci]?.jenis === "jalan") return;
    if (simpan.nilaiAi[h.id]?.[tugas]) return;
    catat({ jenis: "jalan" });
    const bicara = tugas === "speaking" || tugas === "speaking-ibt";
    try {
      let hilang: number[] = [];
      /** Null kalau tidak ada rekaman yang bisa dikirim. */
      const kirim = async (): Promise<ApiResponse<unknown> | null> => {
        if (bicara) {
          const rekaman = await bacaRekaman(owner, h.id);
          if ("readingAcademic" in isi) {
            const minta = mintaSpeaking(isi, h, rekaman);
            hilang = minta.hilang;
            return minta.rekaman.length ? penilai.speaking(minta) : null;
          }
          const minta = mintaSpeakingIbt(isi, h, rekaman);
          hilang = minta.hilang;
          return minta.rekaman.length ? penilai.speakingIbt(minta) : null;
        }
        if ("readingAcademic" in isi)
          return penilai.writing(
            mintaWriting(isi, h, tugas === "writing-1" ? 1 : 2),
          );
        return penilai.writingIbt(
          mintaWritingIbt(isi, h, tugas === "email" ? tugas : "discussion"),
        );
      };
      const jawab = await kirim();
      if (!jawab)
        return catat({ jenis: hilang.length ? "tanpa-rekaman" : "kosong" });
      const { data } = jawab;
      const utuh =
        "readingAcademic" in isi
          ? penilaiUtuh
          : bicara
            ? bicaraIbtUtuh
            : tulisIbtUtuh;
      if (!utuh(data)) return catat({ jenis: "gagal", kode: "ai_failed" });
      simpan.catatNilai(h.id, tugas, {
        ...data,
        dinilai: Date.now(),
        ...(hilang.length && { hilang }),
        // Bentuknya sudah diperiksa `utuh` menurut tugasnya.
      } as never);
      catat(undefined);
      if (bicara) void hapusRekaman(owner, h.id);
    } catch (e) {
      catat({ jenis: "gagal", kode: kodeGalat(e) });
    }
  },
}));
