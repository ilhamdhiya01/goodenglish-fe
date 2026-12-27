import AxeBuilder from "@axe-core/playwright";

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

const HASIL = { words: 18, talks: 3, corrections: 0 };

test.describe("masa coba habis", () => {
  test.use({
    mock: { session: trialSession(0), progress: AKTIF, trial: HASIL },
  });

  test("halaman lain tidak sempat dikirim", async ({ page, context }) => {
    for (const path of ["/", "/progress", "/plan", "/admin/tokens"]) {
      const res = await page.request.get(path, { maxRedirects: 0 });
      expect(res.status()).toBe(307);
      expect(res.headers().location).toMatch(/\/coba$/);
    }
    // Yang masuk sebelum ada cookie `akses`: dialihkan setelah sesinya dimuat.
    await context.clearCookies({ name: "akses" });
    await page.goto("/progress");
    await expect(page).toHaveURL(/\/coba$/);
    const res = await page.request.get("/progress", { maxRedirects: 0 });
    expect(res.status()).toBe(307);
  });

  test("semua menu berakhir di layar pilih paket", async ({ page }) => {
    await page.goto("/vocab");
    await expect(page).toHaveURL(/\/coba$/);
    await expect(
      page.getByRole("heading", { name: "Masa cobamu sudah selesai." }),
    ).toBeVisible();
    const struk = page.getByRole("region", { name: "Struk belajar" });
    await expect(struk).toContainText("Kata baru 18");
    await expect(struk).toContainText("Total bayar Rp0");
    // Yang nol tidak ditulis.
    await expect(struk).not.toContainText("Kalimat dibetulkan");
    const pesan = new URL(
      (await page
        .getByRole("link", { name: "Beli Premium lewat WhatsApp" })
        .getAttribute("href"))!,
    ).searchParams.get("text");
    expect(pesan).toBe(
      "Halo Admin, aku mau lanjut GoodEnglish Premium yang Rp55 ribu.\n" +
        "Email Google-ku: rani@example.com\nNamaku: Rani Putri",
    );
    const lebar = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(lebar).toBeLessThanOrEqual(0);
  });

  test("cek paket: belum aktif, lalu aktif", async ({ page, api }) => {
    await page.goto("/coba");
    const cek = page.getByRole("button", { name: "Sudah bayar? Cek paketku" });
    await cek.click();
    await expect(page.getByRole("status")).toContainText(
      "Paketmu belum aktif.",
    );
    // Admin mengaktifkan paketnya: token yang sama, tanpa masa coba.
    api.setSession({ ...trialSession(3), expiresAt: null, trial: null });
    await cek.click();
    await expect(page).toHaveURL(/\/plan$/);
    await expect(page.getByText("Paketmu sudah aktif.")).toBeVisible();
    await expect(page.getByText("Coba gratis, sisa")).toHaveCount(0);
  });

  // Suasananya mengikuti jam perangkat; warnanya harus terbaca di semuanya.
  for (const [jam, waktu] of [
    [8, "pagi"],
    [13, "siang"],
    [16, "sore"],
    [20, "malam"],
  ] as const)
    test(`${waktu}: suasana dan axe`, async ({ page }) => {
      const kini = new Date();
      kini.setHours(jam, 0, 0, 0);
      await page.clock.setFixedTime(kini);
      await page.goto("/coba");
      await expect(page.getByText(`Selamat ${waktu}, Rani.`)).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(
        violations.flatMap((v) =>
          v.nodes.map(
            (n) => `${v.id} ${n.target.join(" ")}: ${n.failureSummary}`,
          ),
        ),
      ).toEqual([]);
    });

  test("keluar", async ({ page }) => {
    await page.goto("/coba");
    await page.getByRole("button", { name: "Keluar" }).click();
    await expect(page).toHaveURL(/\/access/);
  });
});

test.describe("belum sempat belajar", () => {
  test.use({ mock: { session: trialSession(0) } });

  test("tanpa angka nol", async ({ page }) => {
    await page.goto("/coba");
    await expect(page.getByText("Masih menunggumu")).toBeVisible();
    await expect(page.getByText("Pesan kopi ke AI")).toBeVisible();
    await expect(page.getByText("Kata baru")).toHaveCount(0);
  });
});

test.describe("lihat paket selagi masa coba", () => {
  test.use({
    mock: { session: trialSession(2), progress: AKTIF, trial: HASIL },
  });

  test("dari bilah ke paket, dan bisa kembali", async ({ page }) => {
    await page.goto("/plan");
    await page.getByRole("link", { name: "Lihat paket" }).click();
    await expect(
      page.getByRole("heading", { name: "Masa cobamu masih jalan." }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Kembali" }).click();
    await expect(page).toHaveURL(/\/plan$/);
  });
});
