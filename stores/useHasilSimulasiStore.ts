import { create } from "zustand";

import { load, save, STORAGE_KEYS } from "@/lib/helpers/storage.helper";
import {
  bacaData,
  bacaDokumen,
  type DataSimulasi,
  type DokumenSimulasi,
  gabungSimulasi,
  type HasilSimulasi,
  type Tes,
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
  /** `isi` = target yang diisi sendiri. */
  pilihTujuan: (tes: Tes, id: string, isi: number | null) => void;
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
    pilihTujuan: (tes, id, isi) =>
      ubah((d) => ({
        ...d,
        tujuan: { ...d.tujuan, [tes]: { id, isi, diubah: Date.now() } },
      })),
    gabung: (lain) => ubah((d) => gabungSimulasi(lain, d)),
  };
});
