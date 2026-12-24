import { create } from "zustand";

import { load, remove, save, STORAGE_KEYS } from "@/lib/helpers/storage.helper";
import type { SetTes } from "@/lib/simulasi/daftar-set";
import type { Versi } from "@/lib/simulasi/data";
import type { SumberJadwal } from "@/lib/simulasi/jadwal";
import type { BagianTes } from "@/lib/simulasi/simulasi.types";
import type { Modul } from "@/lib/simulasi/soal-ibt";
import type { KunciTeks, Sorotan } from "@/lib/simulasi/sorotan";
import {
  bacaUjian,
  buatUjian,
  detak,
  type IsiJawaban,
  jawab,
  lanjutSoal,
  type Mode,
  mulaiBagian,
  selesaikanBagian,
  tandai,
  tutupYangHabis,
  ubahCoretan,
  ubahSorotan,
  type Ujian,
} from "@/lib/simulasi/ujian";

// Ujian simulasi yang sedang berjalan. Disimpan di perangkat ini saja, satu
// per token, setiap kali berubah: jawaban terakhir tidak hilang saat reload.

interface SimulasiState {
  owner: string;
  ujian: Ujian | null;
  /** Baca ujian milik token ini; bagian yang waktunya lewat langsung ditutup. */
  hydrate: (owner: string) => void;
  /** Ujian baru, menggantikan yang lama. Waktunya belum berjalan. `versi`
   * wajib di IELTS. */
  buat: (set: string, mode: Mode, versi?: Versi) => void;
  /** Bagian berikutnya, atau modul 2 iBT. `jadwal` wajib di Listening TOEIC,
   * IELTS, dan iBT. */
  mulai: (set: SetTes, jadwal?: SumberJadwal) => void;
  /** `isi` null menghapus jawabannya. */
  jawab: (
    bagian: BagianTes,
    no: number,
    isi: IsiJawaban | null,
    jadwal?: SumberJadwal,
  ) => void;
  /** iBT Listening: Next di soal ini. */
  lanjut: (no: number, jadwal: SumberJadwal) => void;
  tandai: (bagian: BagianTes, no: number, ya: boolean) => void;
  /** IELTS Reading: sorotan di satu teks (lib/simulasi/sorotan.ts). */
  sorot: (teks: KunciTeks, ubah: (daftar: Sorotan[]) => Sorotan[]) => void;
  /** IELTS Speaking: catatan persiapan Part 2. */
  coret: (isi: string) => void;
  /** `jadwal` wajib di Listening IELTS, `modul` di iBT. */
  selesaikan: (bagian: BagianTes, jadwal?: SumberJadwal, modul?: Modul) => void;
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
    buat: (id, mode, versi) => {
      const ujian = buatUjian(id, mode, versi);
      save(kunci(), ujian);
      set({ ujian });
    },
    mulai: (isi, jadwal) => ubah((u, now) => mulaiBagian(u, isi, now, jadwal)),
    jawab: (bagian, no, isi, jadwal) =>
      ubah((u, now) => jawab(u, bagian, no, isi, now, jadwal)),
    lanjut: (no, jadwal) => ubah((u, now) => lanjutSoal(u, no, now, jadwal)),
    tandai: (bagian, no, ya) =>
      ubah((u, now) => tandai(u, bagian, no, ya, now)),
    sorot: (teks, f) => ubah((u, now) => ubahSorotan(u, teks, f, now)),
    coret: (isi) => ubah((u) => ubahCoretan(u, isi)),
    selesaikan: (bagian, jadwal, modul) =>
      ubah((u, now) => selesaikanBagian(u, bagian, now, jadwal, modul)),
    detak: () => ubah(detak),
    hapus: () => {
      remove(kunci());
      set({ ujian: null });
    },
  };
});
