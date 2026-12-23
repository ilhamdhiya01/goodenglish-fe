import { create } from "zustand";

import { load, remove, save, STORAGE_KEYS } from "@/lib/helpers/storage.helper";
import type { JadwalListening } from "@/lib/simulasi/jadwal-itp";
import type { BagianItp, SetItp } from "@/lib/simulasi/simulasi.types";
import {
  bacaUjian,
  buatUjian,
  detak,
  jawab,
  type Mode,
  mulaiBagian,
  type Pilihan,
  selesaikanBagian,
  tutupYangHabis,
  type Ujian,
} from "@/lib/simulasi/ujian";

// Ujian simulasi yang sedang berjalan. Disimpan di perangkat ini saja, satu
// per token, setiap kali berubah: jawaban terakhir tidak hilang saat reload.

interface SimulasiState {
  owner: string;
  ujian: Ujian | null;
  /** Baca ujian milik token ini; bagian yang waktunya lewat langsung ditutup. */
  hydrate: (owner: string) => void;
  /** Ujian baru, menggantikan yang lama. Waktunya belum berjalan. */
  buat: (set: string, mode: Mode) => void;
  mulai: (set: SetItp) => void;
  jawab: (
    bagian: BagianItp,
    no: number,
    pilihan: Pilihan,
    jadwal?: JadwalListening,
  ) => void;
  selesaikan: (bagian: BagianItp) => void;
  detak: () => void;
  hapus: () => void;
}

export const useSimulasiStore = create<SimulasiState>((set, get) => {
  const kunci = () => STORAGE_KEYS.simulasiUjian(get().owner);
  const baca = () => bacaUjian(load<unknown>(kunci(), null));
  // Dibaca ulang dari perangkat dulu, supaya tab kedua yang ketinggalan tidak
  // menimpa jawaban dari tab ini.
  const ubah = (f: (u: Ujian, now: number) => Ujian) => {
    const lama = baca() ?? get().ujian;
    if (!lama) return;
    const ujian = f(lama, Date.now());
    if (ujian !== lama) save(kunci(), ujian);
    set({ ujian });
  };

  return {
    owner: "",
    ujian: null,
    hydrate: (owner) => {
      set({ owner, ujian: null });
      ubah(tutupYangHabis);
    },
    buat: (id, mode) => {
      const ujian = buatUjian(id, mode);
      save(kunci(), ujian);
      set({ ujian });
    },
    mulai: (isi) => ubah((u, now) => mulaiBagian(u, isi, now)),
    jawab: (bagian, no, pilihan, jadwal) =>
      ubah((u, now) => jawab(u, bagian, no, pilihan, now, jadwal)),
    selesaikan: (bagian) => ubah((u, now) => selesaikanBagian(u, bagian, now)),
    detak: () => ubah(detak),
    hapus: () => {
      remove(kunci());
      set({ ujian: null });
    },
  };
});
