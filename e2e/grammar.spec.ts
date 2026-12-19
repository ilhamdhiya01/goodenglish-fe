import type { Page } from "@playwright/test";

import { openApp, startPractice } from "./support/app";
import { expect, test } from "./support/fixtures";
import { fullSession } from "./support/mock-api";

// Panduan grammar after the redesign: section navigation, the bank of
// question sets, the Was/Have/Been timeline, and a full 20-question set in
// each of the three practice stages with the stats saved.

const isPhone = (page: Page) => page.viewportSize()!.width < 700;
const feedback = (page: Page) =>
  page.getByText(/^(Benar\.|Kurang tepat\.)/).first();

test("pindah bagian lewat daftar (di HP: ▾ di samping judul)", async ({
  page,
}) => {
  await openApp(page, "/grammar/istilah");
  if (isPhone(page)) {
    await page.getByRole("button", { name: "Pilih bagian" }).click();
    await page
      .getByRole("dialog", { name: "Pilih bagian" })
      .getByRole("button", { name: "Tense", exact: true })
      .click();
  } else {
    await page
      .getByRole("navigation", { name: "Bagian panduan grammar" })
      .getByRole("link", { name: "Tense", exact: true })
      .click();
  }
  await expect(page).toHaveURL(/\/grammar\/tense$/);
  await expect(
    page.getByRole("heading", {
      name: "Tense: dengar penandanya, pilih bentuknya",
    }),
  ).toBeVisible();
});

test("Tense: pilih satu dari delapan, bloknya sama", async ({ page }) => {
  await openApp(page, "/grammar/tense");
  const rows = page.locator("#penjelasan button[aria-expanded]");
  await expect(rows).toHaveCount(8);
  await rows.filter({ hasText: "Past Perfect" }).click();
  const card = page.getByRole("region", { name: "Past Perfect" });
  // The page scrolls to the opened tense.
  await expect(
    card.getByRole("heading", { name: "Past Perfect" }),
  ).toBeInViewport();
  for (const b of ["Intinya", "Dipakai untuk", "Rumus", "Bandingkan"])
    await expect(card.getByText(b, { exact: true })).toBeVisible();
  await expect(card.getByText("S + had + V3", { exact: true })).toBeVisible();
});

test("Kata bantu menautkan daftar lengkapnya ke Bertanya", async ({ page }) => {
  await openApp(page, "/grammar/bedo");
  await page.getByRole("link", { name: /ada di Bertanya/ }).click();
  await expect(page).toHaveURL(/\/grammar\/ask$/);
  await expect(page.getByText(/^Sudah ada kata bantu/)).toBeVisible();
});

test("garis waktu Was / Have / Been berlabel", async ({ page }) => {
  await openApp(page, "/grammar/been");
  for (const t of ["Dulu", "Sekarang", "have been"])
    await expect(page.getByText(t, { exact: true }).first()).toBeVisible();
  // The upper-level forms are folded away below Menengah.
  await expect(page.getByText("Titik lampau", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: /^Lanjutan · had \+ V3/ }).click();
  for (const t of ["Titik lampau", "had been"])
    await expect(page.getByText(t, { exact: true }).first()).toBeVisible();
});

test("bank soal: pilih set lain", async ({ page }) => {
  await openApp(page, "/grammar/thit");
  // Phone: tapping a set opens its questions; back, and it is in the list.
  if (isPhone(page)) {
    await startPractice(page, 1);
    const screen = page.getByRole("dialog");
    await expect(
      screen.getByRole("heading", { name: /^SET 2 · / }),
    ).toBeVisible();
    await expect(screen.getByText("Soal 1 / 20")).toBeVisible();
    await screen.getByRole("button", { name: "Kembali" }).click();
    // Nothing answered: the set isn't marked as in progress.
    await expect(screen.getByText(/^Lanjut · soal/)).toHaveCount(0);
    return;
  }
  const sets = page.locator("button[aria-pressed]").filter({
    has: page.getByRole("progressbar"),
  });
  await expect(sets.nth(1)).toBeVisible();
  await sets.nth(1).click();
  await expect(sets.nth(1)).toHaveAttribute("aria-pressed", "true");
});

const answerOne = async (page: Page, stage: "mc" | "order" | "type") => {
  if (stage === "mc") {
    await page.getByTestId("practice-option").first().click();
  } else if (stage === "order") {
    const tokens = page.getByTestId("practice-token");
    await expect(tokens.first()).toBeVisible();
    const n = await tokens.count();
    for (let i = 0; i < n; i++) await tokens.nth(i).click();
    // Checked only on demand, never by the last tile.
    await expect(feedback(page)).toBeHidden();
    await page.getByRole("button", { name: "Periksa" }).click();
  } else {
    const box = page.getByRole("textbox", { name: "Jawabanmu" });
    await box.fill("is");
    await box.press("Enter");
  }
  await expect(feedback(page)).toBeVisible();
};

for (const [stage, pill] of [
  ["mc", /^1 · /],
  ["order", /^2 · /],
  ["type", /^3 · /],
] as const) {
  test(`latihan tahap ${stage}: satu set 20 soal, statistik tersimpan`, async ({
    page,
    api,
  }) => {
    test.setTimeout(120_000);
    await openApp(page, "/grammar/thit");
    // Phone: tapping the set starts it (stage 1), then the tab switches;
    // wider: the stage first, then "Mulai 20 soal" if nothing runs yet.
    if (isPhone(page)) await startPractice(page);
    await page.getByRole("button", { name: pill }).click();
    const mulai = page.getByRole("button", { name: "Mulai 20 soal" });
    if (!isPhone(page) && (await mulai.count())) await mulai.click();
    for (let i = 0; i < 20; i++) {
      await expect(page.getByText(`Soal ${i + 1} / 20`)).toBeVisible();
      await answerOne(page, stage);
      await page
        .getByRole("button", { name: /Soal berikutnya|Lihat hasil/ })
        .click();
    }
    await expect(page.getByText(/^\d+ \/ 20/).first()).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Generate 20 soal baru" }),
    ).toBeVisible();
    // The finished set is reported to Rencana (daily grammar practice).
    await expect
      .poll(() =>
        api.laporan.find(
          (l) =>
            l.jenis === "latihan_grammar_selesai" &&
            (l.data as { tahap?: string })?.tahap === stage,
        ),
      )
      .toMatchObject({ total: 20 });
    await expect
      .poll(() => {
        const st = (api.lastPut("askprac") ?? {}) as Record<
          string,
          { seen?: number }
        >;
        return Math.max(0, ...Object.values(st).map((x) => x.seen || 0));
      })
      .toBe(20);
  });
}

test.describe("kata sambung level C1", () => {
  test.use({
    mock: {
      session: { ...fullSession, levels: [...fullSession.levels, "adv"] },
      progress: { level: "adv", weeks: { adv: "1" } },
    },
  });
  test("menampilkan kelompok kata sambung C1", async ({ page }) => {
    await openApp(page, "/grammar/conj");
    await expect(
      page.getByText("Argumen & perbandingan").first(),
    ).toBeVisible();
    await expect(page.getByText("conversely").first()).toBeVisible();
  });
});
