import type { Page } from "@playwright/test";

import { openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import { ngobrolSession } from "./support/mock-api";

// Phones: anything wider than the screen, even for a moment, widens the page,
// and the fixed bottom nav moves with it. Only a mobile viewport shows this.
test.use({
  isMobile: true,
  hasTouch: true,
  viewport: { width: 390, height: 844 },
  mock: { session: ngobrolSession },
});

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "mobile", "phones only");
});

/** Notes every place the bottom nav has from now on, frame by frame. */
const watchNav = (page: Page) =>
  page.evaluate(() => {
    const seen = new Set<string>();
    (window as unknown as { seen: Set<string> }).seen = seen;
    const look = () => {
      const nav = document.querySelector("nav[data-app-bar]");
      if (nav) {
        const { top, width } = nav.getBoundingClientRect();
        seen.add(`${top} ${width}`);
      }
      requestAnimationFrame(look);
    };
    look();
  });
const places = (page: Page) =>
  page.evaluate(() => [...(window as unknown as { seen: Set<string> }).seen]);

test("menu bawah diam saat kembali ke Rencana dan orbitnya muncul", async ({
  page,
}) => {
  await openApp(page, "/vocab");
  const nav = page.getByRole("navigation", { name: "Menu utama" });
  await expect(nav).toBeVisible();
  await watchNav(page);
  await nav.getByRole("link", { name: "Rencana" }).tap();
  await expect(
    page.getByRole("radiogroup", { name: "Langkah hari ini" }),
  ).toBeVisible();
  // The balls come out one after another, for about a second.
  await page.waitForTimeout(1500);
  expect(await places(page)).toHaveLength(1);
});
