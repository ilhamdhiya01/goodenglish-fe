import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

import { SOAL } from "../components/features/tes-level/soal";
import { settled } from "./support/app";

// Tes level (/tes-level) terbuka tanpa token dan tidak memanggil backend.

const buka = async (page: Page) => {
  await page.goto("/tes-level");
  await expect(
    page.getByRole("heading", { level: 1, name: /sudah sampai mana/ }),
  ).toBeVisible();
  // Tombolnya baru bekerja setelah React siap.
  await expect(async () => {
    await page.getByRole("button", { name: "Mulai tes" }).first().click();
    await expect(page.getByText("Soal 1 dari 20")).toBeVisible({
      timeout: 500,
    });
  }).toPass();
};

/** Soal yang sedang tampil, dicari dari pilihannya. */
const soalKini = async (page: Page) => {
  const pilihan = await page.locator(".opsi label").allTextContents();
  return SOAL.find((s) => s.pilihan.every((p) => pilihan.includes(p)))!;
};

const jawab = async (page: Page, n: number, ke = 0) => {
  await expect(page.getByText(new RegExp(`^Soal ${n} dari 20`))).toBeVisible();
  const s = await soalKini(page);
  await page.getByRole("radio", { name: s.pilihan[ke], exact: true }).check();
  await page.getByRole("button", { name: "Lanjut", exact: true }).click();
  return s;
};

const rapi = async (page: Page) => {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    ),
  ).toBeLessThanOrEqual(0);
  await settled(page);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
};

test("tanpa token: 20 soal sampai hasil, tanpa mengirim apa pun", async ({
  page,
}) => {
  const kirim: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("/api/") || r.method() !== "GET")
      kirim.push(`${r.method()} ${r.url()}`);
  });
  await buka(page);
  for (let n = 1; n <= 20; n++) await jawab(page, n);
  await expect(
    page.getByRole("heading", { level: 1, name: /B2–C1/ }),
  ).toBeVisible();
  await expect(page.getByText("belum dites")).toHaveCount(2);
  await expect(page.getByText("Kamu benar 20 dari 20.")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Coba gratis dengan akun Google" }),
  ).toBeVisible();
  await rapi(page);
  expect(kirim).toEqual([]);
});

test("ditinggal di tengah: bisa dilanjutkan setelah halamannya dibuka lagi", async ({
  page,
}) => {
  await buka(page);
  await rapi(page);
  for (let n = 1; n <= 3; n++) await jawab(page, n, n % 2);
  await page.getByRole("button", { name: "Keluar dari tes" }).click();
  await expect(
    page.getByRole("dialog", { name: "Berhenti dulu?" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await page.reload();
  await expect(
    page.getByText("Terakhir kamu berhenti di soal 4."),
  ).toBeVisible();
  await rapi(page);
  await page
    .getByRole("button", { name: "Lanjut dari soal 4" })
    .first()
    .click();
  await expect(page.getByText("Soal 4 dari 20")).toBeVisible();
});

test("suaranya gagal dimuat: bisa dicoba lagi atau diganti bacaan", async ({
  page,
}) => {
  await page.route("**/landing/tes-level/*.mp3", (r) => r.abort());
  await buka(page);
  await jawab(page, 1);
  await jawab(page, 2);
  await expect(page.getByText(/Suaranya nggak bisa diputar/)).toBeVisible();
  await rapi(page);
  await page.unroute("**/landing/tes-level/*.mp3");
  await page.getByRole("button", { name: "Coba lagi" }).click();
  await expect(page.getByText("Dengarkan…")).toBeVisible();

  await page.reload();
  await page.route("**/landing/tes-level/*.mp3", (r) => r.abort());
  await page
    .getByRole("button", { name: "Lanjut dari soal 3" })
    .first()
    .click();
  await page.getByRole("button", { name: "Ganti dengan soal bacaan" }).click();
  await expect(
    page.getByText("Oke, soal suaranya diganti bacaan semua."),
  ).toBeVisible();
  expect((await soalKini(page)).bagian).toBe("r");
});

test("cukup dengan keyboard", async ({ page }) => {
  await buka(page);
  // Fokusnya di kertas soal, jadi Tab pertama langsung ke pilihannya.
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("radio").nth(1)).toBeChecked();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Soal 2 dari 20")).toBeVisible();
});

test("terbuka juga untuk yang sudah masuk, dan ditautkan dari landing", async ({
  page,
  context,
}) => {
  await page.route("**/landing/events", (r) => r.fulfill({ status: 204 }));
  await page.goto("/");
  const tautan = page.locator('a[href="/tes-level"]');
  await expect(tautan).toHaveCount(3);
  await tautan.first().click();
  await expect(page).toHaveURL(/\/tes-level$/);
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);

  await context.addCookies([
    { name: "session", value: "e2e", domain: "localhost", path: "/" },
  ]);
  await page.goto("/tes-level");
  await expect(page).toHaveURL(/\/tes-level$/);
  await expect(page.getByRole("button", { name: "Mulai tes" })).toHaveCount(2);
});
