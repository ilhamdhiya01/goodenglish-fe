import { create } from "zustand";

import { setSharedWords } from "@/lib/content";
import type { SharedWord } from "@/lib/types/vocab.types";
import { getSharedWords } from "@/services/shared-words.service";

// Words admins added from Bacaan, per level ("Dari bacaan"). Kept on the
// device so Kosakata and Ulang show them offline; refreshed when the app
// starts. Each change goes to lib/content (setSharedWords) for Ulang,
// formsOf and noteOf.
const KEY = "ge-shared-words-v1";

const loadCache = (): Record<string, SharedWord[]> => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "{}") as unknown;
    return v && typeof v === "object" && !Array.isArray(v)
      ? (v as Record<string, SharedWord[]>)
      : {};
  } catch {
    return {};
  }
};

interface SharedWordsState {
  byLevel: Record<string, SharedWord[]>;
  /** Fetch these levels again (failures keep what is cached). */
  refresh: (levels: string[]) => Promise<void>;
  set: (level: string, words: SharedWord[]) => void;
}

export const useSharedWordsStore = create<SharedWordsState>((set, get) => ({
  byLevel: typeof window === "undefined" ? {} : loadCache(),
  set: (level, words) => {
    const byLevel = { ...get().byLevel, [level]: words };
    try {
      localStorage.setItem(KEY, JSON.stringify(byLevel));
    } catch {
      /* full or private mode: still shown this session */
    }
    setSharedWords(level, words);
    set({ byLevel });
  },
  refresh: async (levels) => {
    await Promise.all(
      levels.map(async (l) => {
        try {
          get().set(l, (await getSharedWords(l)).data ?? []);
        } catch {
          /* offline or not allowed: keep the cache */
        }
      }),
    );
  },
}));

// What the device already had, right away.
Object.entries(useSharedWordsStore.getState().byLevel).forEach(([l, w]) =>
  setSharedWords(l, w),
);
