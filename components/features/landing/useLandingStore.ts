import { create } from "zustand";

import { type Menit, TUJUAN } from "./data";
import type { Kesalahan, Nilai } from "./periksa";

interface LandingState {
  /** Nomor tujuan yang dipilih di Situasi, urut seperti TUJUAN. */
  tujuan: number;
  /** Lama belajar yang dipilih di Sehari. */
  menit: Menit;
  /** Kalimat yang dibetulkan di kedai; yang pertama dibawa ke "besok pagi". */
  salah: Kesalahan[];
  /** Jawaban pertama di kartu "besok pagi". */
  hasil: Nilai | null;
  /** Dialog pesan yang disalin sendiri. */
  waTerbuka: boolean;
}

/** Pilihan pengunjung yang dipakai lebih dari satu bagian. Tidak disimpan. */
export const useLandingStore = create<LandingState>(() => ({
  tujuan: 0,
  menit: 25,
  salah: [],
  hasil: null,
  waTerbuka: false,
}));

/** Pesan untuk admin, mengikuti pilihan pengunjung di halaman ini. */
export const usePesan = () =>
  useLandingStore(
    (s) =>
      `Halo Admin GoodEnglish, aku mau minta akses.\n` +
      `Tujuan belajarku: ${TUJUAN[s.tujuan].nama.toLowerCase()}.\n` +
      `Waktu belajar: ${s.menit} menit sehari.`,
  );
