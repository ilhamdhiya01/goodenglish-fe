import { create } from "zustand";

import type { MenuId } from "@/lib/types/session.types";

// The page tabs above the content (≥700px): one per menu opened in this
// browser session, in opening order, each remembering the last page seen in
// it (e.g. a reading inside Bacaan). The last tab can't be closed.
export interface PageTab {
  id: MenuId;
  path: string;
}

interface PageTabsState {
  tabs: PageTab[];
  visit: (id: MenuId, path: string) => void;
  /** Closes the tab and returns the path of the tab to show instead (the
   * one after it, else before it); null when it is the only one (kept). */
  close: (id: MenuId) => string | null;
}

const KEY = "ge-tabs-v1";

const read = (): PageTab[] => {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

const save = (tabs: PageTab[]) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(tabs));
  } catch {
    /* private mode */
  }
};

export const usePageTabsStore = create<PageTabsState>((set, get) => ({
  tabs: typeof window === "undefined" ? [] : read(),
  visit: (id, path) => {
    const tabs = get().tabs;
    const at = tabs.findIndex((t) => t.id === id);
    if (at >= 0 && tabs[at].path === path) return;
    const next =
      at >= 0
        ? tabs.map((t, i) => (i === at ? { id, path } : t))
        : [...tabs, { id, path }];
    set({ tabs: next });
    save(next);
  },
  close: (id) => {
    const tabs = get().tabs;
    const at = tabs.findIndex((t) => t.id === id);
    if (at < 0 || tabs.length < 2) return null;
    const instead = tabs[at + 1] ?? tabs[at - 1];
    const next = tabs.filter((t) => t.id !== id);
    set({ tabs: next });
    save(next);
    return instead.path;
  },
}));
