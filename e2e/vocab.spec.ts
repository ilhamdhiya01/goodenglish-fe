import type { Page } from "@playwright/test";

import {
  beCard,
  globalSearchInput,
  markKnown,
  openApp,
  pickVocabType,
  searchResults,
  startQuickTest,
  toggleVocabMode,
} from "./support/app";
import { expect, test } from "./support/fixtures";
import { lapor, today } from "./support/mock-api";

// Kosakata after the redesign: every mode and filter still works, and the
// quick test runs in a dialog.

const isPhone = (page: Page) => page.viewportSize()!.width < 700;

test("arah Indo → Inggris: arti jadi judul kartu", async ({ page }) => {
  await openApp(page, "/vocab");
  // Phone: a switch in "Mode & jenis". Wider: only at the end of the tab
  // row, not in the Mode sheet as well.
  if (isPhone(page)) await toggleVocabMode(page, /Inggris → Indo/);
  else {
    await page.getByRole("button", { name: /^Mode · \d/ }).click();
    const sheet = page.getByRole("dialog", { name: "Mode belajar" });
    await expect(sheet.getByRole("button", { name: /Mode tes/ })).toBeVisible();
    await expect(sheet.getByRole("button", { name: /Inggris/ })).toHaveCount(0);
    await page.keyboard.press("Escape");
    await page
      .getByRole("group", { name: "Arah kartu" })
      .getByRole("button", { name: "Indo → Inggris" })
      .click();
    // The count is of the sheet's modes only.
    await expect(page.getByRole("button", { name: "Mode · 0" })).toBeVisible();
  }
  const card = await beCard(page);
  await expect(card.getByText("adalah / berada")).toHaveClass(/text-xl/);
  // Phone: named in the line under the controls (wider: the flags show it).
  if (isPhone(page))
    await expect(page.getByText(/Indo → Inggris/).first()).toBeVisible();
});

test("desktop: jenis kata jadi tab, arah kartu di ujung barisnya", async ({
  page,
}) => {
  await openApp(page, "/vocab");
  test.skip(isPhone(page), "desktop row");
  const types = page.getByRole("tablist", { name: "Jenis kata" });
  await expect(types.getByRole("tab", { name: /^Semua/ })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  const dir = page.getByRole("group", { name: "Arah kartu" });
  await dir.getByRole("button", { name: "Indo → Inggris" }).click();
  await expect(
    dir.getByRole("button", { name: "Indo → Inggris" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect((await beCard(page)).getByText("adalah / berada")).toHaveClass(
    /text-xl/,
  );
  await types.getByRole("tab", { name: /^Phrasal verb/ }).click();
  await expect(page.getByText("adalah / berada")).toHaveCount(0);
  // The open tab already says the type: the rows drop their badge.
  const badge = page.locator("article").first().getByText("Phrasal verb");
  await expect(badge).toHaveCount(1);
  await expect(badge).toBeHidden();
});

test("desktop: kata hafal jadi teks hijau dengan jadwal ulang", async ({
  page,
}) => {
  await openApp(page, "/vocab");
  test.skip(isPhone(page), "desktop row");
  const card = page.locator("article").first();
  await markKnown(card);
  // No black button and no grey block: a green word, then when it comes back.
  await expect(
    card.getByRole("button", { name: "Hafal", exact: true }),
  ).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(card.getByText(/^· ulang (hari ini|\d+ hari)$/)).toBeVisible();
  await expect(card).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  // The head counts it in its one line.
  await expect(page.getByText("1 hafal", { exact: true })).toBeVisible();
});

// Default goal (Sehari-hari): its pack cards lead "Semua", and its tab
// (phone: pill in "Mode & jenis") lists only them.
test("tab tujuan: kartu paket tujuan saja, paling atas di Semua", async ({
  page,
}) => {
  await openApp(page, "/vocab");
  const first = page.locator("article").first();
  await expect(first).toBeVisible();
  await expect(first.getByText("/bi/")).toHaveCount(0);
  // The pronunciation line (/…/) names the card.
  const pron = (await first.innerText()).match(/\/[^/\n]+\//)![0];
  await pickVocabType(page, "Sehari-hari");
  await expect(page.getByText("/bi/")).toHaveCount(0);
  await expect(page.locator("article").first()).toContainText(pron);
});

test("sembunyikan yang hafal + filter jenis", async ({ page, api }) => {
  await openApp(page, "/vocab");
  await markKnown(await beCard(page));
  await expect.poll(() => api.lastPut("known")).toBeTruthy();
  await toggleVocabMode(page, /Sembunyikan yang hafal/);
  await expect(page.getByText("adalah / berada")).toHaveCount(0);

  await pickVocabType(page, "Phrasal verb");
  const badge = page.locator("article").first().getByText("Phrasal verb");
  // Wider: the open tab says the type, the rows don't repeat it.
  if (isPhone(page)) await expect(badge).toBeVisible();
  else {
    await expect(badge).toHaveCount(1);
    await expect(badge).toBeHidden();
  }
});

test("kalimatku tersimpan ke progres", async ({ page, api }) => {
  await openApp(page, "/vocab");
  const card = page.locator("article").first();
  await card.getByRole("button", { name: "Kalimatku" }).click();
  const input = card.getByRole("textbox", { name: "Kalimatku" });
  await input.fill("I am happy today.");
  await input.press("Enter");
  await expect(
    card.getByText("Tersimpan · dipakai saat ulangan"),
  ).toBeVisible();
  await expect
    .poll(() => Object.values((api.lastPut("own") as object) ?? {}))
    .toContain("I am happy today.");

  // Saved: plain text, no field. A tap edits it.
  await expect(input).toHaveCount(0);
  await card
    .getByRole("button", { name: /^Kalimatku: I am happy today\./ })
    .click();
  await expect(input).toBeFocused();

  // A long sentence wraps: the field grows instead of hiding the end.
  const long =
    "You just made a mistake, so you have to take a deep breath and try again tomorrow morning before work.";
  const oneLine = (await input.boundingBox())!.height;
  await input.fill(long);
  await expect
    .poll(async () => (await input.boundingBox())!.height)
    .toBeGreaterThan(oneLine + 10);
  await input.press("Enter");
  await expect(card.getByText(long)).toBeVisible();
  await expect
    .poll(() => Object.values((api.lastPut("own") as object) ?? {}))
    .toContain(long);
});

test("daftar minggu: pilih minggu 2", async ({ page }) => {
  await openApp(page, "/vocab");
  // Phones, and the page between the sidebar and the right panel: the
  // list is behind "Minggu" (wider: the week in the line under the title).
  const open = page.getByRole("button", { name: /^Minggu( \d+)?$/ });
  if (await open.isVisible()) await open.click();
  const weeks = page.getByRole("navigation", { name: "Daftar minggu" });
  await weeks.getByRole("button", { name: /^2 · / }).click();
  await expect(page.getByRole("heading", { level: 2 }).first()).toHaveText(
    /Rumah, makanan & belanja/,
  );
});

test("tes cepat di dialog: Esc menutup, 20 soal sampai hasil", async ({
  page,
  api,
}) => {
  await openApp(page, "/vocab");
  await startQuickTest(page);
  const dialog = page.getByRole("dialog", { name: "Tes cepat" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);

  await startQuickTest(page);
  for (let i = 0; i < 20; i++) {
    // Always the last option: some answers will be wrong.
    await dialog.getByTestId("quiz-option").last().click();
    await dialog
      .getByRole("button", { name: /Soal berikutnya|Lihat hasil/ })
      .click();
  }
  await expect(dialog.getByText(/^\d+ \/ 20$/)).toBeVisible();
  const wrong = dialog.getByText("Yang salah");
  // Phone (mock HP): the list gives each word with its meaning only.
  if ((await wrong.count()) && !isPhone(page))
    await expect(dialog.getByText(/^Salah:/).first()).toBeAttached();
  // The score is logged to the plan.
  await expect.poll(() => api.lastPut("plan")).toBeTruthy();
});

// "otherwise" sits deep in its week: the jump must end right under the
// toolbar, and travel there smoothly (not in one jump).
for (const word of ["family", "otherwise"]) {
  test(`lompat dari pencarian ke "${word}": halus dan tepat di bawah toolbar`, async ({
    page,
  }) => {
    await openApp(page, "/plan");
    await (await globalSearchInput(page)).fill(word);
    await page
      .getByTestId("search-result")
      .filter({ has: page.getByText(word, { exact: true }) })
      .first()
      .click();
    await expect(page).toHaveURL(/\/vocab/);
    const card = page
      .locator("article")
      .filter({ has: page.getByText(word, { exact: true }) })
      .first();
    await expect(card).toBeAttached();

    // Sample the scroll position while it moves.
    const ys = await page.evaluate(async () => {
      const out: number[] = [];
      for (let i = 0; i < 30; i++) {
        out.push(Math.round(window.scrollY));
        await new Promise((r) => setTimeout(r, 40));
      }
      return out;
    });
    // Under the sticky toolbar; phones have none, so under the top bar.
    const gap = () =>
      card.evaluate((el) => {
        const bar = document.querySelector<HTMLElement>(
          "[data-vocab-toolbar]",
        )!;
        const above =
          getComputedStyle(bar).position === "sticky"
            ? bar
            : document.querySelector("header[data-app-bar]")!;
        return (
          el.getBoundingClientRect().top - above.getBoundingClientRect().bottom
        );
      });
    await expect.poll(gap, { timeout: 5000 }).toBeGreaterThanOrEqual(0);
    await expect.poll(gap, { timeout: 5000 }).toBeLessThan(40);

    // Far targets: at least one sample strictly between start and end.
    const end = await page.evaluate(() => Math.round(window.scrollY));
    if (end - ys[0] > 1500) {
      expect(ys.some((y) => y > ys[0] + 50 && y < end - 50)).toBe(true);
    }
  });
}

// Six words of this week are marked today: the 7th asks first, once a day.
test.describe("lebih dari 6 kata sehari", () => {
  test.use({
    mock: {
      laporan: Array.from({ length: 6 }, (_, i) =>
        lapor("kata_ditandai", today(), { kunci: `1:w:x${i}`, sisa: 20 }),
      ),
    },
  });

  test("kata ke-7 ditanya dulu, boleh lanjut, lalu tidak ditanya lagi", async ({
    page,
    api,
  }) => {
    await openApp(page, "/vocab");
    // Today's reports have arrived.
    await expect
      .poll(() => JSON.stringify(api.lastPut("plan") ?? ""))
      .toContain('"v2":true');
    const card = await beCard(page);
    const mark = card.getByRole("button", { name: "Tandai hafal" });
    const box = card.getByLabel(/^Ketik kata Inggris/);
    const ask = page.getByRole("alertdialog", {
      name: "Sudah 6 kata hari ini. Mau tambah lagi?",
    });

    await mark.click();
    await ask.getByRole("button", { name: "Cukup dulu" }).click();
    await expect(ask).toBeHidden();
    await expect(box).toHaveCount(0);

    await mark.click();
    await ask.getByRole("button", { name: "Lanjut" }).click();
    await expect(box).toBeFocused();
    await box.fill("be");
    await box.press("Enter");
    await expect(
      card.getByRole("button", { name: "Hafal", exact: true }),
    ).toBeVisible();
    await expect
      .poll(() => api.lastPut("plan"))
      .toMatchObject({ tally: { lebih: true } });

    // The 8th goes straight to typing the word.
    const next = page.locator("article").nth(1);
    await next.getByRole("button", { name: "Tandai hafal" }).click();
    await expect(next.getByLabel(/^Ketik kata Inggris/)).toBeFocused();
    await expect(page.getByRole("alertdialog")).toHaveCount(0);
  });
});

test.describe("Dari bacaan: kata bersama dari admin", () => {
  test.use({
    mock: {
      sharedWords: [
        {
          id: "s1",
          level: "pre",
          type: "w",
          en: "hoist",
          pron: "HOIST",
          meaningId: "mengerek",
          example: "They hoisted the flag.",
          v2: "hoisted",
          v3: "hoisted",
          source: "Bacaan: Flag day",
          note: null,
        },
      ],
    },
  });

  test("tampil di tab sendiri, bisa dihafal, dan tidak menambah total level", async ({
    page,
    api,
  }) => {
    await openApp(page, "/vocab");
    // The week's count ("304 item · 0 hafal") stays as it is: the shared
    // word is neither one of its cards nor counted when memorised.
    const summary = page.getByText(/\d+ item · \d+ hafal/).first();
    const before = (await summary.innerText()).match(
      /\d+ item · \d+ hafal/,
    )![0];
    await pickVocabType(page, "Dari bacaan");
    await expect(
      page.getByText(/tidak dihitung ke target level/),
    ).toBeVisible();
    // Found by its meaning: the proof hides the English word.
    const card = page.locator("article", { hasText: "mengerek" });
    await expect(card).toContainText("hoist");
    await expect(card).toContainText("hoisted");
    await markKnown(card);
    await expect
      .poll(
        () =>
          (api.lastPut("known") as Record<string, 1> | undefined)?.[
            "0:w:hoist"
          ],
      )
      .toBe(1);
    await expect(summary).toContainText(before);
  });

  test("ketemu di Cari kata dan membuka tab Dari bacaan", async ({ page }) => {
    await openApp(page, "/plan");
    await (await globalSearchInput(page)).fill("hoist");
    const hit = searchResults(page).filter({ hasText: "hoist" }).first();
    await expect(hit).toContainText("Dari bacaan");
    await hit.click();
    await expect(page).toHaveURL(/\/vocab/);
    await expect(
      page.locator("article", { hasText: "mengerek" }),
    ).toBeVisible();
    await expect(
      page.getByText(/tidak dihitung ke target level/),
    ).toBeVisible();
  });
});
