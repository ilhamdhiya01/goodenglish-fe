import type { Page } from "@playwright/test";

import { startPractice } from "./support/app";
import { openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import { fullSession, progressWithDue } from "./support/mock-api";

// The phone's bottom bar (ActionBar) in every theme: Buku tulis tilts its
// paper cards, and a tilted box would pin a bar inside it to the card
// instead of the bottom of the screen.

const session = {
  ...fullSession,
  menus: [...fullSession.menus, "listening" as const, "roleplay" as const],
};
const THEMES = ["terang", "gelap", "retro", "buku"];

type Screen = [string, string, ((page: Page) => Promise<void>)?];
const SCREENS: Screen[] = [
  ["Ulang", "/review"],
  [
    "Latihan soal",
    "/grammar/thit",
    async (page) => {
      await startPractice(page);
      await page.getByTestId("practice-option").first().click();
    },
  ],
  // One audio: the answer panel and button pinned at the bottom.
  ["Menyimak", "/listening/li1"],
  ["Skenario", "/scenario"],
];

test.use({ mock: { session, progress: progressWithDue() } });

for (const theme of THEMES)
  test(`bar bawah menempel di layar · ${theme}`, async ({ page }) => {
    test.skip(page.viewportSize()!.width >= 700, "phone only");
    test.setTimeout(120_000);
    for (const [name, path, setup] of SCREENS) {
      await openApp(page, path);
      await page.evaluate(
        (t) =>
          t === "terang"
            ? document.documentElement.removeAttribute("data-theme")
            : document.documentElement.setAttribute("data-theme", t),
        theme,
      );
      await setup?.(page);
      // The topmost one: a phone screen (dialog) comes later in the DOM
      // than the page's own bar under it.
      const bar = page
        .locator("[data-action-bar]")
        .filter({ visible: true })
        .last();
      await expect(bar, name).toBeVisible();
      // Its bottom on the bottom nav's top edge, or on the screen's edge.
      const { bottom, screen, nav } = await bar.evaluate((el) => {
        const r = el.getBoundingClientRect();
        // The visible one (the sidebar shares the name, hidden on phones).
        const n = [
          ...document.querySelectorAll('nav[aria-label="Menu utama"]'),
        ].find((x) => x.getClientRects().length > 0);
        return {
          bottom: r.bottom,
          screen: window.innerHeight,
          nav: n ? n.getBoundingClientRect().top : window.innerHeight,
        };
      });
      expect(Math.abs(bottom - nav), `${name} di ${theme}`).toBeLessThan(2);
      expect(nav).toBeLessThanOrEqual(screen);
    }
  });

test("Buku tulis: kertas bergaris sampai bawah layar di halaman pendek", async ({
  page,
}) => {
  test.skip(page.viewportSize()!.width >= 700, "phone only");
  await openApp(page, "/review");
  await page.evaluate(() =>
    document.documentElement.setAttribute("data-theme", "buku"),
  );
  const { paper, screen } = await page.evaluate(() => ({
    paper: document.querySelector(".notebook-page")!.getBoundingClientRect()
      .bottom,
    screen: window.innerHeight,
  }));
  expect(paper).toBeGreaterThanOrEqual(screen);
});

// Retro and Buku tulis draw icons bare, like Terang: no line and no hard
// shadow around any button that holds only an icon.
const framedIcons = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>("button[aria-label]")]
      .filter((b) => b.checkVisibility() && b.innerText.trim().length <= 1)
      .filter((b) => {
        const s = getComputedStyle(b);
        return (
          (parseFloat(s.borderTopWidth) > 0 &&
            s.borderTopColor !== "rgba(0, 0, 0, 0)") ||
          /[1-9]\d*px 0px 0px/.test(s.boxShadow)
        );
      })
      .map((b) => b.getAttribute("aria-label")),
  );
const ICON_SCREENS: Screen[] = [
  ["Rencana", "/plan"],
  ["Kosakata", "/vocab"],
  ["Ulang", "/review"],
  ["Menyimak", "/listening/li1"],
  [
    "Main peran",
    "/scenario/roleplay/order",
    async (page) => {
      await page
        .getByRole("button", { name: /Mulai main peran/ })
        .first()
        .click();
      await expect(
        page.getByRole("button", { name: "Bicara (mikrofon)" }),
      ).toBeVisible();
    },
  ],
];

for (const theme of ["retro", "buku"])
  test(`tombol ikon tanpa bingkai · ${theme}`, async ({ page }) => {
    test.setTimeout(60_000);
    await page.addInitScript(
      (t) => localStorage.setItem("ge-theme-v1", t),
      theme,
    );
    for (const [name, path, setup] of ICON_SCREENS) {
      await openApp(page, path);
      await setup?.(page);
      expect(await framedIcons(page), name).toEqual([]);
    }
  });

// A dialog dims the page behind it in every theme (Gelap's ink is light, so
// a scrim made of ink would whiten the screen instead).
test("latar dialog menggelapkan layar di semua tema", async ({ page }) => {
  await openApp(page, "/vocab");
  await page.getByRole("button", { name: /^Mode/ }).first().click();
  if (page.viewportSize()!.width >= 700) {
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Menu akun" }).click();
    await page.getByRole("menuitem", { name: "Tema" }).click();
  }
  await expect(page.getByRole("dialog").first()).toBeVisible();
  for (const theme of THEMES) {
    const scrim = await page.evaluate((t) => {
      const root = document.documentElement;
      if (t === "terang") root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", t);
      const ctx = document.createElement("canvas").getContext("2d")!;
      ctx.fillStyle = getComputedStyle(
        document.querySelector(".bg-scrim")!,
      ).backgroundColor;
      ctx.fillRect(0, 0, 1, 1);
      return [...ctx.getImageData(0, 0, 1, 1).data];
    }, theme);
    expect(Math.max(...scrim.slice(0, 3)), theme).toBeLessThan(90);
    expect(scrim[3], theme).toBeGreaterThan(60);
  }
});
