import type { Page } from "@playwright/test";

import { GUIDE_TOURS } from "@/const/guide.constant";

import { clickAccountAction, openApp, openSettings } from "./support/app";
import { expect, test } from "./support/fixtures";
import { today } from "./support/mock-api";

// "Pasang aplikasi": Rencana's card from the second day, the row in
// Pengaturan / the account menu, the box in the first-visit guide, and the
// iPhone / iPad steps. Headless Chrome never offers its own install, so a
// fake `beforeinstallprompt` stands in for it.

const IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";
const isPhone = (page: Page) => page.viewportSize()!.width < 700;
const card = (page: Page) =>
  page.getByRole("region", { name: "Pasang GoodEnglish" }).filter({
    visible: true,
  });
/** This device first opened Rencana `days` ago. */
const firstDay = (page: Page, days: number) =>
  page.addInitScript(
    (first) => localStorage.setItem("ge-install-v1", JSON.stringify({ first })),
    today() - days,
  );
const nudge = (page: Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("ge-install-v1")!));

test.describe("iPhone", () => {
  test.use({ userAgent: IPHONE });
  test.beforeEach(({ page }) =>
    test.skip(!isPhone(page), "an iPhone is a phone"),
  );

  test("hari pertama: belum ada kartu, harinya dicatat", async ({ page }) => {
    await openApp(page, "/plan");
    await expect(page.locator("main")).toBeVisible();
    await expect(card(page)).toHaveCount(0);
    await expect.poll(() => nudge(page)).toEqual({ first: today() });
  });

  test("hari kedua: kartu, Cara memasang, Nanti saja", async ({ page }) => {
    await firstDay(page, 1);
    await openApp(page, "/plan");
    await expect(card(page)).toContainText("Pasang GoodEnglish di HP-mu");
    await card(page).getByRole("button", { name: "Cara memasang" }).click();
    const sheet = page.getByRole("dialog", { name: "Pasang di iPhone" });
    await expect(sheet.getByRole("listitem")).toHaveCount(4);
    await expect(sheet).toContainText("di bawah layar");
    await sheet.getByRole("button", { name: "Mengerti" }).click();
    await expect(sheet).toHaveCount(0);

    await card(page).getByRole("button", { name: "Nanti saja" }).click();
    await expect(card(page)).toHaveCount(0);
    expect(await nudge(page)).toEqual({ first: today() - 1, later: today() });
  });

  test.describe("hari kedua, Gegi juga menyapa", () => {
    const full = { b1: true, b2: true, b3: true };
    test.use({
      mock: {
        progress: {
          level: "pre",
          plan: { days: { [today() - 3]: full, [today() - 4]: full } },
        },
      },
    });

    test("satu balon: sapaan dulu, ajakan pasang setelah ditutup", async ({
      page,
    }) => {
      await firstDay(page, 1);
      await openApp(page, "/plan");
      const putus = page
        .getByRole("status")
        .filter({ hasText: "streak 2 hari putus" });
      await expect(putus).toBeVisible();
      await expect(card(page)).toHaveCount(0);
      await putus.getByRole("button", { name: "Tutup sampai besok" }).click();
      await expect(card(page)).toContainText("Pasang GoodEnglish di HP-mu");
      await expect(page.locator("img[data-gegi]")).toHaveAttribute(
        "data-gegi",
        "bicara",
      );
    });
  });

  test("Pengaturan › Pasang aplikasi membuka langkahnya", async ({ page }) => {
    await openApp(page, "/plan");
    const settings = await openSettings(page);
    await settings.getByRole("button", { name: /^Pasang aplikasi/ }).click();
    await expect(
      page.getByRole("dialog", { name: "Pasang di iPhone" }),
    ).toBeVisible();
  });

  test.describe("panduan awal", () => {
    test.use({ mock: { progress: { level: "pre" } } });

    test("langkah terakhir: GoodEnglish bisa dipasang", async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem("ge-guide-e2e", "1"));
      await openApp(page, "/plan");
      const tour = page.locator(".driver-popover");
      const steps = GUIDE_TOURS.find((t) => t.id === "awal")!.steps.length;
      // Wait for each step to replace the previous one before checking it.
      const title = tour.locator(".driver-popover-title");
      await expect(title).toBeVisible();
      for (let i = 0; i < steps; i++) {
        if (await tour.getByText("GoodEnglish bisa dipasang").isVisible())
          break;
        const was = await title.textContent();
        await tour.getByRole("button", { name: "Lanjut" }).click();
        await expect(title).not.toHaveText(was!);
      }
      await expect(tour).toContainText("GoodEnglish bisa dipasang di HP-mu.");
      await tour.getByRole("button", { name: "Cara memasang" }).click();
      await expect(tour).toHaveCount(0);
      await expect(
        page.getByRole("dialog", { name: "Pasang di iPhone" }),
      ).toBeVisible();
    });
  });
});

/** What Chrome fires when the app can be installed. */
const tawarkan = (page: Page) =>
  page.evaluate(() => {
    const e = new Event("beforeinstallprompt") as Event & {
      prompt: () => Promise<void>;
      userChoice: Promise<{ outcome: string }>;
    };
    e.prompt = async () => {
      (window as unknown as { prompted: boolean }).prompted = true;
    };
    e.userChoice = Promise.resolve({ outcome: "accepted" });
    window.dispatchEvent(e);
  });
const dipasang = (page: Page) =>
  expect
    .poll(() =>
      page.evaluate(
        () => (window as unknown as { prompted?: boolean }).prompted,
      ),
    )
    .toBe(true);
test.describe("Chrome", () => {
  test("tawaran yang datang sebelum aplikasinya siap tetap dipakai", async ({
    page,
  }) => {
    // Fires while the page is still loading, before any component listens.
    await page.addInitScript(() =>
      document.addEventListener("DOMContentLoaded", () => {
        const e = new Event("beforeinstallprompt");
        Object.assign(e, {
          prompt: async () => Object.assign(window, { prompted: true }),
          userChoice: Promise.resolve({ outcome: "accepted" }),
        });
        window.dispatchEvent(e);
      }),
    );
    await openApp(page, "/plan");
    await clickAccountAction(page, "Pasang aplikasi");
    await dipasang(page);
  });

  test("tanpa tawaran dari browser: menunya tetap ada, berisi langkahnya", async ({
    page,
  }) => {
    await openApp(page, "/plan");
    await clickAccountAction(page, "Pasang aplikasi");
    await expect(
      page.getByRole("dialog", { name: /^Pasang di (Android|komputer)$/ }),
    ).toContainText("Buka GoodEnglish di Chrome");
  });

  test("tanpa tawaran pasang dari browser: tidak ada ajakan", async ({
    page,
  }) => {
    await firstDay(page, 3);
    await openApp(page, "/plan");
    await expect(page.locator("main")).toBeVisible();
    await expect(card(page)).toHaveCount(0);
  });

  test("dengan tawaran browser: kartu Pasang memanggil dialog browser", async ({
    page,
  }) => {
    await firstDay(page, 1);
    await openApp(page, "/plan");
    await tawarkan(page);
    await expect(card(page)).toContainText(
      isPhone(page)
        ? "Pasang GoodEnglish di HP-mu"
        : "Pasang GoodEnglish sebagai aplikasi",
    );
    await card(page)
      .getByRole("button", { name: "Pasang", exact: true })
      .click();
    await dipasang(page);
  });
});
