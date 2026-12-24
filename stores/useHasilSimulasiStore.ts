import { create } from "zustand";

import { load, save, STORAGE_KEYS } from "@/lib/helpers/storage.helper";
import {
  bacaData,
  bacaDokumen,
  type DataSimulasi,
  type DokumenSimulasi,
  gabungSimulasi,
  type HasilSimulasi,
  type NilaiTugas,
  type SemuaTugasAi,
  type Tes,
  type Versi,
} from "@/lib/simulasi/data";

// Hasil dan tujuan simulasi (progress doc `simulasi`, ikut Ekspor/Impor).

interface HasilSimulasiState extends DataSimulasi {
  /** Tempat simpan yang sedang dibaca; kosong = belum dibaca. */
  kunci: string;
  /** Tanpa kunci: progres token ini di server. */
  hydrate: (kunci?: string) => void;
  /** Menambah hasil. Id yang sudah ada diabaikan, jadi satu ujian hanya
   * tercatat sekali. */
  catat: (hasil: HasilSimulasi) => void;
  /** Nilai AI satu tugas. Yang sudah ada tidak pernah ditimpa. */
  catatNilai: <T extends SemuaTugasAi>(
    id: string,
    tugas: T,
    nilai: NilaiTugas[T],
  ) => void;
  /** `isi` = target yang diisi sendiri. `versi` hanya di IELTS. */
  pilihTujuan: (
    tes: Tes,
    id: string,
    isi: number | null,
    versi?: Versi,
  ) => void;
  /** Isi file ekspor. */
  gabung: (lain: unknown) => void;
}

export const useHasilSimulasiStore = create<HasilSimulasiState>((set, get) => {
  const baca = () => load<unknown>(get().kunci, null);
  // Yang disimpan selalu dokumen utuhnya: isi dari versi aplikasi yang lebih
  // baru tidak ditampilkan di sini, tetapi tidak boleh hilang.
  const ubah = (f: (d: DokumenSimulasi) => DokumenSimulasi) => {
    const lama = bacaDokumen(baca());
    const baru = f(lama);
    if (baru === lama) return;
    save(get().kunci, baru);
    set(bacaData(baru));
  };

  return {
    kunci: "",
    hasil: [],
    tujuan: {},
    nilaiAi: {},
    hydrate: (kunci = STORAGE_KEYS.simulasi) => {
      set({ kunci });
      set(bacaData(baca()));
    },
    catat: (hasil) =>
      ubah((d) =>
        d.hasil.some((h) => h.id === hasil.id)
          ? d
          : { ...d, hasil: [...d.hasil, { ...hasil }] },
      ),
    catatNilai: (id, tugas, nilai) =>
      ubah((d) =>
        d.nilaiAi?.[id]?.[tugas]
          ? d
          : {
              ...d,
              nilaiAi: {
                ...d.nilaiAi,
                [id]: { ...d.nilaiAi?.[id], [tugas]: nilai },
              },
            },
      ),
    pilihTujuan: (tes, id, isi, versi) =>
      ubah((d) => ({
        ...d,
        tujuan: {
          ...d.tujuan,
          [tes]: { id, isi, ...(versi && { versi }), diubah: Date.now() },
        },
      })),
    gabung: (lain) => ubah((d) => gabungSimulasi(lain, d)),
  };
});
