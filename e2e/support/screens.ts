import { expect, type Page } from "@playwright/test";

import {
  beCard,
  globalSearchInput,
  openAiPanel,
  openApp,
  startPractice,
  startQuickTest,
  toggleVocabMode,
} from "./app";
import {
  adminSession,
  type MockOptions,
  ngobrolSession,
  progressWithDue,
} from "./mock-api";

// Every screen the redesign touches, in the state worth comparing. Used for
// the before/after screenshots and the axe baseline.
export interface Screen {
  name: string;
  path: string;
  mock?: MockOptions;
  /** Bring the page into the state to capture (after it has loaded). */
  setup?: (page: Page) => Promise<void>;
  /** Skip the shell wait (pages outside AppShell). */
  bare?: boolean;
  /** Capture only the viewport (overlays: panels, dropdowns, dialogs). */
  viewport?: boolean;
}

export const SCREENS: Screen[] = [
  { name: "dev-ui", path: "/dev/ui", bare: true },
  {
    // Status must survive without color: the gallery in full color blindness.
    name: "dev-ui-buta-warna",
    path: "/dev/ui",
    bare: true,
    setup: async (page) => {
      await page.getByRole("button", { name: /I didn't went there/ }).click();
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Emulation.setEmulatedVisionDeficiency", {
        type: "achromatopsia",
      });
    },
  },
  { name: "access", path: "/access", mock: { session: null }, bare: true },
  { name: "plan", path: "/plan" },
  { name: "vocab", path: "/vocab" },
  {
    name: "vocab-mode-tes",
    path: "/vocab",
    setup: async (page) => {
      await toggleVocabMode(page, /Mode tes/);
      // Escape may or may not hand focus back to "Mode" (the menu can close
      // first), so its focus ring would come and go between runs.
      await page.evaluate(() =>
        (document.activeElement as HTMLElement)?.blur(),
      );
    },
  },
  {
    name: "vocab-penjelasan",
    path: "/vocab",
    setup: async (page) => {
      const card = await beCard(page);
      await card.getByRole("button", { name: "Penjelasan" }).first().click();
      await expect(page.getByText("Memuat penjelasan…")).toHaveCount(0, {
        timeout: 15_000,
      });
    },
  },
  {
    name: "tes-cepat",
    viewport: true,
    path: "/vocab",
    setup: async (page) => {
      await startQuickTest(page);
      await page.getByTestId("quiz-option").first().click();
    },
  },
  { name: "review", path: "/review", mock: { progress: progressWithDue() } },
  {
    name: "review-jawaban",
    path: "/review",
    mock: { progress: progressWithDue() },
    setup: async (page) => {
      await page.getByRole("button", { name: "Buka jawaban" }).click();
      // The word notes load in their own chunk (useNote), sometimes late.
      await page.getByRole("button", { name: "Penjelasan lengkap" }).waitFor();
    },
  },
  { name: "review-kosong", path: "/review" },
  { name: "scenario", path: "/scenario" },
  { name: "errors", path: "/errors" },
  {
    name: "grammar-tense",
    path: "/grammar/tense",
    // The practice sets load a moment after the page (wider screens; the
    // visual guard measures the page's height).
    setup: async (page) => {
      if (page.viewportSize()!.width < 700) return;
      await expect(
        page.getByText(/^Latihan tanpa batas/i).first(),
      ).toBeVisible();
    },
  },
  {
    name: "grammar-latihan",
    path: "/grammar/thit",
    setup: async (page) => {
      await startPractice(page);
      await page.getByTestId("practice-option").first().click();
    },
  },
  { name: "grammar-been", path: "/grammar/been" },
  { name: "pronunciation", path: "/pronunciation" },
  { name: "cheatsheet", path: "/cheatsheet" },
  {
    name: "tanya-ai",
    viewport: true,
    path: "/vocab",
    setup: async (page) => {
      const panel = await openAiPanel(page);
      await panel
        .getByRole("textbox", { name: "Pertanyaan" })
        .fill("bedanya run out of sama run out apa?");
      await panel.getByRole("button", { name: "Kirim" }).click();
      await expect(
        panel.getByText("Run out of dipakai dengan benda."),
      ).toBeVisible();
    },
  },
  {
    name: "pencarian",
    viewport: true,
    path: "/vocab",
    setup: async (page) => {
      await (await globalSearchInput(page)).fill("run");
      await expect(page.getByTestId("search-result").first()).toBeVisible();
    },
  },
  // First-run flow (new learner): goal cards and the level step.
  {
    name: "pembuka-tujuan",
    path: "/plan",
    viewport: true,
    mock: { progress: {}, versionedProgress: true },
    setup: async (page) => {
      await page.getByRole("button", { name: /Untuk kerja/ }).click();
    },
  },
  {
    name: "pembuka-level",
    path: "/plan",
    viewport: true,
    mock: { progress: {}, versionedProgress: true },
    setup: async (page) => {
      const hello = page.getByRole("dialog", { name: "Selamat datang" });
      await hello.getByRole("button", { name: /Untuk kerja/ }).click();
      await hello.getByRole("button", { name: "Lanjut" }).click();
      await hello.getByRole("button", { name: /Aku sudah tahu/ }).click();
      await hello.getByRole("button", { name: /Pre-intermediate/ }).click();
    },
  },
  { name: "simulasi", path: "/simulasi" },
  { name: "ngobrol", path: "/ngobrol", mock: { session: ngobrolSession } },
  ...(
    [
      ["admin-pesan", "pesan", "Sudah dikirim"],
      ["admin-pelajar", "learners", "3 pelajar · 1 tidak aktif 3+ hari"],
      ["admin-bacaan", "reading", "Warned draft"],
      ["admin-menyimak", "listening", "Station draft"],
      ["admin-peta", "rencana", "Minggu 12"],
    ] as const
  ).map(([name, path, tampil]): Screen => ({
    name,
    path: `/admin/${path}`,
    mock: { session: adminSession },
    bare: true,
    setup: (page) =>
      expect(page.getByText(tampil, { exact: true }).first()).toBeVisible(),
  })),
  {
    name: "admin-tokens",
    path: "/admin/tokens",
    mock: { session: adminSession },
    bare: true,
    setup: async (page) => {
      await expect(page.getByText("Budi").first()).toBeVisible();
    },
  },
];

export const openScreen = async (page: Page, s: Screen) => {
  if (s.bare) await page.goto(s.path);
  else await openApp(page, s.path);
  await s.setup?.(page);
  // Let fonts and late layout settle before measuring or capturing.
  await page.evaluate(() => document.fonts.ready);
};
