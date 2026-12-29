import { create } from "zustand";

import { aturPengaturan, pengaturan } from "@/lib/helpers/pengaturan.helper";
import type { Pengaturan } from "@/lib/ngobrol/ngobrol.types";

// Pengaturan Ngobrol Live, ikut token.

const BAWAAN: Pengaturan = { tunggu: 2, teks: "inggris" };

const baca = (): Pengaturan => {
  const { tunggu, teks } = pengaturan().ngobrol ?? {};
  return {
    tunggu: tunggu && [1, 2, 3].includes(tunggu) ? tunggu : BAWAAN.tunggu,
    teks:
      teks && ["inggris", "arti", "sembunyi"].includes(teks)
        ? teks
        : BAWAAN.teks,
  };
};

interface NgobrolState {
  pengaturan: Pengaturan;
  ubah: (p: Pengaturan) => void;
  hydrate: () => void;
  /** Sedang ngobrol, tidak dijeda: dihitung sebagai waktu belajar walaupun
   * layarnya tidak disentuh. */
  berjalan: boolean;
}

export const useNgobrolStore = create<NgobrolState>((set) => ({
  pengaturan: baca(),
  berjalan: false,
  ubah: (pengaturan) => {
    set({ pengaturan });
    aturPengaturan({ ngobrol: pengaturan });
  },
  hydrate: () => set({ pengaturan: baca() }),
}));
