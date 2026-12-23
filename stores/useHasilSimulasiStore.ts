import { create } from "zustand";

import { load, save, STORAGE_KEYS } from "@/lib/helpers/storage.helper";
import {
  bacaData,
  type DataSimulasi,
  type HasilSimulasi,
  type Tes,
} from "@/lib/simulasi/hasil";

// Hasil dan tujuan simulasi. Sementara di perangkat ini saja, satu per token;
// Tahap 1c memindahkannya ke progress key `simulasi`.

interface HasilSimulasiState extends DataSimulasi {
  owner: string;
  hydrate: (owner: string) => void;
  /** Menambah hasil. Id yang sudah ada diabaikan, jadi satu ujian hanya
   * tercatat sekali. */
  catat: (hasil: HasilSimulasi) => void;
  /** `isi` = target yang diisi sendiri. */
  pilihTujuan: (tes: Tes, id: string, isi: number | null) => void;
}

export const useHasilSimulasiStore = create<HasilSimulasiState>((set, get) => {
  const kunci = () => STORAGE_KEYS.simulasiHasil(get().owner);
  const baca = () => bacaData(load<unknown>(kunci(), null));
  // Dibaca ulang dulu, supaya hasil dari tab lain tidak tertimpa.
  const ubah = (f: (d: DataSimulasi) => DataSimulasi) => {
    const data = f(baca());
    save(kunci(), data);
    set(data);
  };

  return {
    owner: "",
    hasil: [],
    tujuan: {},
    hydrate: (owner) => {
      set({ owner });
      set(baca());
    },
    catat: (hasil) =>
      ubah((d) =>
        d.hasil.some((h) => h.id === hasil.id)
          ? d
          : { ...d, hasil: [...d.hasil, hasil] },
      ),
    pilihTujuan: (tes, id, isi) =>
      ubah((d) => ({
        ...d,
        tujuan: { ...d.tujuan, [tes]: { id, isi, diubah: Date.now() } },
      })),
  };
});
