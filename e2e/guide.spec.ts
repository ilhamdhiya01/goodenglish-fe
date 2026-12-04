import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

// Panduan: tours are off in automated browsers unless a test turns them on,
// so the other specs never see one.
import { GUIDE_TOURS } from "@/const/guide.constant";

import { clickAccountAction, openApp } from "./support/app";
import { expect, test } from "./support/fixtures";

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
    await tour(page).getByRole("button", { name: "Lanjut" }).click();
    await expect(tour(page).getByText("Langkah hari ini")).toBeVisible();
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
    // Lanjut until the last step.
    for (let i = 0; i < 3; i++)
      await tour(page).getByRole("button", { name: "Lanjut" }).click();
    await tour(page).getByRole("button", { name: "Selesai" }).click();
    await expect(tour(page)).toHaveCount(0);
    await expect
      .poll(() => api.lastPut("guide"))
      .toEqual({ awal: 1, vocab: 1 });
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

  test("layar selamat datang dulu, tur setelahnya", async ({ page }) => {
    await page.goto("/plan");
    const welcome = page.getByRole("dialog", { name: "Selamat datang" });
    await expect(welcome).toBeVisible();
    await page.waitForTimeout(1000);
    await expect(tour(page)).toHaveCount(0);
    await welcome.getByRole("button", { name: /Pilih level sendiri/ }).click();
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
