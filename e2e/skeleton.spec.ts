import type { Page } from "@playwright/test";

import { openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import { readingSession } from "./support/mock-api";

// Skeletons: while something loads, blocks sit where the content will be, and
// the app's frame and menus are there at once.

const session = {
  ...readingSession,
  menus: [...readingSession.menus, "listening" as const],
};
test.use({ mock: { session, progress: { level: "pre" } } });

const skeleton = (page: Page) => page.locator("[data-skeleton]").first();
const menu = (page: Page, name: string) =>
  page
    .getByRole("navigation", { name: "Menu utama" })
    .getByRole("link", { name })
    .filter({ visible: true });

/** Keeps the answers of an endpoint back until the returned call. */
const hold = async (page: Page, url: string) => {
  let release = () => {};
  const gate = new Promise<void>((r) => (release = r));
  await page.route(url, async (route) => {
    await gate;
    await route.fallback();
  });
  return release;
};
const top = async (page: Page, selector: string) =>
  (await page
    .locator(selector)
    .filter({ visible: true })
    .first()
    .boundingBox())!.y;

/** This device has opened the app before. */
const visitedBefore = (page: Page) =>
  page.addInitScript(
    (m) => localStorage.setItem("ge-menu-v1", m),
    session.menus.join(),
  );

for (const [path, real] of [
  ["/plan", "[data-guide=langkah-pertama]"],
  ["/vocab", "[data-guide=tes-cepat]"],
  ["/listening", "main a[href^='/listening/']"],
] as const)
  test(`${path}: tombol utama muncul di tempat bloknya`, async ({ page }) => {
    // The skeleton keeps two lines for Rencana's date line; a short date
    // ("Jumat, 1 Jan") fits on one with some fonts and moves the button up.
    await page.clock.setFixedTime(new Date("2026-12-31T07:30:00Z"));
    await visitedBefore(page);
    const release = await hold(page, "**/me/progress*");
    await page.goto(path);
    await expect(skeleton(page)).toBeVisible();
    await expect(menu(page, "Rencana")).toBeVisible();
    const nav = (await menu(page, "Rencana").boundingBox())!;
    const block = await top(page, "main .bg-accent-tint");

    release();
    await expect(page.locator("[data-skeleton]")).toHaveCount(0);
    await expect
      .poll(async () => Math.abs((await top(page, real)) - block))
      .toBeLessThanOrEqual(6);
    const after = (await menu(page, "Rencana").boundingBox())!;
    expect(Math.abs(after.y - nav.y)).toBeLessThan(1);
    expect(Math.abs(after.x - nav.x)).toBeLessThan(1);
  });

test("kunjungan pertama: menu muncul begitu tokennya dikenal", async ({
  page,
}) => {
  const session = await hold(page, "**/auth/me");
  const progress = await hold(page, "**/me/progress*");
  await page.goto("/vocab");
  await expect(skeleton(page)).toBeVisible();
  await expect(menu(page, "Kosakata")).toHaveCount(0);
  session();
  await expect(menu(page, "Kosakata")).toBeVisible();
  await expect(skeleton(page)).toBeVisible();

  // The menus already work.
  await menu(page, "Rencana").click();
  await expect(page).toHaveURL(/\/plan$/);
  progress();
  await expect(page.locator("[data-guide=langkah-pertama]")).toBeVisible();
  await expect(page.locator("[data-skeleton]")).toHaveCount(0);
});

test("Bacaan: judulnya tetap, daftarnya menyusul", async ({ page }) => {
  await openApp(page, "/plan");
  const release = await hold(page, "**/reading/texts*");
  await menu(page, "Bacaan").click();
  await expect(page.locator("main [data-skeleton]")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Bacaan", level: 2 }),
  ).toBeVisible();
  release();
  await expect(page.getByText("A rainy morning")).toBeVisible();
  await expect(page.locator("[data-skeleton]")).toHaveCount(0);
});

test("satu bacaan: di HP tetap ada jalan kembali selama memuat", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "mobile", "layar penuh hanya di HP");
  await hold(page, "**/reading/texts*");
  await openApp(page, "/reading/rt1");
  await expect(skeleton(page)).toBeVisible();
  await expect(menu(page, "Rencana")).toHaveCount(0);
  await page.getByRole("link", { name: "Kembali" }).click();
  await expect(page).toHaveURL(/\/reading$/);
});

test("gerakan minimal: bloknya diam", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await hold(page, "**/me/progress*");
  await page.goto("/plan");
  await expect(skeleton(page)).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.getAnimations().filter((a) => a.playState === "running")
            .length,
      ),
    )
    .toBe(0);
});
