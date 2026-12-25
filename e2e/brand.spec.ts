import path from "node:path";

import type { Locator, Page, TestInfo } from "@playwright/test";

import {
  markKnown,
  openAiPanel,
  openApp,
  openMore,
  pickVocabType,
  startPractice,
  startQuickTest,
  toggleVocabMode,
} from "./support/app";
import { expect, test } from "./support/fixtures";
import {
  adminSession,
  checkpointLulus,
  DUE_KEYS,
  fullSession,
  lapor,
  progressWithDue,
  today,
} from "./support/mock-api";

// The logo in its places and Gegi in each state of the mascot table:
// the right mood shows, and nowhere else. BRAND_SCREENS=1 also saves a
// screenshot of each to docs/brand/screens/<project>/.

const shot = async (target: Page | Locator, info: TestInfo, name: string) => {
  if (!process.env.BRAND_SCREENS) return;
  await target.screenshot({
    path: path.join("docs/brand/screens", info.project.name, name + ".png"),
    animations: "disabled",
  });
};

const gegi = (scope: Page | Locator) => scope.locator("img[data-gegi]");

const expectMood = async (scope: Page | Locator, mood: string) => {
  await expect(gegi(scope)).toHaveCount(1);
  await expect(gegi(scope)).toHaveAttribute("data-gegi", mood);
  await expect(gegi(scope)).toHaveAttribute("alt", "");
  await expect(gegi(scope)).toHaveAttribute("aria-hidden", "true");
};

const isPhone = (page: Page) => page.viewportSize()!.width < 700;

/** A Wednesday, so the plan has its three weekday blocks. */
const WEDNESDAY = "2026-11-11T09:00:00";
const dayOf = (iso: string) => Math.floor(Date.parse(iso) / 86400000);

test.describe("logo", () => {
  test("sidebar, rel ikon, lembar Lainnya: nama disebut sekali", async ({
    page,
  }, info) => {
    await openApp(page, "/plan");
    // Phone (mock HP): the frame carries no logo, Lainnya neither; the name
    // is on the token screen (the /access test below).
    if (isPhone(page)) {
      const more = await openMore(page);
      await expect(more.getByText("GoodEnglish", { exact: true })).toHaveCount(
        0,
      );
      return;
    }
    const home = page.getByRole("link", { name: "GoodEnglish", exact: true });
    await expect(home).toBeVisible();
    await expect(home).toHaveAttribute("href", "/plan");
    await shot(
      page.getByRole("complementary", { name: "Navigasi" }),
      info,
      "logo-sidebar",
    );

    // Tablet: the face alone, named by its alt text.
    await page.setViewportSize({ width: 820, height: 1000 });
    await expect(home).toBeVisible();
    await expect(home.locator("img:visible")).toHaveAttribute(
      "alt",
      "GoodEnglish",
    );
    await shot(page, info, "logo-rel-820");
  });

  test.describe("tanpa sesi", () => {
    // The service worker (blocked elsewhere so API mocks always apply) is
    // what keeps Gegi available offline.
    test.use({ mock: { session: null }, serviceWorkers: "allow" });

    test("/access: Gegi menyapa di atas tulisan logo; offline: Gegi sedih yang tetap tampil", async ({
      page,
      context,
    }, info) => {
      await page.goto("/access");
      await expect(
        page.getByRole("img", { name: "GoodEnglish" }),
      ).toBeVisible();
      await expectMood(page, "bicara");
      await expect(gegi(page)).toHaveAttribute("width", "150");
      await shot(page, info, "access");

      // Once the service worker has cached /brand, the sad face still loads
      // with the network gone.
      await page.evaluate(() => navigator.serviceWorker?.ready);
      await context.setOffline(true);
      await expectMood(page, "sedih");
      await expect
        .poll(() =>
          gegi(page).evaluate((img: HTMLImageElement) => img.naturalWidth),
        )
        .toBeGreaterThan(0);
      await shot(page, info, "access-offline");
      await context.setOffline(false);
    });
  });

  test.describe("ikon", () => {
    test.use({ mock: { session: null } });

    test("favicon, ikon iOS dan PWA tersaji tanpa sesi; tidak ada 404", async ({
      page,
      request,
    }) => {
      const missing: string[] = [];
      page.on("response", (r) => {
        if (r.status() === 404) missing.push(r.url());
      });
      await page.goto("/access");
      await expect(
        page.getByRole("img", { name: "GoodEnglish" }),
      ).toBeVisible();

      const links = await page
        .locator('head link[rel="icon"], head link[rel="apple-touch-icon"]')
        .evaluateAll((ls) =>
          ls.map((l) => ({
            href: l.getAttribute("href")!,
            sizes: l.getAttribute("sizes"),
            type: l.getAttribute("type"),
          })),
        );
      // The 32 and 16 px PNGs, then the 180 px iOS icon (no SVG: Gegi is art).
      expect(links.map((l) => l.type)).toEqual([
        "image/png",
        "image/png",
        "image/png",
      ]);
      expect(links.map((l) => l.sizes)).toEqual(["32x32", "16x16", "180x180"]);
      expect(
        await page.locator('meta[name="theme-color"]').getAttribute("content"),
      ).toBe("#f3f1ea");

      const manifest = await (
        await request.get("/manifest.webmanifest")
      ).json();
      expect(manifest.theme_color).toBe("#f3f1ea");
      expect(manifest.background_color).toBe("#fdfcf9");
      expect(manifest.icons.map((i: { purpose: string }) => i.purpose)).toEqual(
        ["any", "any", "maskable"],
      );

      for (const href of [
        ...links.map((l) => l.href),
        ...manifest.icons.map((i: { src: string }) => i.src),
      ]) {
        const res = await request.get(href, { maxRedirects: 0 });
        expect(res.status(), href).toBe(200);
        expect(res.headers()["content-type"], href).toMatch(/^image\//);
      }
      expect(missing).toEqual([]);
    });
  });

  test.describe("admin", () => {
    test.use({ mock: { session: adminSession } });

    test("header admin", async ({ page }, info) => {
      await page.goto("/admin/tokens");
      // One brand header per layout (menu card ≥700px, top row below).
      const header = page.locator("header:visible").first();
      await expect(
        header.getByRole("img", { name: "GoodEnglish" }),
      ).toBeVisible();
      await expect(header.getByText("· Admin")).toBeVisible();
      await expect(gegi(page)).toHaveCount(0);
      await shot(header, info, "logo-admin");
    });
  });
});

test.describe("rencana", () => {
  const SATURDAY = "2026-11-14T09:00:00";
  const SAT = dayOf(SATURDAY);
  test.use({
    mock: {
      session: {
        ...fullSession,
        menus: [...fullSession.menus, "roleplay", "listening", "reading"],
      },
      // Goal "kerja": week 1's scenario is standup, as in the reports.
      progress: {
        level: "pre",
        weeks: { pre: "1" },
        plan: { tujuan: "kerja" },
      },
      // Saturday: Ulang done (20 cards) and the weekly checkpoint passed.
      laporan: [
        ...Array.from({ length: 20 }, () =>
          lapor("kartu_diulang", SAT, { kartu: "kata", benar: true }),
        ),
        ...checkpointLulus(SAT),
      ],
    },
  });

  test("hari selesai dan checkpoint lulus: bangga", async ({ page }, info) => {
    await page.clock.install({ time: new Date(SATURDAY) });
    await openApp(page, "/plan");
    const passed = page
      .getByText("Lulus. Kamu siap ke minggu berikutnya.")
      .locator("..");
    await expectMood(passed, "bangga");
    // The day's end: Gegi's bubble only, no green card beside it.
    await expect(
      page.getByRole("status").filter({ hasText: /beres! Streak/ }),
    ).toBeVisible();
    await expect(page.getByText("Selesai untuk hari ini")).toHaveCount(0);
    // Two Gegi, both proud: the checkpoint card and the orbit.
    await expect(page.locator('img[data-gegi="bangga"]')).toHaveCount(2);
    await shot(page, info, "rencana-selesai");
  });
});

test("rencana belum selesai: hanya Gegi biasa di inti orbit", async ({
  page,
}) => {
  await page.clock.install({ time: new Date(WEDNESDAY) });
  await openApp(page, "/plan");
  await expect(page.getByRole("heading", { level: 2 }).first()).toBeVisible();
  await expectMood(page, "biasa");
  await expect(gegi(page)).toHaveAttribute("width", "100");
});

// An empty card list: Jenis › Kataku (pribadi), with no personal cards yet.
const emptyVocab = (page: Page) => pickVocabType(page, "Kataku (pribadi)");

test.describe("kosakata", () => {
  test("daftar kosong: berpikir", async ({ page }, info) => {
    await openApp(page, "/vocab");
    await expect(page.locator("article").first()).toBeVisible();
    await expect(gegi(page)).toHaveCount(0);
    await emptyVocab(page);
    await expect(page.getByText(/Belum ada kartu pribadi/)).toBeVisible();
    await expectMood(page.locator("main"), "berpikir");
    await shot(page, info, "kosakata-kosong");
  });

  test("prefers-reduced-motion: Gegi tidak bergerak", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openApp(page, "/vocab");
    await emptyVocab(page);
    const duration = await gegi(page).evaluate(
      (img) => getComputedStyle(img).animationDuration,
    );
    expect(parseFloat(duration)).toBeLessThan(0.001);
  });

  test("gambar gagal dimuat: pesannya tetap lengkap", async ({ page }) => {
    await page.route("**/brand/**", (route) => route.abort());
    await openApp(page, "/vocab");
    await emptyVocab(page);
    await expect(page.getByText(/Belum ada kartu pribadi/)).toBeVisible();
    // A broken image with alt="" draws no icon or alt text in its place.
    await expect(gegi(page)).toHaveAttribute("alt", "");
  });

  // More than 6 words a day was already agreed to, so nothing asks.
  test.describe("banyak kata sehari", () => {
    test.use({
      mock: {
        progress: {
          level: "pre",
          plan: { tally: { day: today(), lebih: true } },
        },
      },
    });

    test("semua yang tampil sudah hafal: senang", async ({ page }, info) => {
      test.setTimeout(120_000);
      await openApp(page, "/vocab");
      await toggleVocabMode(page, /Sembunyikan yang hafal/);
      await pickVocabType(page, "Phrasal verb");
      const unmarked = page.locator("article").filter({
        has: page.getByRole("button", { name: "Tandai hafal", exact: true }),
      });
      // Known cards are hidden, so the first card is always the next one to
      // mark (a filtered locator would jump to another card mid-proof).
      for (let i = 0; i < 80 && (await unmarked.count()); i++)
        await markKnown(page.locator("article").first());
      await expect(page.getByText(/^Semua item di filter ini/)).toBeVisible();
      await expectMood(page.locator("main"), "senang");
      await shot(page, info, "kosakata-hafal");
    });
  });

  test("tes cepat: hasil memakai senang atau biasa sesuai skor", async ({
    page,
  }, info) => {
    await openApp(page, "/vocab");
    await startQuickTest(page);
    const dialog = page.getByRole("dialog", { name: "Tes cepat" });
    for (let i = 0; i < 20; i++) {
      // Per-question feedback never shows Gegi.
      await expect(gegi(dialog)).toHaveCount(0);
      await dialog.getByTestId("quiz-option").last().click();
      await expect(gegi(dialog)).toHaveCount(0);
      await dialog
        .getByRole("button", { name: /Soal berikutnya|Lihat hasil/ })
        .click();
    }
    const score = Number(
      (await dialog.getByText(/^\d+ \/ 20$/).textContent())!.split(" ")[0],
    );
    // Every screen width: the same Gegi on the result.
    await expectMood(dialog, score >= 16 ? "senang" : "biasa");
    await expect(gegi(dialog)).toHaveAttribute("width", "96");
    await shot(dialog, info, "tes-cepat-hasil");
  });
});

test("latihan 3 tahap: layar selesai sesuai akurasi", async ({
  page,
}, info) => {
  test.setTimeout(120_000);
  await openApp(page, "/grammar/thit");
  await startPractice(page);
  for (let i = 0; i < 20; i++) {
    await expect(page.getByText(`Soal ${i + 1} / 20`)).toBeVisible();
    await page.getByTestId("practice-option").first().click();
    await expect(gegi(page)).toHaveCount(0);
    await page
      .getByRole("button", { name: /Soal berikutnya|Lihat hasil/ })
      .click();
  }
  const text = (await page
    .getByText(/^\d+ \/ 20/)
    .first()
    .textContent())!;
  const score = Number(text.split(" ")[0]);
  await expectMood(page, score / 20 >= 0.8 ? "senang" : "biasa");
  await shot(page, info, "latihan-selesai");
});

test.describe("ulang", () => {
  test.describe("ada yang jatuh tempo", () => {
    test.use({ mock: { progress: progressWithDue() } });

    test("sesi selesai: bangga", async ({ page }, info) => {
      await openApp(page, "/review");
      for (let i = 0; i < DUE_KEYS.length; i++) {
        await expect(gegi(page)).toHaveCount(0);
        await page.getByRole("button", { name: "Buka jawaban" }).click();
        await page.getByRole("button", { name: /Ingat/ }).click();
      }
      await expect(page.getByText("Selesai untuk hari ini")).toBeVisible();
      await expectMood(page.locator("main"), "bangga");
      await shot(page, info, "ulang-selesai");
    });
  });

  test.describe("belum ada yang jatuh tempo", () => {
    const T = today();
    test.use({
      mock: {
        progress: {
          level: "pre",
          known: Object.fromEntries(DUE_KEYS.map((k) => [k, 1])),
          srs: Object.fromEntries(
            DUE_KEYS.map((k) => [k, { st: 2, due: T + 3 }]),
          ),
          // Stand-in quiz already done today: the box shows, not the quiz.
          plan: { tally: { day: T, q1: true } },
        },
      },
    });

    test("tidak ada yang jatuh tempo: senang", async ({ page }, info) => {
      await openApp(page, "/review");
      await expect(page.getByText(/^Tidak ada yang jatuh tempo/)).toBeVisible();
      await expectMood(page.locator("main"), "senang");
      await shot(page, info, "ulang-kosong");
    });
  });
});

test.describe("tanya AI", () => {
  test("kosong: bicara; menunggu jawaban: berpikir", async ({ page }, info) => {
    await openApp(page, "/plan");
    const panel = await openAiPanel(page);
    // The empty chat: Gegi talking.
    await expectMood(panel, "bicara");
    await expect(gegi(panel)).toHaveAttribute("width", "72");
    await shot(panel, info, "ai-kosong");

    let release = () => {};
    const held = new Promise<void>((r) => (release = r));
    await page.route("**/api/v1/ai/chat", async (route) => {
      await held;
      await route.fallback();
    });
    await panel.getByRole("textbox", { name: "Pertanyaan" }).fill("halo");
    await panel.getByRole("button", { name: "Kirim" }).click();
    await expectMood(panel, "berpikir");
    await expect(gegi(panel)).toHaveAttribute("width", "64");
    await shot(panel, info, "ai-berpikir");
    release();
    await expect(panel.getByText("Run out of dipakai")).toBeVisible();
    await expect(gegi(panel)).toHaveCount(0);
  });

  test("jawaban gagal: sedih", async ({ page }, info) => {
    await openApp(page, "/plan");
    const panel = await openAiPanel(page);
    await page.route("**/api/v1/ai/chat", (route) =>
      route.fulfill({ status: 500, body: "{}" }),
    );
    await panel.getByRole("textbox", { name: "Pertanyaan" }).fill("halo");
    await panel.getByRole("button", { name: "Kirim" }).click();
    await expectMood(panel, "sedih");
    await shot(panel, info, "ai-gagal");
  });

  test.describe("kuota habis", () => {
    test.use({ mock: { aiUsage: { used: 20, limit: 20 } } });

    test("sedih di kartu kuota", async ({ page }, info) => {
      // Phone: the note in the chat; wider: the red card. Both with Gegi.
      await openApp(page, "/plan");
      const panel = await openAiPanel(page);
      const card = panel.getByText("Kuota hari ini habis").locator("../..");
      await expectMood(card, "sedih");
      await shot(panel, info, "ai-kuota");
    });
  });
});
