// The look the learner picked (Menu akun › Tema), per device. Shown as
// data-theme on <html>, where globals.css swaps the design tokens; no
// attribute = Terang. Set by THEME_SCRIPT before the first paint (no flash)
// and by useThemeStore afterwards.

export type ThemePref = "terang" | "gelap" | "retro" | "buku" | "sistem";
export type Theme = Exclude<ThemePref, "sistem">;

export const THEME_KEY = "ge-theme-v1";
export const THEME_PREFS: ThemePref[] = [
  "terang",
  "gelap",
  "retro",
  "buku",
  "sistem",
];

// For the picker: name, one line, and three colours of the theme itself
// (shown whatever theme is active, so they are fixed values).
export const THEME_OPTIONS: Record<
  ThemePref,
  { label: string; hint: string; swatch: string[] }
> = {
  terang: {
    label: "Terang",
    hint: "Krem hangat dengan aksen terakota.",
    swatch: ["#fdfcf9", "#1f1e1d", "#b5532f"],
  },
  gelap: {
    label: "Gelap",
    hint: "Latar gelap, nyaman untuk belajar malam hari.",
    swatch: ["#13161b", "#e7eaf0", "#7da6ff"],
  },
  retro: {
    label: "Retro",
    hint: "Krem dan cokelat, garis tebal, seperti poster lama.",
    swatch: ["#f3e9d2", "#2b1d14", "#1f6f6b"],
  },
  buku: {
    label: "Buku tulis",
    hint: "Kertas bergaris dan tulisan tangan, seperti buku catatan.",
    swatch: ["#fffef8", "#26303c", "#2f4e9e"],
  },
  sistem: {
    label: "Ikuti sistem",
    hint: "Gelap atau Terang, mengikuti pengaturan perangkatmu.",
    swatch: ["#fdfcf9", "#13161b", "#7da6ff"],
  },
};

// The phone's status bar, per theme (its paper, or Terang's frame cream).
export const THEME_COLOR: Record<Theme, string> = {
  terang: "#f3f1ea",
  gelap: "#13161b",
  retro: "#f3e9d2",
  buku: "#fffef8",
};

export const readPref = (): ThemePref => {
  try {
    const v = localStorage.getItem(THEME_KEY) as ThemePref | null;
    return v && THEME_PREFS.includes(v) ? v : "terang";
  } catch {
    return "terang";
  }
};

export const systemDark = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia?.("(prefers-color-scheme: dark)").matches;

export const resolve = (pref: ThemePref): Theme =>
  pref === "sistem" ? (systemDark() ? "gelap" : "terang") : pref;

export const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  if (theme === "terang") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLOR[theme]);
};

// Inline in <head> (app/layout.tsx), so the page never paints in the wrong
// theme. Same rules as readPref + resolve + applyTheme, as plain ES5.
export const THEME_SCRIPT = `(function(){try{var p=localStorage.getItem(${JSON.stringify(
  THEME_KEY,
)});if(p==="sistem")p=matchMedia("(prefers-color-scheme: dark)").matches?"gelap":"terang";if(p==="gelap"||p==="retro"||p==="buku")document.documentElement.setAttribute("data-theme",p)}catch(e){}})()`;
