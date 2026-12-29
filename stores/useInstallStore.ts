import { create } from "zustand";

// "Cara memasang": one sheet for the whole app, opened from
// Rencana's card, Pengaturan or the first-visit guide.
interface InstallState {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export const useInstallStore = create<InstallState>((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));
