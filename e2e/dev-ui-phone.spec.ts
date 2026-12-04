import type { Locator, Page } from "@playwright/test";

import { expect, test } from "./support/fixtures";

// Phone sizes of the primitives against the phone mock (docs/redesign/mock):
// Terang is flat (1px lines, no bottom edge), the other themes keep their
// thick lines. Tablet and desktop are guarded by e2e/visual.spec.ts.

const css = (l: Locator, prop: string) =>
  l.evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);
const height = async (l: Locator) => (await l.boundingBox())!.height;
// The edge shadow is still drawn, with zero offset: nothing shows.
const NO_SHADOW = /^(none|rgba?\([^)]*\) 0px 0px 0px 0px)$/;
const LINE = "rgb(227, 232, 238)";
const ACCENT = "rgb(47, 111, 237)";

const open = async (page: Page, theme?: string) => {
  await page.goto("/dev/ui");
  if (theme)
    await page.evaluate(
      (t) => document.documentElement.setAttribute("data-theme", t),
      theme,
    );
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
};

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "mobile", "phone sizes only");
});

test("Terang: tombol, kartu dan kolom datar seperti mock", async ({ page }) => {
  await open(page);
  const main = page.getByRole("button", { name: "Masuk" });
  expect(await height(main)).toBe(52);
  expect(await css(main, "border-top-width")).toBe("1px");
  expect(await css(main, "border-top-color")).toBe(ACCENT);
  expect(await css(main, "box-shadow")).toMatch(NO_SHADOW);
  expect(await css(main, "font-size")).toBe("16px");
  expect(await css(main, "font-weight")).toBe("800");

  const md = page.getByRole("button", { name: "Buka kosakata →" });
  expect(await height(md)).toBe(48);
  expect(await css(md, "border-top-left-radius")).toBe("12px");
  const outline = page.getByRole("button", { name: "Outline" });
  expect(await css(outline, "border-top-color")).toBe(LINE);
  expect(await css(outline, "color")).toBe("rgb(43, 52, 64)");
  const off = page.getByRole("button", { name: "Nonaktif" }).first();
  expect(await css(off, "border-top-color")).toBe(LINE);

  const card = page.locator(".paper-card").first();
  expect(await css(card, "border-top-width")).toBe("1px");
  expect(await css(card, "box-shadow")).toMatch(NO_SHADOW);

  const pill = page.getByRole("button", { name: /Terjemahan/ });
  expect(await height(pill)).toBe(40);
  expect(await css(pill, "border-top-width")).toBe("1px");

  const icon = page.getByRole("button", { name: "Lainnya", exact: true });
  expect(await height(icon)).toBe(44);
  expect(await css(icon, "background-color")).toBe("rgba(0, 0, 0, 0)");

  const field = page.getByPlaceholder("Tulis satu kalimat…");
  expect(await height(field)).toBe(52);
  expect(await css(field, "border-top-width")).toBe("1px");
  expect(await css(field, "background-color")).toBe("rgb(255, 255, 255)");
  const select = page.getByRole("combobox").first();
  expect(await height(select)).toBe(52);
  expect(await css(select, "padding-right")).toBe("44px");

  expect(await height(page.getByRole("progressbar").first())).toBe(8);
  const option = page.getByRole("button", { name: /I didn't went there/ });
  expect(await height(option)).toBeGreaterThanOrEqual(56);
});

test("komponen HP: tab, kepala fokus, bar aksi", async ({ page }) => {
  await open(page);
  expect(await height(page.getByRole("tab", { name: "Arti" }))).toBe(44);
  expect(await height(page.locator("[data-focus-screen]"))).toBe(56);

  // FocusHeader is on the page, so the bar sits at the screen edge.
  const bar = page.locator("[data-action-bar]");
  expect(await css(bar, "position")).toBe("fixed");
  expect(await css(bar, "border-top-width")).toBe("1px");
  const box = (await bar.boundingBox())!;
  expect(box.y + box.height).toBe(page.viewportSize()!.height);
});

test("Gelap tetap bergaris tebal dengan tepi bawah", async ({ page }) => {
  await open(page, "gelap");
  const main = page.getByRole("button", { name: "Masuk" });
  expect(await height(main)).toBe(52);
  expect(await css(main, "border-top-width")).toBe("2px");
  expect(await css(main, "box-shadow")).not.toMatch(NO_SHADOW);
  expect(
    await css(page.getByPlaceholder("Tulis satu kalimat…"), "border-top-width"),
  ).toBe("2px");
});
