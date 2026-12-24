import { readFileSync } from "fs";
import { join } from "path";
import { describe, expect, it } from "vitest";

// Every theme keeps the text and controls readable: the pairs below are what
// the components actually put on top of each other (WCAG AA: 4.5 for text,
// 3 for control borders and large accents).
const css = readFileSync(join(process.cwd(), "app/globals.css"), "utf8");

const colorsIn = (block: string) =>
  Object.fromEntries(
    [...block.matchAll(/--color-([\w-]+):\s*([^;]+);/g)].map((m) => [
      m[1],
      m[2].trim(),
    ]),
  );
const blockOf = (selector: RegExp) => {
  const at = css.search(selector);
  return css.slice(at, css.indexOf("}", at));
};

// Role tokens point at other tokens (var(--color-x)); "transparent" shows
// the card underneath.
const hexOf = (t: Record<string, string>, name: string): string => {
  // Prettier may wrap a long var(...) over lines.
  const v = t[name]?.replace(/\s+/g, "");
  const ref = v?.match(/^var\(--color-([\w-]+)\)$/);
  if (ref) return hexOf(t, ref[1]);
  if (v === "transparent") return hexOf(t, "surface");
  return v;
};

const light = colorsIn(blockOf(/@theme \{/));
const THEMES: Record<string, Record<string, string>> = {
  terang: light,
  gelap: { ...light, ...colorsIn(blockOf(/:root\[data-theme="gelap"\]/)) },
  retro: { ...light, ...colorsIn(blockOf(/:root\[data-theme="retro"\]/)) },
  buku: { ...light, ...colorsIn(blockOf(/:root\[data-theme="buku"\]/)) },
};

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

const PAIRS: [string, string, number][] = [
  ["ink", "paper", 4.5],
  ["ink", "surface", 4.5],
  ["ink-2", "surface", 4.5],
  ["ink-2", "sunken", 4.5],
  ["ink-3", "sunken", 4.5],
  ["on-accent", "accent", 4.5],
  ["on-accent", "bad", 4.5],
  ["accent-edge", "accent-tint", 4.5],
  ["accent-edge", "surface", 4.5],
  ["ok", "ok-bg", 4.5],
  ["ok", "surface", 4.5],
  ["bad", "bad-bg", 4.5],
  ["bad", "surface", 4.5],
  ["warn", "surface", 4.5],
  ["control", "surface", 3],
  ["accent", "surface", 3],
  ["link", "surface", 4.5],
  ["on-active", "active", 4.5],
  ["ink", "nav-active", 4.5],
  ["on-pill-on", "pill-on", 4.5],
  ["on-speak", "speak", 3],
  ["ink", "hi", 4.5],
  ["ink", "note", 4.5],
  ["ink-2", "note", 4.5],
  ["ink", "rumus", 4.5],
  ["progress", "track", 3],
  ["on-bubble-me", "bubble-me", 4.5],
  ["warn", "warn-bg", 4.5],
  ["ink", "warn-bg", 4.5],
  ["ink", "bubble-a", 4.5],
  ["ink", "bubble-b", 4.5],
  ["wave-a", "bubble-a", 3],
  ["wave-b", "bubble-b", 3],
  ["ink-3", "field", 4.5],
  ["ink", "turn", 4.5],
  ["on-step", "step", 4.5],
  // Bingkai layout desktop (bar atas, sidebar, panel kanan).
  ["ink", "chrome", 4.5],
  ["ink-2", "chrome", 4.5],
  ["ink-3", "chrome", 4.5],
  // Simulasi: kata yang disorot, bilah waktu, nomor soal yang terjawab.
  ["ink", "sorot", 4.5],
  ["on-listening", "listening", 4.5],
  ["on-structure", "structure", 4.5],
  ["on-reading", "reading", 4.5],
  ["on-writing", "writing", 4.5],
  ["on-speaking", "speaking", 4.5],
  ["grafik-1", "surface", 3],
  ["grafik-2", "surface", 3],
  ["grafik-3", "surface", 3],
  ["grafik-4", "surface", 3],
  ["grafik-5", "surface", 3],
  ["grafik-6", "surface", 3],
  ["on-denah-air", "denah-air", 4.5],
  ["ink-2", "denah-taman", 4.5],
  ["ink-2", "denah-gedung", 4.5],
  ["surface", "ink-2", 4.5],
  ["ink", "accent-tint", 4.5],
  ["ink-2", "accent-tint", 4.5],
  ["ink-2", "paper", 4.5],
];

describe("theme contrast", () => {
  it("reads every theme's colours from globals.css", () => {
    for (const t of Object.values(THEMES))
      for (const [a, b] of PAIRS)
        expect(`${a} ${hexOf(t, a)} ${b} ${hexOf(t, b)}`).toMatch(
          /#[0-9a-f]{6} .* #[0-9a-f]{6}$/i,
        );
    expect(THEMES.gelap.paper).not.toBe(light.paper);
    expect(THEMES.retro.paper).not.toBe(light.paper);
    expect(THEMES.buku.paper).not.toBe(light.paper);
  });

  it.each(Object.keys(THEMES))("%s keeps text and controls readable", (n) => {
    const t = THEMES[n];
    const r = (a: string, b: string) => ratio(hexOf(t, a), hexOf(t, b));
    const weak = PAIRS.filter(([a, b, min]) => r(a, b) < min).map(
      ([a, b, min]) => `${a} on ${b}: ${r(a, b).toFixed(2)} < ${min}`,
    );
    expect(weak).toEqual([]);
  });

  // Kalender aktivitas and the accuracy rails: an empty day must still show
  // on the card, and each level must differ from the next (Terang: 1.18 and
  // ≥ 1.36). Gelap/Retro/Buku tulis once drew empty days in the card colour.
  it.each(Object.keys(THEMES))("%s shows empty days and every level", (n) => {
    const t = THEMES[n];
    const r = (a: string, b: string) => ratio(hexOf(t, a), hexOf(t, b));
    expect(r("empty", "surface")).toBeGreaterThanOrEqual(1.15);
    const steps = ["empty", "heat-1", "heat-2", "heat-3"];
    for (let i = 1; i < steps.length; i++)
      expect(
        r(steps[i - 1], steps[i]),
        `${steps[i - 1]} → ${steps[i]}`,
      ).toBeGreaterThanOrEqual(1.3);
  });
});
