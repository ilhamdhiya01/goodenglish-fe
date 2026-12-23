import type { AxiosError } from "axios";
import { create } from "zustand";

import {
  type HasilPenilai,
  type HasilSimulasi,
  penilaiUtuh,
  type TugasAi,
} from "@/lib/simulasi/data";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import {
  type MintaSpeaking,
  mintaSpeaking,
  type MintaWriting,
  mintaWriting,
} from "@/lib/simulasi/penilaian";
import { bacaRekaman, hapusRekaman } from "@/lib/simulasi/rekaman";
import type { ApiResponse, ErrorResponse } from "@/lib/types/api.types";
import { nilaiSpeaking, nilaiWriting } from "@/services/simulasi.service";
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
  | { jenis: "tanpa-rekaman" };

export interface Penilai {
  writing: (isi: MintaWriting) => Promise<ApiResponse<HasilPenilai>>;
  speaking: (isi: MintaSpeaking) => Promise<ApiResponse<HasilPenilai>>;
}
const SERVER: Penilai = { writing: nilaiWriting, speaking: nilaiSpeaking };

const kodeGalat = (e: unknown): string => {
  const res = (e as AxiosError<ErrorResponse>).response;
  if (res?.status === 401) return "session_invalid";
  return (
    res?.data?.errors?.[0]?.message ??
    // Ditolak proxy sebelum sampai ke aplikasi server.
    (res?.status === 413 ? "simulasi_audio_too_large" : "")
  );
};

export const kunciTugas = (id: string, tugas: TugasAi) => `${id}|${tugas}`;

interface PenilaianState {
  status: Partial<Record<string, StatusTugas>>;
  /** Menilai satu tugas. Diabaikan kalau sedang berjalan atau sudah dinilai.
   * `penilai` hanya diganti di pintu coba dan test. */
  nilai: (
    owner: string,
    set: SetIelts,
    h: HasilSimulasi,
    tugas: TugasAi,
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
    try {
      let hilang: number[] = [];
      let jawab: ApiResponse<HasilPenilai>;
      if (tugas === "speaking") {
        const { hilang: tidakAda, ...minta } = mintaSpeaking(
          isi,
          h,
          await bacaRekaman(owner, h.id),
        );
        hilang = tidakAda;
        if (!minta.rekaman.length)
          return catat({ jenis: hilang.length ? "tanpa-rekaman" : "kosong" });
        jawab = await penilai.speaking(minta);
      } else {
        jawab = await penilai.writing(
          mintaWriting(isi, h, tugas === "writing-1" ? 1 : 2),
        );
      }
      if (!penilaiUtuh(jawab.data))
        return catat({ jenis: "gagal", kode: "ai_failed" });
      simpan.catatNilai(h.id, tugas, {
        ...jawab.data,
        dinilai: Date.now(),
        ...(hilang.length && { hilang }),
      });
      catat(undefined);
      if (tugas === "speaking") void hapusRekaman(owner, h.id);
    } catch (e) {
      catat({ jenis: "gagal", kode: kodeGalat(e) });
    }
  },
}));
