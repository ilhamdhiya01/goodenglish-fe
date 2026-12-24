import { create } from "zustand";

// Jejak halaman di bar atas desktop untuk menu yang punya layar di dalamnya:
// "Simulasi tes / TOEFL ITP / Hasil". Diisi halamannya sendiri dan dikosongkan
// lagi; kosong = nama menunya saja.
export interface Jejak {
  label: string;
  /** Kembali ke layar itu. Kosong = layar yang sedang terbuka. */
  onClick?: () => void;
}

interface JejakState {
  jejak: Jejak[];
  setJejak: (jejak: Jejak[]) => void;
}

export const useJejakStore = create<JejakState>((set) => ({
  jejak: [],
  setJejak: (jejak) => set({ jejak }),
}));
