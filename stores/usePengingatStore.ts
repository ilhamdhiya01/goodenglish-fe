import { create } from "zustand";

// "Pengingat belajar" as chosen on this device. Kept here, not only on the
// server: a push subscription belongs to the browser, and every start sends
// it again from this (sinkronPengingat).
export interface PengingatSaved {
  /** Whose reminder it is; another token on this device has none. */
  tokenId?: string;
  /** Hour of the reminder; absent = off. */
  jam?: number;
  /** Day "Nanti saja" was said to Rencana's offer. */
  nanti?: number;
}

const KEY = "ge-pengingat-v1";

const read = (): PengingatSaved => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as PengingatSaved;
  } catch {
    return {};
  }
};

interface PengingatStore {
  saved: PengingatSaved;
  simpan: (s: PengingatSaved) => void;
}

export const usePengingatStore = create<PengingatStore>((set) => ({
  saved: read(),
  simpan: (saved) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(saved));
    } catch {
      /* private mode: keep it for this visit */
    }
    set({ saved });
  },
}));
