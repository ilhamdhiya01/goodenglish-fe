import { create } from "zustand";

import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import type { Pengaturan } from "@/lib/ngobrol/ngobrol.types";

// Pengaturan Ngobrol Live, diingat per perangkat: cocoknya tergantung tempat
// dan alat yang dipakai.

const BAWAAN: Pengaturan = { tunggu: 2, teks: "inggris" };

const baca = (): Pengaturan => {
  try {
    const v = JSON.parse(localStorage.getItem(STORAGE_KEYS.ngobrol) || "{}");
    return {
      tunggu: [1, 2, 3].includes(v.tunggu) ? v.tunggu : BAWAAN.tunggu,
      teks: ["inggris", "arti", "sembunyi"].includes(v.teks)
        ? v.teks
        : BAWAAN.teks,
    };
  } catch {
    return BAWAAN;
  }
};

interface NgobrolState {
  pengaturan: Pengaturan;
  ubah: (p: Pengaturan) => void;
  /** Sedang ngobrol, tidak dijeda: dihitung sebagai waktu belajar walaupun
   * layarnya tidak disentuh. */
  berjalan: boolean;
}

export const useNgobrolStore = create<NgobrolState>((set) => ({
  pengaturan: typeof window === "undefined" ? BAWAAN : baca(),
  berjalan: false,
  ubah: (pengaturan) => {
    set({ pengaturan });
    try {
      localStorage.setItem(STORAGE_KEYS.ngobrol, JSON.stringify(pengaturan));
    } catch {
      /* private mode */
    }
  },
}));
