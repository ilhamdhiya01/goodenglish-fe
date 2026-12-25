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
