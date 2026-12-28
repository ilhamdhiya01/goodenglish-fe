import type { Page } from "@playwright/test";

import { expect, test } from "./support/fixtures";
import { adminSession, fullSession, trialSession } from "./support/mock-api";

// Halaman yang tidak boleh dibuka dialihkan proxy.ts sebelum dikirim, dan oleh
// useJagaHalaman kalau proxy belum tahu. Aturannya di lib/akses.ts.

/** Tujuan pengalihan dari server, atau `null` kalau halamannya dikirim. */
const dariProxy = async (page: Page, path: string) => {
  const res = await page.request.get(path, { maxRedirects: 0 });
  return res.status() === 307
    ? new URL(res.headers().location, "http://x").pathname
    : null;
};

test.describe("pelajar tanpa Progres dan Main peran", () => {
  test.use({ mock: { session: fullSession, progress: { level: "pre" } } });

  const TUTUP = [
    ["/admin/tokens", "/plan"],
    ["/progress", "/plan"],
    ["/ngobrol", "/plan"],
    ["/coba", "/plan"],
    ["/coba/mulai", "/plan"],
    ["/scenario/roleplay/cafe", "/scenario"],
  ];

  test("dialihkan sebelum halamannya dikirim", async ({ page }) => {
    for (const [path, tujuan] of TUTUP)
      expect(await dariProxy(page, path), path).toBe(tujuan);
    for (const path of ["/plan", "/vocab", "/scenario/history"])
      expect(await dariProxy(page, path), path).toBeNull();
  });

  test("sesi lama tanpa cookie akses: aturannya sama", async ({
    page,
    context,
  }) => {
    for (const [path, tujuan] of TUTUP) {
      await context.clearCookies({ name: "akses" });
      await page.goto(path);
      await expect(page).toHaveURL(new RegExp(`${tujuan}$`));
    }
  });
});

test.describe("admin", () => {
  test.use({ mock: { session: adminSession } });

  test("halaman admin terbuka", async ({ page }) => {
    expect(await dariProxy(page, "/admin/tokens")).toBeNull();
  });
});

test.describe("masa coba habis selagi aplikasi terbuka", () => {
  test.use({
    mock: { session: trialSession(1), progress: { level: "pre" } },
  });

  test("pindah ke /coba tanpa dimuat ulang", async ({ page, api }) => {
    await page.clock.install();
    await page.goto("/plan");
    await expect(page.getByText("Hari terakhir coba gratis")).toBeVisible();
    api.setSession(trialSession(0));
    await page.clock.fastForward("25:00:00");
    await expect(page).toHaveURL(/\/coba$/);
    expect(await dariProxy(page, "/plan")).toBe("/coba");
  });
});
