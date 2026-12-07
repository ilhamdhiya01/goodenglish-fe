import { create } from "zustand";

// The desktop/tablet frame (≥700px): is the sidebar open (closed = the icon
// rail), is the right panel open (≥1100px a column; 700–1099px it floats
// over the page as an overlay, closed until asked for), and which of its
// tabs shows. Sidebar and column are remembered per device; phones don't
// use any of it.
export type RightTab = "today" | "ai";

interface ShellState {
  sideOpen: boolean;
  rightOpen: boolean;
  overlayOpen: boolean;
  rightTab: RightTab;
  setSideOpen: (open: boolean) => void;
  setRightOpen: (open: boolean) => void;
  setOverlayOpen: (open: boolean) => void;
  /** Open the right panel on this tab. */
  showTab: (tab: RightTab) => void;
}

const KEY = "ge-shell-v1";

const read = (): Pick<ShellState, "sideOpen" | "rightOpen"> => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "{}");
    return { sideOpen: v.sideOpen !== false, rightOpen: v.rightOpen !== false };
  } catch {
    return { sideOpen: true, rightOpen: true };
  }
};

const save = (s: Pick<ShellState, "sideOpen" | "rightOpen">) => {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({ sideOpen: s.sideOpen, rightOpen: s.rightOpen }),
    );
  } catch {
    /* private mode */
  }
};

export const useShellStore = create<ShellState>((set, get) => ({
  ...(typeof window === "undefined"
    ? { sideOpen: true, rightOpen: true }
    : read()),
  overlayOpen: false,
  rightTab: "today",
  setSideOpen: (sideOpen) => {
    set({ sideOpen });
    save(get());
  },
  setRightOpen: (rightOpen) => {
    set({ rightOpen });
    save(get());
  },
  setOverlayOpen: (overlayOpen) => set({ overlayOpen }),
  showTab: (rightTab) => {
    set({ rightTab, rightOpen: true, overlayOpen: true });
    save(get());
  },
}));
