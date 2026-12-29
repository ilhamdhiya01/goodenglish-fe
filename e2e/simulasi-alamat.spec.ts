import type { Page } from "@playwright/test";

import { openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import {
  banner,
  judul,
  mulaiPerBagian,
  sisa,
  tombol,
} from "./support/simulasi";

// Alamat tiap tes di menu Simulasi yang asli (useLayar.ts). TOEFL ITP sudah
// punya tujuan dan satu hasil; tes lain belum pernah dibuka.

const ITP = "/simulasi/toefl-itp";

test.use({
  mock: {
    progress: {
      level: "pre",
      simulasi: {
        hasil: [
          {
            id: "itp-1:structure:1",
            tes: "itp",
            set: "itp-1",
            mode: "structure",
            mulai: 1,
            selesai: 2,
            jawaban: {},
            benar: { structure: 9 },
          },
        ],
        tujuan: { itp: { id: "bumn", isi: null, diubah: 1 } },
      },
    },
  },
});

const di = (page: Page, alamat: string) =>
  expect.poll(() => new URL(page.url()).pathname).toBe(alamat);

const bukaHasil = async (page: Page) => {
  await tombol(page, /^Set 1/).click();
  await tombol(page, /^Per bagian/).click();
  await page
    .getByRole("group", { name: "Bagian yang dikerjakan" })
    .getByRole("button", { name: /^Structure/ })
    .click();
  await tombol(page, /^Lihat hasil/).click();
  await expect(tombol(page, "Lihat pembahasan")).toBeVisible();
};

for (const [alamat, nama] of [
  ["toeic", "TOEIC"],
  ["ielts", "IELTS"],
  ["toefl-ibt", "TOEFL iBT"],
])
  test(`tautan ${nama} membuka tujuannya, lalu setnya`, async ({ page }) => {
    await openApp(page, `/simulasi/${alamat}`);
    await expect(judul(page, `${nama} untuk apa?`)).toBeVisible();
    await tombol(page, /^Latihan saja/).click();
    await tombol(page, "Pakai tujuan ini").click();
    await expect(judul(page, "Pilih set")).toBeVisible();
    await di(page, `/simulasi/${alamat}`);
  });

test("tautan ke tes yang punya tujuan membuka setnya; alamat salah ke daftar", async ({
  page,
}) => {
  await openApp(page, ITP);
  await expect(judul(page, "Pilih set")).toBeVisible();
  await openApp(page, "/simulasi/tidak-ada");
  await expect(tombol(page, /^TOEFL ITP/)).toBeVisible();
  await di(page, "/simulasi");
});

test("reload tetap di layarnya, kembali dan maju mengikuti alamat", async ({
  page,
}) => {
  await openApp(page, "/simulasi");
  await tombol(page, /^TOEFL ITP/).click();
  await di(page, ITP);
  await page.reload();
  await expect(judul(page, "Pilih set")).toBeVisible();
  await bukaHasil(page);
  await page.reload();
  await expect(tombol(page, "Lihat pembahasan")).toBeVisible();
  await tombol(page, "Lihat pembahasan").click();
  await expect(tombol(page, "Lihat pembahasan")).toHaveCount(0);
  await page.goBack();
  await expect(tombol(page, "Lihat pembahasan")).toBeVisible();
  await page.goBack();
  await expect(judul(page, "Pilih set")).toBeVisible();
  await di(page, ITP);
  await page.goBack();
  await expect(tombol(page, /^TOEFL ITP/)).toBeVisible();
  await di(page, "/simulasi");
  await page.goForward();
  await expect(judul(page, "Pilih set")).toBeVisible();
  await di(page, ITP);
});

test("ujian tidak punya alamat: reload ke daftar tes, kembali bertanya dulu", async ({
  page,
}) => {
  await openApp(page, ITP);
  await mulaiPerBagian(page, 1, "Structure");
  await expect(page.getByRole("timer", { name: "Time left" })).toBeVisible();
  await di(page, "/simulasi");
  await page.goBack();
  await expect(page.getByText("Keluar dari simulasi?")).toBeVisible();
  await tombol(page, "Lanjut mengerjakan").click();
  await di(page, "/simulasi");
  const sebelum = await sisa(page);
  await page.reload();
  await banner(page).getByRole("button", { name: "Lanjutkan" }).click();
  expect(await sisa(page)).toBeLessThanOrEqual(sebelum);
  await di(page, "/simulasi");
});

test.describe("ujian berjalan ikut akunnya", () => {
  // Server tiruan yang mengingat isinya. Perangkat lain = browser yang kosong.
  test.use({
    mock: {
      versionedProgress: true,
      progress: {
        level: "pre",
        simulasi: {
          hasil: [],
          tujuan: { itp: { id: "bumn", isi: null, diubah: 1 } },
        },
      },
    },
  });
  const terkirim = (api: { server: Record<string, { data: unknown }> }) =>
    api.server.simulasi_ujian?.data as
      | { dibuat: number; bagian: { structure?: { jawaban: object } } }
      | undefined;

  test("dilanjutkan di perangkat lain, dengan jawaban dan waktunya", async ({
    page,
    api,
  }) => {
    await openApp(page, ITP);
    await mulaiPerBagian(page, 1, "Structure");
    const soal = (no: number) =>
      page.getByRole("group", { name: `Question ${no}`, exact: true });
    await soal(1).getByRole("button").nth(1).click();
    await expect
      .poll(() => terkirim(api)?.bagian.structure?.jawaban)
      .toEqual({ 1: 1 });
    const sebelum = await sisa(page);

    await page.evaluate(() => localStorage.clear());
    await openApp(page, "/simulasi");
    await expect(banner(page)).toContainText("Structure masih berjalan");
    await banner(page).getByRole("button", { name: "Lanjutkan" }).click();
    expect(await sisa(page)).toBeLessThanOrEqual(sebelum);
    // Dibuka di soal pertama yang belum dijawab.
    await expect(soal(2)).toBeVisible();
  });

  test("selesai di perangkat lain: layar ujian di sini ikut tertutup", async ({
    page,
    api,
  }) => {
    await openApp(page, ITP);
    await mulaiPerBagian(page, 1, "Structure");
    await expect.poll(() => terkirim(api)?.bagian.structure).toBeTruthy();
    await expect(page.getByRole("timer", { name: "Time left" })).toBeVisible();
    const { dibuat } = terkirim(api)!;
    api.server.simulasi_ujian = {
      data: { dibuat, dihapus: true },
      version: 9_000,
    };
    // Tabnya dibuka lagi: AppShell mengambil progres terbaru.
    await page.evaluate(() =>
      document.dispatchEvent(new Event("visibilitychange")),
    );
    await expect(tombol(page, /^TOEFL ITP/)).toBeVisible();
    await expect(banner(page)).toHaveCount(0);
  });
});

test("menu lain lalu kembali membuka layar terakhir", async ({
  page,
}, info) => {
  test.skip(
    info.project.name === "mobile",
    "Di HP menunya hanya ada di daftar tes",
  );
  await openApp(page, "/simulasi");
  await tombol(page, /^TOEFL ITP/).click();
  await bukaHasil(page);
  await page
    .getByRole("navigation", { name: "Menu utama" })
    .getByRole("link", { name: "Rencana" })
    .click();
  await di(page, "/plan");
  await page.goBack();
  await expect(tombol(page, "Lihat pembahasan")).toBeVisible();
  await di(page, ITP);
});

test("tab dan menu Simulasi tes, di desktop", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "Tab hanya ada mulai 700 px");
  const tab = page
    .getByRole("navigation", { name: "Tab halaman" })
    .getByRole("link", { name: "Simulasi tes" });
  const menu = (nama: string) =>
    page
      .getByRole("navigation", { name: "Menu utama" })
      .getByRole("link", { name: nama });
  await openApp(page, "/simulasi");
  await tombol(page, /^TOEFL ITP/).click();
  await expect(tab).toHaveAttribute("href", ITP);
  await bukaHasil(page);
  await tab.click();
  await expect(judul(page, "Pilih set")).toBeVisible();
  await menu("Rencana").click();
  await di(page, "/plan");
  await tab.click();
  await expect(judul(page, "Pilih set")).toBeVisible();
  await menu("Simulasi tes").click();
  await expect(tombol(page, /^TOEFL ITP/)).toBeVisible();
  await di(page, "/simulasi");
});

test("kotak cari di bar atas tidak bergeser saat jejaknya memanjang", async ({
  page,
}, info) => {
  test.skip(info.project.name === "mobile", "Bar atas ini mulai 700 px");
  const bar = page.locator("header").first();
  const kotak = async () => {
    const b = await bar.getByRole("combobox").boundingBox();
    return { x: Math.round(b!.x), lebar: Math.round(b!.width) };
  };
  for (const width of [1100, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    await openApp(page, "/simulasi");
    await expect(tombol(page, /^TOEFL ITP/)).toBeVisible();
    const awal = await kotak();
    await tombol(page, /^TOEFL ITP/).click();
    await bukaHasil(page);
    await tombol(page, "Lihat pembahasan").click();
    const jejak = bar.getByRole("navigation", { name: "Jejak halaman" });
    await expect(jejak).toContainText("Pembahasan");
    expect(await kotak(), `lebar ${width}`).toEqual(awal);
    const akhir = await jejak
      .getByText("Pembahasan")
      .evaluate((e) => e.getBoundingClientRect().right);
    expect(akhir, `lebar ${width}`).toBeLessThanOrEqual(awal.x);
    await jejak.getByRole("button", { name: "TOEFL ITP" }).click();
    await expect(judul(page, "Pilih set")).toBeVisible();
    await jejak.getByRole("button", { name: "Simulasi tes" }).click();
    await di(page, "/simulasi");
  }
});
