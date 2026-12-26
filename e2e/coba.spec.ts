import { expect, test } from "./support/fixtures";
import { trialSession } from "./support/mock-api";

// "Coba gratis" lewat Google: halaman sambutan, bilah di Rencana, dan layar
// pilih paket. Pop-up masuknya ada di access.spec.ts.

test.describe("sambutan", () => {
  test.use({ mock: { session: trialSession(3), progress: {} } });

  test("dari Google ke sambutan, lalu Pembuka", async ({ page }) => {
    await page.goto("/access?google=ok&callbackUrl=%2Fcoba%2Fmulai");
    await expect(page).toHaveURL(/\/coba\/mulai$/);
    await expect(
      page.getByRole("heading", { name: "Masa cobamu mulai hari ini" }),
    ).toBeVisible();
    await expect(page.getByText("Hai, Rani!")).toBeVisible();
    await expect(page.getByText("5 pertanyaan ke AI sehari")).toBeVisible();
    await page.getByRole("button", { name: "Mulai" }).click();
    await expect(page).toHaveURL(/\/plan$/);
    await expect(page.getByRole("dialog")).toBeVisible();
  });
});

test.describe("bukan peserta coba gratis", () => {
  test("/coba/mulai kembali ke Rencana", async ({ page }) => {
    await page.goto("/coba/mulai");
    await expect(page).toHaveURL(/\/plan$/);
  });
});

const AKTIF = {
  level: "pre",
  plan: { tujuan: "harian", durasi: 25, days: {} },
} as const;

test.describe("selama coba gratis", () => {
  test.use({
    mock: {
      session: trialSession(3),
      progress: AKTIF,
      aiUsage: { used: 5, limit: 5 },
    },
  });

  test("bilah hanya di Rencana, dengan jalan ke paket", async ({ page }) => {
    await page.goto("/plan");
    await expect(page.getByText("Coba gratis, sisa 3 hari")).toBeVisible();
    await expect(page.getByRole("link", { name: "Lihat paket" })).toBeVisible();
    // Hari pertama memakai isi hari Senin, juga kalau mulainya akhir pekan.
    await expect(page.getByText("0/6 langkah").first()).toBeVisible();
    await page.goto("/vocab");
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByText("Coba gratis, sisa 3 hari")).toHaveCount(0);
  });
});

test.describe("hari terakhir", () => {
  test.use({ mock: { session: trialSession(1), progress: AKTIF } });

  test("bilahnya berganti", async ({ page }) => {
    await page.goto("/plan");
    await expect(page.getByText("Hari terakhir coba gratis")).toBeVisible();
  });
});
