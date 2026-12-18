import { expect, test } from "./support/fixtures";

// The token screen: every refusal the backend can give has its own pop-up
// (Jalak's face for the case), an offline device is told before trying, and an empty
// field can't be sent.

test.use({ mock: { session: null } });

const ERRORS: [string, RegExp, string, string][] = [
  [
    "ge_salah",
    /mungkin ada karakter yang terlewat/,
    "berpikir",
    "Periksa lagi",
  ],
  ["ge_revoked", /sudah dinonaktifkan/, "sedih", "Mengerti"],
  ["ge_expired", /Hubungi admin untuk memperpanjangnya/, "sedih", "Mengerti"],
  ["ge_devices", /jumlah perangkat maksimal/, "biasa", "Mengerti"],
];

test("kolom kosong: Masuk nonaktif", async ({ page }) => {
  await page.goto("/access");
  await expect(page.getByRole("button", { name: "Masuk" })).toBeDisabled();
});

for (const [token, msg, mood, ok] of ERRORS) {
  test(`pesan error untuk ${token}`, async ({ page }) => {
    await page.goto("/access");
    const field = page.getByRole("textbox", { name: "Token akses" });
    await field.fill(token);
    await page.getByRole("button", { name: "Masuk" }).click();
    const pop = page.getByRole("alertdialog");
    await expect(pop.getByText(msg)).toBeVisible();
    await expect(pop.locator(`[data-jalak="${mood}"]`)).toBeVisible();
    await expect(page).toHaveURL(/\/access/);
    await pop.getByRole("button", { name: ok }).click();
    await expect(pop).toHaveCount(0);
    await expect(field).toBeFocused();
  });
}

test("offline: diberi tahu sebelum mencoba", async ({ page, context }) => {
  await page.goto("/access");
  await context.setOffline(true);
  await expect(page.getByText(/Tidak bisa terhubung ke server/)).toBeVisible();
  await context.setOffline(false);
  await expect(page.getByText(/Tidak bisa terhubung ke server/)).toHaveCount(0);
});

test("token benar masuk, kembali ke halaman asal", async ({ page }) => {
  await page.goto("/review");
  await expect(page).toHaveURL(/\/access\?callbackUrl=%2Freview/);
  await page.getByRole("textbox", { name: "Token akses" }).fill("ge_e2e");
  await page.getByRole("button", { name: "Masuk" }).click();
  await expect(page).toHaveURL(/\/review$/);
});

// "Masuk dengan Google": the button only when the backend has it on; the
// backend sends the learner back with ?google=<result>.
test("tombol Google tersembunyi bila fitur mati", async ({ page }) => {
  await page.goto("/access");
  await expect(
    page.getByRole("textbox", { name: "Token akses" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Masuk dengan Google" }),
  ).toHaveCount(0);
});

test.describe("Google aktif", () => {
  test.use({ mock: { session: null, google: true } });

  test("tombol menuju Google membawa halaman asal", async ({ page }) => {
    await page.goto("/access?callbackUrl=%2Freview");
    await page.route("**/auth/google/start**", (r) =>
      r.fulfill({ body: "google" }),
    );
    await page.getByRole("button", { name: "Masuk dengan Google" }).click();
    await expect(page).toHaveURL(/\/auth\/google\/start\?cb=%2Freview$/);
  });

  for (const [code, msg] of [
    ["google_not_linked", /tautkan akun Google di menu akun/],
    ["google_failed", /atau masuk dengan token/],
    ["device_limit", /jumlah perangkat maksimal/],
  ] as const) {
    test(`kembali dari Google: ${code}`, async ({ page }) => {
      await page.goto(`/access?google=${code}`);
      const pop = page.getByRole("alertdialog");
      await expect(pop.getByText(msg)).toBeVisible();
      await pop.getByRole("button", { name: "Mengerti" }).click();
      await expect(page).not.toHaveURL(/google=/);
    });
  }

  test("dibatalkan: tanpa pop-up", async ({ page }) => {
    await page.goto("/access?google=google_cancelled");
    await expect(
      page.getByRole("button", { name: "Masuk dengan Google" }),
    ).toBeVisible();
    await expect(page.getByRole("alertdialog")).toHaveCount(0);
  });
});

test.describe("sudah masuk lewat Google", () => {
  test.use({ mock: {} });

  test("google=ok masuk ke halaman asal", async ({ page }) => {
    await page.goto("/access?google=ok&callbackUrl=%2Freview");
    await expect(page).toHaveURL(/\/review$/);
  });
});
