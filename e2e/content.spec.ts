import type { Page } from "@playwright/test";

import { errorsPart, openApp, pickPronSection } from "./support/app";
import { expect, test } from "./support/fixtures";
import { spoken } from "./support/mock-api";

// Skenario, Kesalahan umum, Pelafalan, Cheat sheet after the redesign:
// everything that could be spoken still speaks, and the controls still work.

const isPhone = (page: Page) => page.viewportSize()!.width < 700;

test.describe("skenario", () => {
  test("pilih skenario lain, putar semua, ucapkan satu baris", async ({
    page,
  }) => {
    await openApp(page, "/scenario");
    // Phone (mock HP): the title is the button that opens the list.
    const title = isPhone(page)
      ? page.getByRole("button", { name: /^Skenario [AB][12] · / })
      : page.locator("span.text-xl").first();
    const before = await title.textContent();
    if (isPhone(page)) {
      await title.click();
      await page
        .getByRole("dialog", { name: "Pilih skenario" })
        .locator("button:not([aria-current]):not([aria-label])")
        .first()
        .click();
    } else {
      await page
        .getByRole("navigation", { name: "Daftar skenario" })
        .getByRole("button")
        .nth(1)
        .click();
    }
    await expect(title).not.toHaveText(before!);

    await page.getByRole("button", { name: "Putar semua" }).click();
    await expect
      .poll(async () => (await spoken(page)).length)
      .toBeGreaterThan(3);

    const n = (await spoken(page)).length;
    await page
      .getByRole("list", { name: "Dialog" })
      .getByRole("button", { name: "Dengarkan" })
      .first()
      .click();
    await expect.poll(async () => (await spoken(page)).length).toBe(n + 1);
  });

  test("ganti level: skenario ikut berganti tanpa muat ulang", async ({
    page,
  }) => {
    await openApp(page, "/scenario");
    const title = isPhone(page)
      ? page.getByRole("button", { name: /^Skenario [AB][12] · / })
      : page.locator("span.text-xl").first();
    // No goal yet = Sehari-hari: Pre opens on its first everyday scenario.
    await expect(title).toContainText("Komplain di hotel");
    await page.getByRole("button", { name: /pilih level$/ }).click();
    await page
      .getByRole("menuitemradio", { name: /Beginner/ })
      .or(
        page
          .getByRole("dialog", { name: "Pilih level" })
          .getByRole("button", { name: /Beginner/ }),
      )
      .click();
    await expect(title).toContainText("Kenalan pertama kali");
  });

  test("sembunyikan baris You lalu buka satu", async ({ page }) => {
    await openApp(page, "/scenario");
    await page.getByRole("button", { name: /Sembunyikan baris/ }).click();
    const reveal = page.getByRole("button", {
      name: "Coba ucapkan dulu, lalu klik",
    });
    const count = await reveal.count();
    expect(count).toBeGreaterThan(0);
    await reveal.first().click();
    await expect(reveal).toHaveCount(count - 1);
  });

  test("jawab sendiri: dengar lawan bicara berbunyi", async ({ page }) => {
    await openApp(page, "/scenario");
    await page.getByRole("button", { name: "Jawab sendiri" }).click();
    await page
      .getByRole("button", { name: /dengar lawan bicara/ })
      .first()
      .click();
    await expect
      .poll(async () => (await spoken(page)).length)
      .toBeGreaterThan(0);
  });

  test("frasa kunci dan variasi bisa diucapkan", async ({ page }) => {
    await openApp(page, "/scenario");
    // Key-phrase tiles are titled 'Dengarkan "…"'.
    await page.locator('button[title^="Dengarkan \\""]').first().click();
    await expect.poll(async () => (await spoken(page)).length).toBe(1);
    // Phone: each variant is a row that speaks when tapped.
    await (
      isPhone(page)
        ? page.getByRole("button", { name: /^Kamu / })
        : page.getByRole("table").getByRole("button", { name: "Dengarkan" })
    )
      .first()
      .click();
    await expect.poll(async () => (await spoken(page)).length).toBe(2);
  });
});

test.describe("kesalahan umum", () => {
  test("baca: koreksi bisa diucapkan, tanpa pemilih level sendiri", async ({
    page,
  }) => {
    await openApp(page, "/errors");
    await expect(page.getByText(/^Salah:/).first()).toBeAttached();
    await page.getByRole("button", { name: "Dengarkan" }).first().click();
    await expect.poll(async () => (await spoken(page)).length).toBe(1);
    // The level is picked only in the top bar.
    await expect(
      page.getByRole("combobox", { name: "Level", exact: true }),
    ).toHaveCount(0);
  });

  test("ganti level di bar atas: kesalahan level itu", async ({ page }) => {
    await openApp(page, "/errors");
    // A quiz running on the old level goes back to Baca.
    await errorsPart(page, /^Kuis · \d+/).click();
    await expect(page.getByTestId("error-option").first()).toBeVisible();
    await page.getByRole("button", { name: /pilih level$/ }).click();
    await page
      .getByRole("menuitemradio", { name: /Beginner/ })
      .or(
        page
          .getByRole("dialog", { name: "Pilih level" })
          .getByRole("button", { name: /Beginner/ }),
      )
      .click();
    // The page names the level (phone: over the title; wider: in the lead).
    await expect(
      page.locator("main").getByText(/^A1 · Beginner/),
    ).toBeVisible();
    await expect(page.getByTestId("error-option")).toHaveCount(0);
    await expect(errorsPart(page, /^Baca/)).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  test("kuis: pilih jawaban, lihat alasan, lanjut", async ({ page }) => {
    await openApp(page, "/errors");
    await errorsPart(page, /^Kuis · \d+/).click();
    await page.getByTestId("error-option").first().click();
    // The quiz's own status: the AI voice download card is a status too.
    await expect(
      page.getByRole("status").filter({ hasText: /Benar|Yang benar/ }),
    ).toBeVisible();
    await expect(page.getByText(/benar \d+\/1 · soal 1\//)).toBeVisible();
    await page.getByRole("button", { name: /Soal berikutnya/ }).click();
    await expect(page.getByText(/soal 2\//)).toBeVisible();
  });
});

test.describe("pelafalan", () => {
  test("setiap bagian terbuka dan ubinnya berbunyi", async ({ page }) => {
    await openApp(page, "/pronunciation");
    for (const sec of [
      "Bunyi sulit",
      "Akhiran -ed",
      "Tekanan kata",
      "Intonasi",
      "Ucapan cepat",
      "Saat mentok",
    ]) {
      await pickPronSection(page, sec);
      const before = (await spoken(page)).length;
      // The first speakable control in the section: a tile, a speaker
      // button or a "dengar …" action.
      await page
        .locator(
          'main button:not([aria-pressed]):not([aria-haspopup]):not([role="tab"])',
        )
        .first()
        .click();
      await expect
        .poll(async () => (await spoken(page)).length, { message: sec })
        .toBeGreaterThan(before);
    }
  });

  test("tekanan kata: huruf kapital tetap ada", async ({ page }) => {
    await openApp(page, "/pronunciation");
    await pickPronSection(page, "Tekanan kata");
    await expect(page.getByText(/[a-z][A-Z]{2,}/).first()).toBeVisible();
  });
});

test.describe("cheat sheet", () => {
  test("satu bagian per layar, baris kesalahan menaut ke aturannya, pencarian", async ({
    page,
  }) => {
    await openApp(page, "/cheatsheet");
    if (isPhone(page)) {
      // Phone (mock HP): "Isi · …" opens the parts in a sheet.
      await page.getByRole("button", { name: /^Isi ·/ }).click();
      await page
        .getByRole("dialog", { name: "Isi" })
        .getByRole("button", { name: /Kesalahan yang sering/ })
        .click();
    } else {
      await page
        .getByRole("navigation", { name: "Isi cheat sheet" })
        .getByRole("button", { name: /Kesalahan yang sering/ })
        .click();
    }
    await expect(page).toHaveURL(/#kesalahan$/);
    // Only the picked section is on the page.
    await expect(page.locator("#aturan-dasar")).toHaveCount(0);

    await page.getByRole("link", { name: "Aturan dasar →" }).first().click();
    await expect(page).toHaveURL(/#aturan-dasar\/setelah-be$/);
    await expect(
      page.locator('[id="aturan-dasar/setelah-be"]'),
    ).toBeInViewport();
    await page.getByRole("button", { name: "Dengarkan" }).first().click();
    await expect
      .poll(async () => (await spoken(page)).length)
      .toBeGreaterThan(0);

    await page
      .getByRole("searchbox", { name: "Cari di cheat sheet" })
      .fill("until now");
    await expect(
      page.getByRole("heading", { name: /hasil untuk/ }),
    ).toBeVisible();
    await expect(page.getByText(/Masih sampai sekarang → still/)).toBeVisible();
  });
});
