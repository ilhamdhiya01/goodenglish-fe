import type { Page } from "@playwright/test";

import { acceptConfirm, aiPanel, openAiPanel, openApp } from "./support/app";
import { expect, test } from "./support/fixtures";

// Tanya AI: a tab of the right panel on wide screens, full screen on
// phones; history, delete, new conversation, opening from a word card.

const isDesktop = (page: Page) => page.viewportSize()!.width >= 1100;

test("desktop: Tanya AI jadi tab di panel kanan, halaman tetap bisa dipakai", async ({
  page,
}) => {
  test.skip(!isDesktop(page), "the right panel is a column ≥1100px");
  await openApp(page, "/vocab");
  const panel = await openAiPanel(page);
  const side = page.getByRole("complementary", { name: "Panel samping" });
  await expect(side.getByRole("tab", { name: "Tanya AI" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  const box = (await panel.boundingBox())!;
  const main = (await page.locator("main").boundingBox())!;
  expect(main.x + main.width).toBeLessThanOrEqual(box.x + 1);

  // A press on the page or Escape doesn't close it; the other tab does.
  await page.getByRole("heading", { level: 2 }).first().click();
  await page.keyboard.press("Escape");
  await expect(panel).toBeVisible();
  await side.getByRole("tab", { name: "Hari ini" }).click();
  await expect(panel).toHaveCount(0);
});

test("HP: panel layar penuh", async ({ page }) => {
  test.skip(isDesktop(page), "full screen is the phone layout");
  await openApp(page, "/plan");
  const panel = await openAiPanel(page);
  const box = (await panel.boundingBox())!;
  expect(box.width).toBe(page.viewportSize()!.width);
});

test("HP: kolom tanya ikut tinggi teks, sampai ±4 baris", async ({ page }) => {
  test.skip(page.viewportSize()!.width >= 700, "phone only");
  await openApp(page, "/vocab");
  const box = (await openAiPanel(page)).getByRole("textbox", {
    name: "Pertanyaan",
  });
  const height = async () => (await box.boundingBox())!.height;
  const one = await height();
  await box.fill("I want to check this sentence: yesterday I go to the market");
  const two = await height();
  expect(two).toBeGreaterThan(one);
  await box.fill("A long sentence to check. ".repeat(12));
  const capped = await height();
  expect(capped).toBeGreaterThan(two);
  // The same cap as the right panel's field (max-h-[92px]).
  expect(capped).toBeLessThanOrEqual(92);
  // Emptied again: back to one line.
  await box.fill("");
  expect(await height()).toBe(one);
});

test("riwayat: buka, hapus dengan konfirmasi", async ({ page }) => {
  await openApp(page, "/plan");
  const panel = await openAiPanel(page);
  await panel.getByRole("button", { name: "Menu Tanya AI" }).click();
  await panel.getByRole("menuitem", { name: "Riwayat" }).click();
  await expect(panel.getByText("run out of vs run out")).toBeVisible();

  const del = page.waitForRequest(
    (r) => r.method() === "DELETE" && r.url().includes("/ai/conversations/c1"),
  );
  await panel
    .getByRole("button", { name: "Hapus percakapan: run out of vs run out" })
    .click();
  await acceptConfirm(page, "Hapus");
  await del;

  await panel.getByRole("button", { name: /^run out of vs run out/ }).click();
  await expect(
    panel.getByText("bedanya run out of sama run out apa?"),
  ).toBeVisible();
});

test("percakapan baru mengosongkan obrolan", async ({ page }) => {
  await openApp(page, "/plan");
  const panel = await openAiPanel(page);
  await panel.getByRole("textbox", { name: "Pertanyaan" }).fill("halo");
  await panel.getByRole("button", { name: "Kirim" }).click();
  await expect(
    panel.getByText("Run out of dipakai dengan benda."),
  ).toBeVisible();
  await panel.getByRole("button", { name: "Menu Tanya AI" }).click();
  await panel.getByRole("menuitem", { name: "Percakapan baru" }).click();
  await expect(panel.getByText("Run out of dipakai dengan benda.")).toHaveCount(
    0,
  );
});

test("dibuka dari kartu kata: chip Kata ikut", async ({ page }) => {
  await openApp(page, "/vocab");
  const card = page.locator("article").first();
  // Phone (Kosakata's mock): the card's actions are behind "Bentuk & catatan".
  if ((page.viewportSize()?.width ?? 1280) < 700)
    await card.getByRole("button", { name: "Bentuk & catatan" }).click();
  await card.getByRole("button", { name: "tanya AI" }).click();
  const panel = aiPanel(page);
  await expect(panel.getByText("Kata: be")).toBeVisible();
});

// The chat restores the saved thread when it first shows: that must not
// drop the word the card just opened it with.
test("dibuka dari kartu kata dengan percakapan tersimpan: chip Kata tetap", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("ge-ai-chat-v2", "c1"));
  await openApp(page, "/vocab");
  const card = page.locator("article").first();
  if ((page.viewportSize()?.width ?? 1280) < 700)
    await card.getByRole("button", { name: "Bentuk & catatan" }).click();
  await card.getByRole("button", { name: "tanya AI" }).click();
  const panel = aiPanel(page);
  await expect(
    panel.getByText("run out of", { exact: false }).first(),
  ).toBeVisible();
  await expect(panel.getByText("Kata: be")).toBeVisible();
});

test("riwayat: judul panjang terpotong, tidak meluber keluar panel", async ({
  page,
  context,
}) => {
  const title =
    'Buatkan 3 contoh kalimat tentang "Idiom yang sering dipakai native speaker". Kamu jawab pakai bahasa Indonesia ya';
  await context.route("**/api/v1/ai/conversations", (r) =>
    r.fulfill({
      contentType: "application/json",
      body: JSON.stringify({
        data: [
          {
            id: "c1",
            title,
            updatedAt: new Date().toISOString(),
            messageCount: 2,
          },
        ],
      }),
    }),
  );
  await openApp(page, "/plan");
  const panel = await openAiPanel(page);
  await panel.getByRole("button", { name: "Menu Tanya AI" }).click();
  await panel.getByRole("menuitem", { name: "Riwayat" }).click();
  const row = panel.getByRole("button", { name: new RegExp("^Buatkan 3") });
  await expect(row).toBeVisible();
  const fits = await row.evaluate((btn) => {
    const title = btn.querySelector("span")!;
    const list = btn.closest("ul")!.parentElement!;
    return {
      titleInside:
        title.getBoundingClientRect().right <=
        btn.getBoundingClientRect().right + 1,
      truncated: title.scrollWidth > title.clientWidth,
      noSideScroll: list.scrollWidth <= list.clientWidth,
    };
  });
  expect(fits).toEqual({
    titleInside: true,
    truncated: true,
    noSideScroll: true,
  });
});

test("pesan dengan kata sangat panjang (URL) dipatah, obrolan tidak bergeser ke samping", async ({
  page,
}) => {
  const url =
    "https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md";
  await openApp(page, "/plan");
  const panel = await openAiPanel(page);
  await panel.getByRole("textbox", { name: "Pertanyaan" }).fill(url);
  await panel.getByRole("button", { name: "Kirim" }).click();
  await expect(
    panel.getByText("Run out of dipakai dengan benda."),
  ).toBeVisible();
  const mine = panel.getByText(url);
  const fits = await mine.evaluate((el) => {
    const list = el.closest(".overflow-y-auto")!;
    return {
      inside:
        el.getBoundingClientRect().right <=
        list.getBoundingClientRect().right + 1,
      noSideScroll: list.scrollWidth <= list.clientWidth,
    };
  });
  expect(fits).toEqual({ inside: true, noSideScroll: true });
});

// A phone's keyboard has no Shift+Enter: there Enter is a new line and the
// send button sends.
test.describe("layar sentuh", () => {
  test.use({ hasTouch: true, isMobile: true });

  test("Enter = baris baru, Kirim yang mengirim", async ({ page }) => {
    test.skip(page.viewportSize()!.width >= 700, "phone only");
    await openApp(page, "/vocab");
    const panel = await openAiPanel(page);
    const box = panel.getByRole("textbox", { name: "Pertanyaan" });
    await expect(box).toHaveAttribute("enterkeyhint", "enter");
    await box.fill("Baris satu");
    await box.press("Enter");
    await box.pressSequentially("baris dua");
    await expect(box).toHaveValue("Baris satu\nbaris dua");
    // Not sent: sending empties the field.
    await panel.getByRole("button", { name: "Kirim" }).click();
    await expect(box).toHaveValue("");
    await expect(panel.getByText(/Baris satu/)).toBeVisible();
  });
});
