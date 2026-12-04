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
  menus: [...fullSession.menus, "listening" as const],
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
  [
    "Dikte",
    "/listening/dikte",
    async (page) => {
      await page.getByRole("button", { name: "Mulai tahap 1" }).click();
    },
  ],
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
