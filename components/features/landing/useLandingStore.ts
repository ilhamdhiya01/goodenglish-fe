import { create } from "zustand";

import type { Kesalahan, Nilai } from "./periksa";

interface LandingState {
  /** Kalimat yang dibetulkan di kedai; yang pertama dibawa ke "besok pagi". */
  salah: Kesalahan[];
  /** Jawaban pertama di kartu "besok pagi". */
  hasil: Nilai | null;
}

/** Jawaban pengunjung yang dipakai lebih dari satu bagian. Tidak disimpan. */
export const useLandingStore = create<LandingState>(() => ({
  salah: [],
  hasil: null,
}));
