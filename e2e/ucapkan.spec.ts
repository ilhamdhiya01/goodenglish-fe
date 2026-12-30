import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

import { openApp, settled } from "./support/app";
import { expect, test } from "./support/fixtures";
import { adminSession, fullSession } from "./support/mock-api";

// Pelafalan › Ucapkan: Chromium's fake microphone is really recorded and sent
// to /stt/compare (mocked). For admins only for now.

test.use({
  permissions: ["microphone"],
  launchOptions: {
    args: [
      "--use-fake-ui-for-media-stream",
      "--use-fake-device-for-media-stream",
    ],
  },
});

const HALAMAN = "/pronunciation?bagian=ucapkan";
const tombol = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name });
const kabar = (page: Page) => page.locator("main").getByRole("status");

const periksa = async (page: Page, nama: string) => {
  // Suara tidak ada di tes, jadi "Dengar bedanya" memunculkan kabar gagal
  // sebentar. Kabar itu bukan bagian latihan ini.
  await expect(page.getByText("Suara gagal dimuat")).toHaveCount(0, {
    timeout: 15_000,
  });
  await settled(page);
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  expect(
    violations.map((v) => `${v.id}: ${v.nodes[0].html.slice(0, 160)}`),
    nama,
  ).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    ),
    `${nama} melebar`,
  ).toBeLessThanOrEqual(0);
};

const mulai = async (page: Page) => {
  await openApp(page, HALAMAN);
  await tombol(page, "Mulai, 6 kata").click();
  await tombol(page, "Aku mau coba").click();
};
const ucapkan = async (page: Page, nama = "Bicara") => {
  await tombol(page, nama).click();
  await expect(kabar(page)).toHaveText("Ayo, Gegi mendengarkan.");
  await tombol(page, "Selesai").click();
};

test.describe("admin", () => {
  test.use({
    mock: {
      session: adminSession,
      ucapan: ["ketukar", "pas", "samar", "stt_no_speech", "ketukar"],
    },
  });

  test("satu latihan penuh: ketukar, pas, belum jelas, tidak ada suara, ulangi", async ({
    page,
    api,
  }) => {
    await openApp(page, HALAMAN);
    await periksa(page, "pembuka");
    await tombol(page, /^s dan sh/).click();
    await expect(
      page.getByText("Mau cari kerang, malah disangka jualan."),
    ).toBeVisible();
    await tombol(page, "Mulai, 6 kata").click();
    await expect(page.getByText(/langsung dihapus/)).toBeVisible();
    await periksa(page, "dengar dulu");
    await tombol(page, "Aku mau coba").click();
    await periksa(page, "siap");

    await ucapkan(page);
    await expect(kabar(page)).toHaveText(/^Yang kedengaran malah/);
    await periksa(page, "ketukar");
    const [kata, mirip] = api.compared[0];
    await expect(page.locator("[data-gambar]")).toHaveAttribute(
      "data-gambar",
      mirip,
    );
    await tombol(page, "Dengar bedanya").click();
    await expect
      .poll(() =>
        page.evaluate(
          () => (window as unknown as { __spoken: string[] }).__spoken,
        ),
      )
      .toEqual([kata, mirip]);

    await ucapkan(page, "Coba lagi");
    await expect(kabar(page)).toHaveText("Pas, kedengaran jelas.");
    await expect(page.locator("[data-gambar]")).toHaveAttribute(
      "data-gambar",
      kata,
    );
    await periksa(page, "pas");
    await tombol(page, "Lanjut").click();

    await ucapkan(page);
    await expect(kabar(page)).toHaveText("Katanya belum jelas.");
    await periksa(page, "belum jelas");
    await tombol(page, "Lewati").click();

    await ucapkan(page);
    await expect(kabar(page)).toHaveText("Suaramu belum kedengaran.");
    await tombol(page, "Lewati").click();

    await ucapkan(page);
    await expect(kabar(page)).toHaveText(/^Yang kedengaran malah/);
    await tombol(page, "Menurutku sudah benar").click();

    for (const terakhir of [false, true]) {
      await ucapkan(page);
      await tombol(page, terakhir ? "Lihat hasil" : "Lanjut").click();
    }
    await expect(
      page.getByRole("heading", { name: "Nggak ada yang ketukar" }),
    ).toBeVisible();
    await expect(
      page.getByRole("listitem").getByText("Belum jelas"),
    ).toBeVisible();
    await expect(
      page.getByRole("listitem").getByText("Menurutmu sudah benar"),
    ).toBeVisible();
    await periksa(page, "hasil");
    await tombol(page, "Pilih bunyi lain").click();
    await expect(tombol(page, "Mulai, 6 kata")).toBeVisible();
  });

  test("dengan keyboard saja", async ({ page }) => {
    await openApp(page, HALAMAN);
    await tombol(page, "Mulai, 6 kata").focus();
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("heading", { name: "Dengar dulu bedanya" }),
    ).toBeFocused();
    await tombol(page, "Aku mau coba").focus();
    await page.keyboard.press("Enter");
    // Dari sini fokusnya selalu di tombol utama.
    await expect(tombol(page, "Bicara")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(tombol(page, "Selesai")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(tombol(page, "Coba lagi")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(tombol(page, "Selesai")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(tombol(page, "Lanjut")).toBeFocused();
  });

  test("mikrofon ditolak: caranya, dan jalan ke Bunyi mirip", async ({
    page,
    api,
  }) => {
    await page.addInitScript(() => {
      navigator.mediaDevices.getUserMedia = () =>
        Promise.reject(new DOMException("", "NotAllowedError"));
    });
    await mulai(page);
    await tombol(page, "Bicara").click();
    await expect(kabar(page)).toHaveText("Mikrofonnya belum diizinkan.");
    await periksa(page, "mikrofon ditolak");
    expect(api.compared).toEqual([]);
    await tombol(page, "Buka Bunyi mirip").click();
    await expect(page.getByText("Kata mana yang kamu dengar?")).toBeVisible();
  });
});

test.describe("pelajar", () => {
  test.use({ mock: { session: fullSession } });

  test("bagiannya belum tampil, juga lewat alamatnya", async ({ page }) => {
    await openApp(page, HALAMAN);
    await expect(
      page.getByText("Bunyi sulit").filter({ visible: true }),
    ).toHaveCount(1);
    await expect(page.getByText("Ucapkan", { exact: true })).toHaveCount(0);
    await expect(tombol(page, "Mulai, 6 kata")).toHaveCount(0);
  });
});
