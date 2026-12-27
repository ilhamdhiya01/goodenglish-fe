import type { Page } from "@playwright/test";

import { openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import { readingSession, readingText } from "./support/mock-api";

// Phone gestures: a bottom sheet is pulled down to close (it has no X), and a
// page is pulled down from its top to refresh.

test.use({ hasTouch: true });
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "mobile", "gerakan jari di HP");
});

/** One finger from (x, y), `dy` down, then lifted. `hold` keeps it still
 * before that, so it counts as a pull and not as a swipe. */
const pull = async (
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

test.describe("tarik untuk memuat ulang", () => {
  test.use({ mock: { session: readingSession, progress: { level: "pre" } } });

  const ring = (page: Page) => page.locator("[data-pull-refresh]");
  /** Counts the calls to an endpoint from now on. */
  const count = (page: Page, path: string) => {
    const seen = { n: 0 };
    page.on("request", (r) => {
      if (new URL(r.url()).pathname.endsWith(path)) seen.n++;
    });
    return seen;
  };

  test("Bacaan: teks baru muncul tanpa memuat ulang aplikasi", async ({
    page,
  }) => {
    await openApp(page, "/reading");
    await expect(page.getByText("A rainy morning")).toBeVisible();
    await page.evaluate(() => ((window as { same?: true }).same = true));
    await page.route("**/reading/texts*", (route) =>
      route.fulfill({
        json: {
          data: [
            readingText("rt1"),
            readingText("rt9", { title: "Fresh one" }),
          ],
        },
      }),
    );

    // A little: nothing happens.
    const texts = count(page, "/reading/texts");
    await pull(page, [195, 200], 40);
    await expect(ring(page)).toHaveCSS("height", "0px");
    expect(texts.n).toBe(0);

    const lift = await pull(page, [195, 200], 200, { up: false });
    await expect(ring(page)).toHaveAttribute("data-pull-refresh", "ready");
    await lift();
    await expect(ring(page)).toHaveAttribute("data-pull-refresh", "busy");
    await expect(page.getByText("Fresh one")).toBeVisible();
    await expect(ring(page)).toHaveAttribute("data-pull-refresh", "idle");
    await expect(ring(page)).toHaveCSS("height", "0px");
    expect(await page.evaluate(() => (window as { same?: true }).same)).toBe(
      true,
    );
  });

  test("paket yang baru diaktifkan admin langsung terlihat", async ({
    page,
    api,
  }) => {
    await openApp(page, "/plan");
    const nav = page.getByRole("navigation", { name: "Menu utama" });
    await expect(nav.getByRole("link", { name: "Bacaan" })).toBeVisible();
    api.setSession({
      ...readingSession,
      menus: readingSession.menus.filter((m) => m !== "reading"),
    });
    await pull(page, [195, 120], 200);
    await expect(nav.getByRole("link", { name: "Bacaan" })).toHaveCount(0);
  });

  test("gagal: isinya tetap ada dan ada pemberitahuan", async ({ page }) => {
    await openApp(page, "/reading");
    await expect(page.getByText("A rainy morning")).toBeVisible();
    await page.route("**/auth/me", (route) => route.abort());
    await pull(page, [195, 200], 200);
    await expect(page.getByText(/Belum bisa memuat ulang/)).toBeVisible();
    await expect(page.getByText("A rainy morning")).toBeVisible();
    await expect(ring(page)).toHaveCSS("height", "0px");
  });

  test("mati di teks bacaan, di bawah sheet, dan di tengah halaman", async ({
    page,
  }) => {
    const me = count(page, "/auth/me");
    await openApp(page, "/reading/rt1");
    await expect(page.getByText("A rainy morning")).toBeVisible();
    await pull(page, [195, 300], 250);
    await openApp(page, "/vocab");
    const loaded = me.n;
    await page.getByRole("button", { name: "Minggu", exact: true }).click();
    const sheet = page.getByRole("dialog", { name: "Pilih minggu" });
    await expect(sheet).toBeVisible();
    await page.waitForTimeout(300);
    await pull(page, [195, 200], 320);
    await expect(sheet).toHaveCount(0);
    await page.evaluate(() => window.scrollTo(0, 600));
    await pull(page, [195, 300], 200);
    await page.waitForTimeout(300);
    expect(me.n).toBe(loaded);
    // Loaded twice: once per page opened, never by a pull.
    expect(loaded).toBe(2);
  });
});
