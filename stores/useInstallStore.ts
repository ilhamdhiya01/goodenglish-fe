import { create } from "zustand";

// "Cara memasang" (iPhone / iPad): one sheet for the whole app, opened from
// Rencana's card, Pengaturan or the first-visit guide.
interface InstallState {
  iosOpen: boolean;
  setIosOpen: (open: boolean) => void;
}

export const useInstallStore = create<InstallState>((set) => ({
  iosOpen: false,
  setIosOpen: (iosOpen) => set({ iosOpen }),
}));
