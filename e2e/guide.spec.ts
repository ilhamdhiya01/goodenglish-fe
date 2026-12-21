import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

// Panduan: tours are off in automated browsers unless a test turns them on,
// so the other specs never see one.
import { GUIDE_TOURS } from "@/const/guide.constant";

import { clickAccountAction, openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import { progressWithDue } from "./support/mock-api";

const ALL_SEEN = Object.fromEntries(GUIDE_TOURS.map((t) => [t.id, t.version]));

const tour = (page: Page) => page.locator(".driver-popover");

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("ge-guide-e2e", "1"));
});

test.describe("pelajar yang sudah mulai", () => {
  test.use({ mock: { progress: { level: "pre" } } });

  test("tur awal muncul, bisa dilewati, dan dicatat ke token", async ({
    page,
    api,
  }) => {
    await openApp(page, "/plan");
    await expect(
      tour(page).getByText("Selamat datang di GoodEnglish"),
    ).toBeVisible();
    await expect(tour(page)).toHaveAttribute("role", "dialog");
    // The welcome card only: Gegi beside the title.
    await expect(tour(page).locator('img[data-gegi="bicara"]')).toBeVisible();
    await tour(page).getByRole("button", { name: "Lanjut" }).click();
    await expect(tour(page).getByText("Langkah hari ini")).toBeVisible();
    await expect(tour(page).locator("img[data-gegi]")).toHaveCount(0);
    // After the fade-in, or axe measures half-transparent colours.
    await page.waitForTimeout(600);

    const { violations } = await new AxeBuilder({ page })
      .include(".driver-popover")
      .analyze();
    expect(violations).toEqual([]);

    await tour(page).getByRole("button", { name: "Lewati panduan" }).click();
    await expect(tour(page)).toHaveCount(0);
    await expect.poll(() => api.lastPut("guide")).toEqual({ awal: 1 });
  });
});

test.describe("tur awal sudah dilihat", () => {
  test.use({ mock: { progress: { level: "pre", guide: { awal: 1 } } } });

  test("Kosakata punya turnya sendiri, sampai Selesai", async ({
    page,
    api,
  }) => {
    await openApp(page, "/vocab");
    await expect(tour(page).getByText("Tandai hafal")).toBeVisible();
    // Lanjut until the last step (phones skip "Arah kartu").
    const steps = test.info().project.name === "mobile" ? 3 : 4;
    for (let i = 0; i < steps; i++)
      await tour(page).getByRole("button", { name: "Lanjut" }).click();
    await tour(page).getByRole("button", { name: "Selesai" }).click();
    await expect(tour(page)).toHaveCount(0);
    await expect
      .poll(() => api.lastPut("guide"))
      .toEqual({ awal: 1, vocab: 2 });
  });
});

test.describe("semua tur sudah dilihat", () => {
  test.use({ mock: { progress: { level: "pre", guide: ALL_SEEN } } });

  test("tidak muncul lagi, tapi bisa diputar dari Lihat panduan", async ({
    page,
  }) => {
    await openApp(page, "/vocab");
    await page.waitForTimeout(1500);
    await expect(tour(page)).toHaveCount(0);
    await clickAccountAction(page, "Lihat panduan");
    await expect(tour(page).getByText("Tandai hafal")).toBeVisible();
  });
});

test.describe("pelajar baru", () => {
  test.use({ mock: { progress: {} } });

  test("alur pembuka dulu, tur setelahnya", async ({ page }) => {
    await page.goto("/plan");
    const welcome = page.getByRole("dialog", { name: "Selamat datang" });
    await expect(welcome).toBeVisible();
    await page.waitForTimeout(1000);
    await expect(tour(page)).toHaveCount(0);
    await welcome.getByRole("button", { name: "Lewati sisanya" }).click();
    await expect(
      tour(page).getByText("Selamat datang di GoodEnglish"),
    ).toBeVisible();
  });
});

// Phone: Pengaturan opens from Lainnya; "Lihat panduan" there goes back to the
// page itself, Lainnya closed too, so the tour isn't hidden behind it.
test.describe("HP: Lihat panduan dari Pengaturan", () => {
  test.use({ mock: { progress: { level: "pre", guide: ALL_SEEN } } });

  test("Lainnya ikut tertutup, turnya di atas halaman", async ({ page }) => {
    test.skip(page.viewportSize()!.width >= 700, "phone only");
    await openApp(page, "/plan");
    await clickAccountAction(page, "Lihat panduan");
    await expect(tour(page)).toBeVisible();
    await expect(page.getByRole("region", { name: "Lainnya" })).toHaveCount(0);
    await expect(page.getByRole("dialog", { name: "Pengaturan" })).toHaveCount(
      0,
    );
  });
});

// Pilihan B: the first-visit tour ends on today's first step (Ulang here,
// with cards due), and that page's own tour takes over.
test.describe("tur awal › Mulai dari sini", () => {
  test.use({ mock: { progress: progressWithDue() } });

  const lastTitle = (page: Page) =>
    tour(page).getByText("Mulai dari sini", { exact: true });
  const toLastStep = async (page: Page) => {
    await openApp(page, "/plan");
    await expect(
      tour(page).getByText("Selamat datang di GoodEnglish"),
    ).toBeVisible();
    // By the title: "Langkah hari ini" also says "Mulai dari sini setiap hari".
    // Wait for each step to replace the previous one: on desktop the popover
    // is still showing the old step right after Lanjut.
    const title = tour(page).locator(".driver-popover-title");
    for (let i = 0; i < 10; i++) {
      const was = await title.textContent();
      if (was === "Mulai dari sini") return;
      await tour(page).getByRole("button", { name: "Lanjut" }).click();
      await expect(title).not.toHaveText(was!);
    }
    await expect(lastTitle(page)).toBeVisible();
  };

  test("Mulai membuka langkah pertama, lalu turnya sendiri", async ({
    page,
    api,
  }) => {
    await toLastStep(page);
    await tour(page)
      .getByRole("button", { name: "Mulai", exact: true })
      .click();
    await expect(page).toHaveURL(/\/review$/);
    await expect(tour(page).getByText("Ingat dulu, baru buka")).toBeVisible();
    await expect(tour(page).getByText("Selamat datang")).toHaveCount(0);
    await expect.poll(() => api.lastPut("guide")).toEqual({ awal: 1 });
  });

  test("menekan tombol yang disorot sama saja", async ({ page, api }) => {
    await toLastStep(page);
    await page
      .locator('[data-guide="langkah-pertama"]')
      .filter({ visible: true })
      .click();
    await expect(page).toHaveURL(/\/review$/);
    await expect(tour(page).getByText("Ingat dulu, baru buka")).toBeVisible();
    await expect(lastTitle(page)).toHaveCount(0);
    await expect
      .poll(() => (api.lastPut("guide") as { awal?: number })?.awal)
      .toBe(1);
  });

  test("Lewati di langkah terakhir tetap di Rencana", async ({ page, api }) => {
    await toLastStep(page);
    await tour(page).getByRole("button", { name: "Lewati panduan" }).click();
    await expect(tour(page)).toHaveCount(0);
    await expect(page).toHaveURL(/\/plan$/);
    await expect.poll(() => api.lastPut("guide")).toEqual({ awal: 1 });
  });
});
