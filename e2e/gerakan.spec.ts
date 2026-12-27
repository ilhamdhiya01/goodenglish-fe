import type { Page } from "@playwright/test";

import { openApp } from "./support/app";
import { expect, test } from "./support/fixtures";

// Phone gestures: a bottom sheet is pulled down to close (it has no X).

test.use({ hasTouch: true });
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "mobile", "gerakan jari di HP");
});

/** One finger from (x, y), `dy` down, then lifted. `hold` keeps it still
 * before that, so it counts as a pull and not as a swipe. */
export const pull = async (
  page: Page,
  [x, y]: [number, number],
  dy: number,
  { hold = true, up = true } = {},
) => {
  const cdp = await page.context().newCDPSession(page);
  const send = (type: "touchStart" | "touchMove" | "touchEnd", at = y) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: type === "touchEnd" ? [] : [{ x, y: at }],
    });
  await send("touchStart");
  const steps = hold ? 12 : 4;
  for (let i = 1; i <= steps; i++)
    await send("touchMove", y + (dy * i) / steps);
  if (hold) {
    await page.waitForTimeout(120);
    await send("touchMove", y + dy);
  }
  if (up) await send("touchEnd");
  return () => send("touchEnd");
};

const weeks = async (page: Page) => {
  await openApp(page, "/vocab");
  const open = page.getByRole("button", { name: "Minggu", exact: true });
  await open.click();
  const sheet = page.getByRole("dialog", { name: "Pilih minggu" });
  // Sliding in is over once it stands still.
  const top = async () => Math.round((await sheet.boundingBox())!.y);
  await expect
    .poll(async () => {
      const a = await top();
      await page.waitForTimeout(60);
      return a === (await top());
    })
    .toBe(true);
  return { sheet, open, top };
};

test("sheet: tanpa X, ditarik jauh menutup, ditarik sedikit kembali", async ({
  page,
}) => {
  const { sheet, open, top } = await weeks(page);
  await expect(sheet.locator("button svg.lucide-x")).toHaveCount(0);
  const y = await top();

  const lift = await pull(page, [195, y + 45], 90, { up: false });
  expect(Math.abs((await top()) - y - 84)).toBeLessThan(10);
  await lift();
  await expect.poll(top).toBe(y);

  await pull(page, [195, y + 45], 320);
  await expect(sheet).toHaveCount(0);

  // Opens again, and a tap on the handle or outside closes it too.
  await open.click();
  await sheet.getByRole("button", { name: "Tutup" }).click();
  await expect(sheet).toHaveCount(0);
  await open.click();
  await expect(sheet).toBeVisible();
  await page.touchscreen.tap(195, 40);
  await expect(sheet).toHaveCount(0);
});

test("sheet: isinya menggulir dulu, dan menarik dari isi hanya di paling atas", async ({
  page,
}) => {
  const { sheet, top } = await weeks(page);
  const y = await top();
  const body = sheet.locator(":scope > div").last();
  await pull(page, [195, y + 500], -220);
  await expect
    .poll(() => body.evaluate((el) => el.scrollTop))
    .toBeGreaterThan(50);
  await pull(page, [195, y + 200], 40);
  await expect(sheet).toBeVisible();
  expect(await top()).toBe(y);

  await body.evaluate((el) => el.scrollTo({ top: 0, behavior: "instant" }));
  await pull(page, [195, y + 200], 340);
  await expect(sheet).toHaveCount(0);
});

test.describe("sheet untuk mengetik", () => {
  test.use({
    mock: {
      progress: {
        level: "pre",
        weeks: { pre: "1" },
        custom: [
          {
            key: "c1",
            level: "pre",
            week: 1,
            type: "w",
            en: "quokka",
            id: "kuoka",
            pron: "",
            ex: "",
            personal: true,
          },
        ],
      },
    },
  });

  test("bertanya dulu kalau ada yang belum disimpan", async ({ page }) => {
    await openApp(page, "/vocab");
    const card = page.locator("article", { hasText: "quokka" });
    const edit = card.getByRole("button", { name: "Ubah" });
    const sheet = page.getByRole("dialog", { name: "Kataku · Ubah kata" });

    // Nothing changed: closes at once.
    await edit.click();
    await sheet.getByRole("button", { name: "Tutup" }).click();
    await expect(sheet).toHaveCount(0);

    await edit.click();
    await sheet.getByLabel(/^Arti/).fill("hewan kecil");
    await sheet.getByRole("button", { name: "Tutup" }).click();
    const ask = page.getByRole("alertdialog", { name: "Buang perubahan?" });
    await ask.getByRole("button", { name: "Lanjut mengubah" }).click();
    await expect(sheet.getByLabel(/^Arti/)).toHaveValue("hewan kecil");
    await page.keyboard.press("Escape");
    await ask.getByRole("button", { name: "Buang" }).click();
    await expect(sheet).toHaveCount(0);
    await expect(card).toContainText("kuoka");
  });
});
