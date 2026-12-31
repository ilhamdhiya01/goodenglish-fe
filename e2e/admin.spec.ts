import type { Page } from "@playwright/test";

import { acceptConfirm } from "./support/app";
import { expect, test } from "./support/fixtures";
import { adminSession } from "./support/mock-api";

// Admin › Token akses after the redesign: tabs, status marks, creating a
// token (shown once, copyable) and every row action reaching the API.

test.use({ mock: { session: adminSession } });

const openTokens = async (page: Page) => {
  await page.goto("/admin/tokens");
  await expect(page.getByText("Budi").first()).toBeVisible();
};

// The ⋯ menu of a token row, by its owner's name.
const rowAction = async (page: Page, owner: string, item: string) => {
  const row = page.locator("tr", { hasText: owner });
  await row.getByRole("button", { name: "Aksi token" }).click();
  await page.getByRole("menuitem", { name: item }).click();
};

test("menu HP: tab yang aktif terlihat, akun di ⋯", async ({ page }) => {
  test.skip(page.viewportSize()!.width >= 700, "phones only");
  await page.goto("/admin/ai");
  await expect(page.getByRole("link", { name: "Tanya AI" })).toBeInViewport({
    ratio: 1,
  });
  await page.getByRole("button", { name: "Menu akun" }).click();
  await expect(page.getByRole("menuitem", { name: "Keluar" })).toBeVisible();
  await page.getByRole("menuitem", { name: "Tema" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("akses token diringkas, rinciannya dibuka saat diketuk", async ({
  page,
}) => {
  await openTokens(page);
  const row = page.locator("tr", { hasText: "Budi" });
  await expect(row.getByText("Tanya AI 20/hari")).toBeVisible();
  const rinci = row.getByText(/^Rencana, Kosakata/);
  await expect(rinci).toBeHidden();
  await row.getByText(/menu, 2 level/).click();
  await expect(rinci).toBeVisible();
});

test("tab admin dan status bertanda", async ({ page }) => {
  await openTokens(page);
  await expect(page.getByRole("link", { name: "Token akses" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  for (const s of ["Aktif", "Nonaktif", "Kedaluwarsa"])
    await expect(
      page.getByText(s, { exact: true }).filter({ visible: true }).first(),
    ).toBeVisible();
});

test("buat token: tampil sekali dan bisa disalin", async ({
  page,
  context,
  api,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await openTokens(page);
  await page.getByRole("button", { name: "+ Buat token" }).click();
  const dialog = page.getByRole("dialog", { name: "Token baru" });
  await dialog
    .getByRole("textbox", { name: /Nama \/ label pemilik/ })
    .fill("Rina");
  await dialog.getByRole("button", { name: "Buat token" }).click();
  await expect.poll(() => api.admin).toContain("POST /admin/tokens");
  // Shown in a popup that can't be closed by accident before copying.
  const notice = page.getByRole("dialog", { name: /^Token baru/ });
  await expect(notice.getByText("ge_e2e_baru_123456")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("alertdialog")).toContainText(
    "Tutup tanpa menyalin token?",
  );
  await page
    .getByRole("alertdialog")
    .getByRole("button", { name: "Batal" })
    .click();
  await expect(notice).toBeVisible();
  await notice.getByRole("button", { name: "Salin token" }).click();
  await expect(
    notice.getByRole("button", { name: "Tersalin ✓" }),
  ).toBeVisible();
  await notice.getByRole("button", { name: "Tutup" }).click();
  await expect(notice).toHaveCount(0);
});

// Actions that ask first (the app's confirm dialog).
const ASKS = new Set([
  "Nonaktifkan",
  "Reset perangkat",
  "Buat ulang token",
  "Lepas tautan Google",
  "Hapus",
]);

const ACTIONS: [string, string, string][] = [
  ["Budi", "Nonaktifkan", "POST /admin/tokens/t0/revoke"],
  ["Sari", "Aktifkan", "POST /admin/tokens/t1/activate"],
  ["Budi", "Reset perangkat", "DELETE /admin/tokens/t0/sessions"],
  ["Budi", "Buat ulang token", "POST /admin/tokens/t0/regenerate"],
  ["Sari", "Lepas tautan Google", "DELETE /admin/tokens/t1/google"],
  ["Kelas Sabtu", "Hapus", "DELETE /admin/tokens/t2"],
];

test("email Google tampil di baris token yang tertaut", async ({ page }) => {
  await openTokens(page);
  await expect(page.getByText("Google: sari@gmail.com")).toBeVisible();
  await expect(page.getByText(/^Google: /)).toHaveCount(1);
});

for (const [owner, item, call] of ACTIONS) {
  test(`aksi baris: ${item}`, async ({ page, api }) => {
    await openTokens(page);
    await rowAction(page, owner, item);
    if (ASKS.has(item)) await acceptConfirm(page);
    await expect.poll(() => api.admin).toContain(call);
  });
}

test("ubah token lewat modal", async ({ page, api }) => {
  await openTokens(page);
  await rowAction(page, "Budi", "Ubah");
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Simpan" }).click();
  await expect.poll(() => api.admin).toContain("PATCH /admin/tokens/t0");
});

test("lihat progres token", async ({ page }) => {
  await openTokens(page);
  await rowAction(page, "Budi", "Lihat progres");
  await expect(page.getByText("86").first()).toBeVisible();
});

test("lihat progres token: sesi dan menit main peran per minggu", async ({
  page,
}) => {
  await openTokens(page);
  await rowAction(page, "Budi", "Lihat progres");
  await expect(page.getByText("Main peran per minggu")).toBeVisible();
  // (The Progres charts above have week tables of their own.)
  const row = page
    .getByRole("table")
    .filter({ has: page.getByRole("columnheader", { name: "Sesi" }) })
    .locator("tr", { hasText: "16 Nov" });
  await expect(row.getByRole("cell").nth(1)).toHaveText("2");
  await expect(row.getByRole("cell").nth(2)).toHaveText("13");
});

test("form token: batas sesi main peran terpisah dari Tanya AI", async ({
  page,
  api,
}) => {
  await openTokens(page);
  await rowAction(page, "Budi", "Ubah");
  const dialog = page.getByRole("dialog");
  const limit = dialog.getByRole("spinbutton", {
    name: "Batas sesi main peran per hari",
  });
  // Budi's token doesn't have Main peran yet: no limit field until it's on.
  await expect(limit).toHaveCount(0);
  await dialog.getByRole("button", { name: "Main peran" }).click();
  await expect(limit).toHaveValue("3");
  await limit.fill("5");
  const patch = page.waitForRequest(
    (r) => r.method() === "PATCH" && r.url().includes("/admin/tokens/t0"),
  );
  await dialog.getByRole("button", { name: "Simpan" }).click();
  const body = (await patch).postDataJSON() as Record<string, unknown>;
  expect(body.roleplayDailyLimit).toBe(5);
  expect(body.menus).toContain("roleplay");
  await expect.poll(() => api.admin).toContain("PATCH /admin/tokens/t0");
});

test("form token: Ngobrol Live ikut paket Premium, dengan batas per hari", async ({
  page,
}) => {
  await openTokens(page);
  await rowAction(page, "Budi", "Ubah");
  const dialog = page.getByRole("dialog");
  const menu = dialog.getByRole("button", { name: "Ngobrol Live" });
  const batas = dialog.getByRole("spinbutton", {
    name: "Batas Ngobrol Live per hari",
  });
  await expect(batas).toHaveCount(0);
  await dialog.getByRole("button", { name: "Premium" }).click();
  await expect(menu).toHaveAttribute("aria-pressed", "true");
  await expect(batas).toHaveValue("2");
  await dialog.getByRole("button", { name: "Basic" }).click();
  await expect(menu).toHaveAttribute("aria-pressed", "false");
  await menu.click();
  await batas.fill("4");
  const patch = page.waitForRequest(
    (r) => r.method() === "PATCH" && r.url().includes("/admin/tokens/t0"),
  );
  await dialog.getByRole("button", { name: "Simpan" }).click();
  const body = (await patch).postDataJSON() as Record<string, unknown>;
  expect(body.ngobrolDailyLimit).toBe(4);
  expect(body.menus).toContain("ngobrol");
});

test.describe("coba gratis", () => {
  test.use({ mock: { session: adminSession, trialToken: true } });

  test("cari, lalu aktifkan paket di token yang sama", async ({
    page,
    api,
  }) => {
    await openTokens(page);
    await page.getByRole("searchbox", { name: "Cari token" }).fill("RANI@");
    const baris = page.locator("tbody tr");
    await expect(baris).toHaveCount(1);
    await expect(baris).toContainText("Coba gratis");
    // Berakhir 29 Desember pukul 00.00 WIB, jadi hari terakhirnya tanggal 28.
    await expect(baris).toContainText("28 Desember 2026");

    await rowAction(page, "Rani", "Aktifkan Basic");
    await expect(page.getByRole("alertdialog")).toContainText(
      "Aktifkan Basic untuk Rani Putri?",
    );
    await acceptConfirm(page, "Aktifkan Basic");
    await expect.poll(() => api.admin).toContain("PATCH /admin/tokens/t-coba");
    const isi = api.tokenPatch[0] as { menus: string[]; expiresAt: null };
    expect(isi.expiresAt).toBeNull();
    expect(isi.menus).toContain("scenario");
    expect(isi.menus).not.toContain("ai");
    expect(isi.menus).not.toContain("roleplay");
    await expect(page.getByText("Basic aktif untuk Rani Putri")).toBeVisible();

    await page.getByRole("searchbox", { name: "Cari token" }).fill("xyz");
    await expect(page.getByText("Tidak ada token yang cocok.")).toBeVisible();
  });

  test("token baru diisi sesuai paket", async ({ page }) => {
    await openTokens(page);
    await page.getByRole("button", { name: "+ Buat token" }).click();
    const dialog = page.getByRole("dialog", { name: "Token baru" });
    const premium = dialog.getByRole("button", { name: "Premium" });
    await expect(premium).toHaveAttribute("aria-pressed", "false");
    await premium.click();
    await expect(premium).toHaveAttribute("aria-pressed", "true");
    await expect(
      dialog.getByRole("spinbutton", { name: "Batas Tanya AI per hari" }),
    ).toHaveValue("25");
    await expect(
      dialog.getByRole("spinbutton", {
        name: "Batas sesi main peran per hari",
      }),
    ).toHaveValue("2");
    await dialog.getByRole("button", { name: "Basic" }).click();
    await expect(
      dialog.getByRole("spinbutton", { name: "Batas Tanya AI per hari" }),
    ).toHaveCount(0);
  });
});
