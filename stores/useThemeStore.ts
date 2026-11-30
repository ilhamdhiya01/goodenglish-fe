import { create } from "zustand";

import {
  applyTheme,
  readPref,
  resolve,
  THEME_KEY,
  type ThemePref,
} from "@/lib/theme/theme";

// The theme picked in Menu akun › Tema. Per device, so it lives in
// localStorage only (like the TTS voice). "sistem" follows the device's dark
// mode, also when it changes while the app is open.

const followSystem = () => applyTheme(resolve("sistem"));

const watchSystem = (on: boolean) => {
  const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
  mq?.removeEventListener("change", followSystem);
  if (on) mq?.addEventListener("change", followSystem);
};

interface ThemeState {
  pref: ThemePref;
  setPref: (p: ThemePref) => void;
}

export const useThemeStore = create<ThemeState>((set) => {
  const pref = typeof window === "undefined" ? "terang" : readPref();
  if (typeof window !== "undefined") {
    // The <head> script set data-theme already; this syncs the status bar
    // colour and starts following the device for "sistem".
    applyTheme(resolve(pref));
    watchSystem(pref === "sistem");
  }
  return {
    pref,
    setPref: (p) => {
      try {
        localStorage.setItem(THEME_KEY, p);
      } catch {
        /* private mode: keep it for this visit */
      }
      applyTheme(resolve(p));
      watchSystem(p === "sistem");
      set({ pref: p });
    },
  };
});
