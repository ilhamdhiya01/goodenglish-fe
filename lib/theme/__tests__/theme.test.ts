import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { THEME_KEY, THEME_SCRIPT } from "../theme";

// A device whose dark mode can be switched while the app is open.
const fakeSystem = (dark: boolean) => {
  const listeners = new Set<() => void>();
  const mq = {
    get matches() {
      return dark;
    },
    addEventListener: (_: string, f: () => void) => listeners.add(f),
    removeEventListener: (_: string, f: () => void) => listeners.delete(f),
  };
  vi.stubGlobal("matchMedia", () => mq);
  return (next: boolean) => {
    dark = next;
    listeners.forEach((f) => f());
  };
};

const theme = () => document.documentElement.getAttribute("data-theme");
const loadStore = async () =>
  (await import("@/stores/useThemeStore")).useThemeStore;

beforeEach(() => {
  vi.resetModules();
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});
afterEach(() => vi.unstubAllGlobals());

describe("theme preference", () => {
  it("is Terang without a saved choice, or with a broken one", async () => {
    fakeSystem(true);
    localStorage.setItem(THEME_KEY, "ungu");
    const store = await loadStore();
    expect(store.getState().pref).toBe("terang");
    expect(theme()).toBeNull();
  });

  it("saves the choice and shows it at once", async () => {
    fakeSystem(false);
    const store = await loadStore();
    store.getState().setPref("retro");
    expect(localStorage.getItem(THEME_KEY)).toBe("retro");
    expect(theme()).toBe("retro");
    store.getState().setPref("terang");
    expect(theme()).toBeNull();
  });

  it('"Ikuti sistem" follows the device, also when it changes', async () => {
    const setDark = fakeSystem(true);
    const store = await loadStore();
    store.getState().setPref("sistem");
    expect(theme()).toBe("gelap");
    setDark(false);
    expect(theme()).toBeNull();
    // Picking a fixed theme stops following the device.
    store.getState().setPref("retro");
    setDark(true);
    expect(theme()).toBe("retro");
  });

  // The <head> script runs before React: same result for a saved choice.
  it.each([
    ["gelap", false, "gelap"],
    ["retro", true, "retro"],
    ["buku", false, "buku"],
    ["sistem", true, "gelap"],
    ["sistem", false, null],
    ["terang", true, null],
  ])("the head script shows %s (device dark: %s) as %s", (pref, dark, want) => {
    fakeSystem(dark);
    localStorage.setItem(THEME_KEY, pref);
    new Function(THEME_SCRIPT)();
    expect(theme()).toBe(want);
  });
});
