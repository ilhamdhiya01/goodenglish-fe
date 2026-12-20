import { create } from "zustand";

import { loadStr, saveStr, STORAGE_KEYS } from "@/lib/helpers/storage.helper";
import type { FormState } from "@/lib/types/vocab.types";

// State UI halaman Kosakata: filter jenis, mode tes, arah kartu
// (Inggris→Indo atau sebaliknya), kartu yang dibuka, sorotan hasil "lompat ke kata",
// dan form Kataku. `flip` dipersist — juga dipakai halaman Ulangan.

interface VocabUiState {
  type: string;
  hideKnown: boolean;
  quiz: boolean;
  flip: boolean;
  revealed: Record<string, 1>;
  focusKey: string;
  form: FormState | null;
  formErr: string;

  setType: (t: string) => void;
  setHideKnown: (b: boolean) => void;
  setQuiz: (b: boolean) => void;
  setFlip: (b: boolean) => void;
  reveal: (k: string) => void;
  clearRevealed: () => void;
  /** Sorot satu kartu ~2 detik (dipakai "lompat ke kata" dari pencarian global). */
  flashFocus: (k: string) => void;
  /** Dipanggil kartunya sendiri ~2 detik setelah tampil tersorot. */
  endFocus: (k: string) => void;
  openForm: (f: FormState) => void;
  closeForm: () => void;
  setForm: (f: FormState | null) => void;
  setFormErr: (s: string) => void;
  /** Bersihkan filter — dipakai saat lompat ke kata lain / ganti level. */
  resetBrowse: () => void;
  /** Re-read the persisted card direction from the progress snapshot. */
  hydrate: () => void;
}

/** Filter "Kataku (pribadi)": personal cards saved from Bacaan. */
export const MINE_TYPE = "mine";
/** Filter "<tujuan>": this week's cards from the learner's goal pack. */
export const GOAL_TYPE = "goal";
/** Filter "Dari bacaan": words admins added from Bacaan for this level. */
export const SHARED_TYPE = "shared";

let focusTimer: ReturnType<typeof setTimeout> | undefined;

export const useVocabUiStore = create<VocabUiState>((set, get) => ({
  type: "all",
  hideKnown: false,
  quiz: false,
  flip: loadStr(STORAGE_KEYS.flip) === "1",
  hydrate: () => set({ flip: loadStr(STORAGE_KEYS.flip) === "1" }),
  revealed: {},
  focusKey: "",
  form: null,
  formErr: "",

  setType: (type) => set({ type }),
  setHideKnown: (hideKnown) => set({ hideKnown }),
  // Kartu yang sudah dibuka direset tiap mode tes dinyalakan/dimatikan, supaya semua tertutup lagi.
  setQuiz: (quiz) => set({ quiz, revealed: {} }),
  setFlip: (flip) => {
    saveStr(STORAGE_KEYS.flip, flip ? "1" : "0");
    set({ flip, revealed: {} });
  },
  reveal: (k) => set((s) => ({ revealed: { ...s.revealed, [k]: 1 } })),
  clearRevealed: () => set({ revealed: {} }),

  flashFocus: (k) => {
    if (focusTimer) clearTimeout(focusTimer);
    set({ focusKey: "" });
    setTimeout(() => set({ focusKey: k }), 0);
    // The card ends the highlight 2s after it shows (a slow page can take
    // longer than that to render it); this only cleans up if it never shows.
    focusTimer = setTimeout(() => set({ focusKey: "" }), 15000);
  },
  endFocus: (k) => {
    if (get().focusKey !== k) return;
    if (focusTimer) clearTimeout(focusTimer);
    set({ focusKey: "" });
  },

  openForm: (form) => set({ form, formErr: "" }),
  closeForm: () => set({ form: null, formErr: "" }),
  setForm: (form) => set({ form }),
  setFormErr: (formErr) => set({ formErr }),

  resetBrowse: () =>
    set({ type: "all", hideKnown: false, revealed: {}, focusKey: "" }),
}));
