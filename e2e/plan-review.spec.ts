import type { Page } from "@playwright/test";

import { openAiPanel, openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import { DUE_KEYS, progressWithDue, today } from "./support/mock-api";

// Ulang's keyboard shortcuts, and Rencana's Ulang step ticking from what
// Ulang reports (the rest of Rencana: rencana.spec.ts).

test.describe("ulang: pintasan keyboard", () => {
  test.use({ mock: { progress: progressWithDue() } });

  test("Spasi membuka, 3 = Ingat, sampai antrean habis", async ({
    page,
    api,
  }) => {
    await openApp(page, "/review");
    for (let i = 0; i < DUE_KEYS.length; i++) {
      await expect(
        page.getByRole("button", { name: "Buka jawaban" }),
      ).toBeVisible();
      await page.locator("body").press("Space");
      await expect(page.getByRole("button", { name: /Ingat/ })).toBeVisible();
      await page.locator("body").press("3");
    }
    await expect(page.getByText("Selesai untuk hari ini")).toBeVisible();
    // Cards were reviewed today: nothing for the quiz to replace.
    await expect(page.getByText(/Kuis pengganti ulang/)).toHaveCount(0);
    await expect
      .poll(() => {
        const srs = (api.lastPut("srs") ?? {}) as Record<
          string,
          { st: number }
        >;
        return DUE_KEYS.every((k) => srs[k]?.st === 2);
      })
      .toBe(true);
  });

  // Friday's "Kata" step links here with ?kuis=1: its quiz first, the due
  // cards after it, and the quiz alone doesn't tick Ulang.
  test("dari langkah Kata: kuis dulu, kartu jatuh tempo menyusul", async ({
    page,
    api,
  }) => {
    await openApp(page, "/review?kuis=1");
    await expect(page.getByText(/^Kuis Buku kesalahanku/)).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Buka jawaban" }),
    ).toHaveCount(0);
    await expect(page.getByText("Selesai untuk hari ini")).toHaveCount(0);
    for (let i = 0; i < 5; i++) {
      await page
        .getByText("Mana kalimat yang benar?")
        .locator("..")
        .getByRole("button")
        .first()
        .click();
      await page
        .getByRole("button", { name: /^(Soal berikutnya|Selesai)/ })
        .click();
    }
    await expect(page.getByText(/Kartu Ulang hari ini menyusul/)).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Buka jawaban" }),
    ).toBeVisible();
    await expect
      .poll(
        () =>
          api.laporan.find((l) => l.jenis === "kuis_kesalahan_selesai")?.data,
      )
      .toEqual({ pengganti: false });
  });

  test("1 = Lupa mengembalikan ke tahap 1", async ({ page, api }) => {
    await openApp(page, "/review");
    await page.locator("body").press("Space");
    await page.locator("body").press("1");
    await expect
      .poll(
        () =>
          (api.lastPut("srs") as Record<string, { st: number }>)?.[DUE_KEYS[0]]
            ?.st,
      )
      .toBe(0);
  });

  test("angka belum bekerja sebelum jawaban dibuka", async ({ page, api }) => {
    await openApp(page, "/review");
    await page.locator("body").press("3");
    await page.waitForTimeout(1000);
    expect(api.lastPut("srs")).toBeUndefined();
    await expect(
      page.getByRole("button", { name: "Buka jawaban" }),
    ).toBeVisible();
  });

  test("pintasan diam saat panel Tanya AI terbuka", async ({ page, api }) => {
    await openApp(page, "/review");
    await expect(await openAiPanel(page)).toBeVisible();
    await page.locator("body").press("Space");
    await page.locator("body").press("3");
    await page.waitForTimeout(1000);
    expect(api.lastPut("srs")).toBeUndefined();
  });

  test("langkah Ulang selesai setelah kartu jatuh tempo habis", async ({
    page,
    api,
  }) => {
    await openApp(page, "/plan");
    // A ball of the orbit ("…, selesai" once done).
    const ulang = page
      .getByRole("radiogroup", { name: "Langkah hari ini" })
      .getByRole("radio", { name: /^Ulang/ });
    const done = () => expect(ulang).toHaveAccessibleName(/selesai$/);
    await expect(ulang).not.toHaveAccessibleName(/selesai$/);
    await page.goto("/review");
    for (let i = 0; i < DUE_KEYS.length; i++) {
      await page.getByRole("button", { name: "Buka jawaban" }).click();
      await page.getByRole("button", { name: /Ingat/ }).click();
    }
    // Reported to the activity log: each card, then the empty queue.
    await expect
      .poll(() => api.laporan.map((l) => l.jenis))
      .toContain("ulang_habis");
    await page
      .getByRole("link", { name: /^Rencana/ })
      .first()
      .click();
    await done();
  });
});

// 30 cards a day, words and mistakes together: 28 are done and three are
// due, so two are left; the third waits, or comes on request.
test.describe("ulang: batas 30 kartu per hari", () => {
  test.use({
    mock: { progress: { ...progressWithDue(), done: { day: today(), n: 28 } } },
  });

  test("berhenti di 30, sisanya menunggu, dan bisa dilanjutkan", async ({
    page,
  }) => {
    const ingat = async () => {
      await page.getByRole("button", { name: "Buka jawaban" }).click();
      await page.getByRole("button", { name: /Ingat/ }).click();
    };
    await openApp(page, "/review");
    await expect(page.getByText("2 lagi", { exact: true })).toBeVisible();
    // The menu badge counts the same two.
    await expect(
      page.getByRole("link", { name: /\b2 kata jatuh tempo/ }).first(),
    ).toBeVisible();
    await ingat();
    await ingat();
    await expect(
      page.getByText(/30 kartu diulang\. Masih ada 1 kartu yang menunggu/),
    ).toBeVisible();
    await page.getByRole("button", { name: "Ulang 1 lagi" }).click();
    await ingat();
    await expect(page.getByText(/31 kartu diulang\./)).toBeVisible();
    await expect(page.getByRole("button", { name: /^Ulang \d/ })).toHaveCount(
      0,
    );
  });
});

// Opening the answer turns the card over. The bar with Lanjut has to stay at
// the bottom of the phone's screen the whole time, not start inside the card.
test.describe("ulang: tombol di bawah layar saat kartu dibalik", () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== "mobile", "phone sizes only");
  });

  // Where the bar's bottom edge is, in every frame while the card turns.
  const bottomsWhile = async (page: Page, open: () => Promise<void>) => {
    const frames = page.evaluate(
      () =>
        new Promise<{ flips: number; bottoms: number[] }>((resolve) => {
          const bottoms: number[] = [];
          let flips = 0;
          document.addEventListener("animationstart", (e) => {
            if (e.animationName === "card-flip") flips++;
          });
          const until = performance.now() + 1500;
          const frame = () => {
            const bar = document.querySelector("[data-action-bar]");
            if (bar)
              bottoms.push(Math.round(bar.getBoundingClientRect().bottom));
            if (performance.now() < until) requestAnimationFrame(frame);
            else resolve({ flips, bottoms: [...new Set(bottoms)] });
          };
          frame();
        }),
    );
    await open();
    return frames;
  };

  test.describe("kata", () => {
    test.use({ mock: { progress: { ...progressWithDue(), flip: "1" } } });

    test("jawaban diketik", async ({ page }) => {
      await openApp(page, "/review");
      const box = page.getByPlaceholder("Ketik kata Inggrisnya");
      await box.fill("be");
      const { flips, bottoms } = await bottomsWhile(page, () =>
        box.press("Enter"),
      );
      await expect(page.getByRole("button", { name: "Lanjut" })).toBeVisible();
      expect(flips).toBeGreaterThan(0);
      expect(bottoms).toHaveLength(1);
    });
  });

  test.describe("kesalahan", () => {
    test.use({
      mock: {
        progress: {
          level: "pre",
          mistakes: {
            v: 2,
            items: [
              {
                id: "mk1",
                key: "she go to school→she goes to school",
                source: "Grammar",
                wrong: "She go to school.",
                correct: "She goes to school.",
                explanation_id: "He/she/it pakai -s.",
                category: "aturan-dasar",
                level: "pre",
                createdAt: "2026-11-10T00:00:00.000Z",
                lastAt: "2026-11-12T00:00:00.000Z",
                count: 2,
                status: "active",
                srs: {
                  st: 1,
                  due: today() - 1,
                  streak: 1,
                  lastGap: 3,
                  reps: 1,
                },
              },
            ],
            reviewOn: true,
            intro: { day: 0, n: 0 },
          },
        },
      },
    });

    test("kalimat dibetulkan", async ({ page }) => {
      await openApp(page, "/review");
      const box = page.getByRole("textbox", {
        name: /Tulis atau ucapkan versi yang benar/,
      });
      await box.fill("she goes to school");
      const { flips, bottoms } = await bottomsWhile(page, () =>
        box.press("Enter"),
      );
      await expect(page.getByRole("button", { name: "Lanjut" })).toBeVisible();
      expect(flips).toBeGreaterThan(0);
      expect(bottoms).toHaveLength(1);
    });
  });
});
