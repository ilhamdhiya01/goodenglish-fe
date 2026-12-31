import AxeBuilder from "@axe-core/playwright";

import { acceptConfirm, openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import { adminSession, fullSession } from "./support/mock-api";

// "Kirim pesan": the admin writes one, a learner gets it as Gegi's bubble.

test.describe("admin", () => {
  // The late-hour warning follows the admin's own clock.
  test.use({ mock: { session: adminSession }, timezoneId: "Asia/Jakarta" });

  test("tulis, lihat contohnya, kirim, lalu hapus balonnya", async ({
    page,
    api,
  }) => {
    // 10.00 WIB: no late-hour warning.
    await page.clock.setFixedTime(new Date("2027-01-01T03:00:00Z"));
    await page.goto("/admin/pesan");
    const kirim = page.getByRole("button", { name: "Kirim pesan" });
    await expect(kirim).toBeDisabled();
    await expect(page.getByText("2 perangkat")).toBeVisible();
    await expect(page.getByText("2 orang")).toBeVisible();
    await expect(page.getByText(/Sekarang sudah malam/)).toHaveCount(0);

    await page.getByLabel("Judul").fill("Halo <b>semua</b>");
    await page.getByLabel("Isi pesan").fill("  ");
    await expect(kirim).toBeDisabled();
    await page.getByLabel("Isi pesan").fill("Ada materi baru.");
    await expect(page.getByText("17/50")).toBeVisible();
    await page.getByLabel("Kalau diketuk, buka").selectOption("ngobrol");
    const contoh = page.getByRole("region", { name: "Contoh tampilan" });
    await expect(contoh.getByText("Halo <b>semua</b>")).toHaveCount(2);
    await expect(contoh.getByText("Buka Ngobrol")).toBeVisible();

    // Nothing goes out before "Kirim" in the dialog.
    await kirim.click();
    const dialog = page.getByRole("alertdialog");
    await expect(dialog).toContainText("Kirim ke semua pelajar?");
    await expect(dialog).toContainText("2 perangkat dan balon Gegi ke 2 orang");
    await dialog.getByRole("button", { name: "Batal" }).click();
    expect(api.kabar).toEqual([]);
    await kirim.click();
    await acceptConfirm(page, "Kirim");
    await expect(page.getByText("Pesan terkirim")).toBeVisible();
    expect(api.kabar).toEqual([
      {
        call: "POST /admin/kabar",
        body: {
          title: "Halo <b>semua</b>",
          body: "Ada materi baru.",
          target: "ngobrol",
          to: null,
        },
      },
    ]);
    await expect(page.getByLabel("Judul")).toHaveValue("");

    const riwayat = page.getByRole("list", { name: "Sudah dikirim" });
    await expect(riwayat.getByRole("listitem")).toHaveCount(2);
    const lama = riwayat.getByRole("listitem").nth(1);
    await expect(lama).toContainText("2 terkirim, 1 gagal");
    await expect(lama).toContainText("dilihat 4 dari 5 orang");
    await lama.getByRole("button", { name: "Hapus balon" }).click();
    await acceptConfirm(page, "Hapus balon");
    await expect(lama).toContainText("Balon sudah dihapus.");
    expect(api.kabar[1].call).toBe("DELETE /admin/kabar/k1");
  });

  test("satu orang, dan peringatan malam", async ({ page, api }) => {
    await page.clock.setFixedTime(new Date("2027-01-01T15:00:00Z"));
    await page.goto("/admin/pesan");
    await expect(page.getByText(/Sekarang sudah malam/)).toBeVisible();
    // Sari allows no notifications: only the bubble, so nothing rings.
    await page.getByLabel("Kirim ke").selectOption({ label: "Sari" });
    await expect(page.getByText("Sari belum mengizinkan notif.")).toBeVisible();
    await expect(page.getByText(/Sekarang sudah malam/)).toHaveCount(0);
    await page.getByLabel("Judul").fill("Hai");
    await page.getByLabel("Isi pesan").fill("Apa kabar?");
    await page.getByRole("button", { name: "Kirim pesan" }).click();
    await expect(page.getByRole("alertdialog")).toContainText(
      "Hanya balon Gegi",
    );
    await acceptConfirm(page, "Kirim");
    await expect.poll(() => api.kabar.length).toBe(1);
    expect(api.kabar[0].body).toMatchObject({ to: "t1", target: "plan" });
  });
});

test.describe("pelajar", () => {
  const kabar = {
    id: "k1",
    title: "Ngobrol sudah dibuka",
    body: "Coba 5 menit dengan Gegi.",
    target: "review",
  };
  test.use({ mock: { kabar } });
  const DILIHAT = { call: "PUT /me/kabar/k1", body: { closed: false } };
  const DITUTUP = { call: "PUT /me/kabar/k1", body: { closed: true } };

  test("balonnya menggantikan sapaan, sampai ditutup", async ({
    page,
    api,
  }) => {
    await openApp(page, "/plan");
    await expect(page.getByText(kabar.title)).toBeVisible();
    await expect.poll(() => api.kabar).toEqual([DILIHAT]);
    const { violations } = await new AxeBuilder({ page })
      .include("main [role=status]")
      .analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
    await page.getByRole("button", { name: "Tutup pesan" }).click();
    await expect(page.getByText(kabar.title)).toHaveCount(0);
    await expect.poll(() => api.kabar).toEqual([DILIHAT, DITUTUP]);
  });

  test("sapaan menunggu jawaban server, tidak muncul sekejap dulu", async ({
    page,
  }) => {
    let jawab = () => {};
    const tahan = new Promise<void>((r) => (jawab = r));
    await page.route("**/me/kabar", async (route) => {
      await tahan;
      await route.fallback();
    });
    await openApp(page, "/plan");
    await expect(
      page.getByRole("tablist", { name: "Bagian Rencana" }),
    ).toBeVisible();
    await page.waitForTimeout(500);
    await expect(page.locator("main [role=status]")).toHaveCount(0);
    jawab();
    await expect(page.getByText(kabar.title)).toBeVisible();
  });

  test("tombolnya membuka halaman tujuan dan menutup balon", async ({
    page,
    api,
  }) => {
    await openApp(page, "/plan");
    await page.getByRole("button", { name: "Buka Ulang" }).click();
    await expect(page).toHaveURL(/\/review$/);
    await expect.poll(() => api.kabar).toContainEqual(DITUTUP);
  });

  test.describe("tanpa menu tujuannya", () => {
    test.use({
      mock: {
        kabar,
        session: {
          ...fullSession,
          menus: fullSession.menus.filter((m) => m !== "review"),
        },
      },
    });
    test("tanpa tombol", async ({ page }) => {
      await openApp(page, "/plan");
      await expect(page.getByText(kabar.title)).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Buka Ulang" }),
      ).toHaveCount(0);
    });
  });
});
