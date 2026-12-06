import type { Page } from "@playwright/test";

import {
  acceptConfirm,
  markKnown,
  openApp,
  roleplaySettings,
} from "./support/app";
import { expect, test } from "./support/fixtures";
import { ALL_MENUS, checkpointLulus, fullSession } from "./support/mock-api";

// Rencana harian: steps from the activity log (never from opening a page),
// duration, streak, the Saturday–Monday checkpoint, and old data.

const MONDAY = "2026-11-16T09:00:00";
const TUESDAY = "2026-11-17T09:00:00";
const WEDNESDAY = "2026-11-18T09:00:00";
const THURSDAY = "2026-11-19T09:00:00";
const SATURDAY = "2026-11-14T09:00:00";
const dayOf = (iso: string) => Math.floor(Date.parse(iso) / 86400000);

const isPhone = (page: Page) => page.viewportSize()!.width < 700;
// Phones: the "Langkah hari ini" list. Wider: the steps are the balls
// (radios) of the orbit, named "Kata · 2/6" or "Ulang, selesai".
const orbit = (page: Page) =>
  page.getByRole("radiogroup", { name: "Langkah hari ini" });
const langkah = (page: Page) =>
  isPhone(page)
    ? page
        .getByRole("list", { name: "Langkah hari ini" })
        .locator(":scope > li")
    : orbit(page).getByRole("radio");
const step = (page: Page, name: string) =>
  isPhone(page)
    ? langkah(page).filter({ hasText: new RegExp(`^(\\d|✓)?${name}`) })
    : orbit(page).getByRole("radio", { name: new RegExp(`^${name}`) });
/** The step shows this (its progress, or "selesai"). */
const expectStep = (page: Page, name: string, text: string) =>
  isPhone(page)
    ? expect(step(page, name)).toContainText(text)
    : expect(step(page, name)).toHaveAccessibleName(new RegExp(text, "i"));
/** Opens a step: on a phone the row itself; wider, turn the orbit to it
 * and press "Buka". */
const openStep = async (page: Page, name: string) => {
  if (isPhone(page))
    return step(page, name).getByRole("button").first().click();
  await step(page, name).click();
  await page.getByRole("button", { name: "Buka", exact: true }).click();
};
/** Phone: the duration and "Mulai ulang minggu ini" sit in Atur. */
const atur = async (page: Page) => {
  if (isPhone(page))
    await page.getByRole("button", { name: "Atur hari ini" }).click();
};

// Every menu Rencana can use.
const semua = {
  ...fullSession,
  menus: [
    ...ALL_MENUS,
    "roleplay" as const,
    "listening" as const,
    "reading" as const,
  ],
};

const at = async (page: Page, iso: string) => {
  await page.clock.install({ time: new Date(iso) });
  await openApp(page, "/plan");
};

// Week 2: the week's scenario (smalltalk) isn't the level's first one.
test.describe("tautan langkah dalam aplikasi", () => {
  test.use({
    mock: { session: semua, progress: { level: "pre", weeks: { pre: "2" } } },
  });

  test("Buka → membawa ?s= ke Skenario (rute statis)", async ({ page }) => {
    await at(page, WEDNESDAY);
    await openStep(page, "Masuk");
    await expect(page).toHaveURL(/\/scenario\?s=smalltalk/);
    // The scenario picker (the page's only select); phone: its title.
    if ((page.viewportSize()?.width ?? 1280) < 700)
      await expect(
        page.getByRole("button", { name: /Small talk sebelum meeting/ }),
      ).toBeVisible();
    else await expect(page.locator("main select")).toHaveValue("smalltalk");
  });
});

test.describe("hari kerja", () => {
  test.use({
    mock: { session: semua, progress: { level: "pre", weeks: { pre: "1" } } },
  });

  test("membuka Rencana tidak mencentang apa pun; durasi 25 → 15 → 40", async ({
    page,
    api,
  }) => {
    await at(page, MONDAY);
    const phone = isPhone(page);
    await expect(
      phone
        ? page.getByText("0 dari 6 langkah · 25 menit")
        : page.getByRole("link", { name: /^Hari ini\s*0\/6 langkah$/ }),
    ).toBeVisible();
    await expect(langkah(page)).toHaveCount(6);
    await expect(page.getByText("Selesai", { exact: true })).toHaveCount(0);
    await expect(
      page.getByRole("button", {
        // Wider: "Mulai" while nothing is done yet, then "Lanjut".
        name: phone ? "Mulai Ulang" : "Mulai: Ulang",
      }),
    ).toBeVisible();

    await atur(page);
    await page.getByRole("button", { name: "15 menit" }).click();
    await expect(langkah(page)).toHaveCount(4);
    await page.getByRole("button", { name: "40 menit" }).click();
    await expect(langkah(page)).toHaveCount(8);
    await expect
      .poll(() => JSON.stringify(api.lastPut("plan") ?? {}))
      .toContain('"durasi":40');
    // Today's record is versioned: new days use the new rules.
    await expect
      .poll(() => JSON.stringify(api.lastPut("plan") ?? {}))
      .toContain('"v2":true');
  });

  test("Pakai: tiga kalimat dicek AI sekaligus", async ({ page, api }) => {
    await at(page, MONDAY);
    // Wider: the form shows while the Pakai ball is in front of the orbit.
    if (!isPhone(page)) await step(page, "Pakai").click();
    const pakai = page.locator("#pakai");
    await pakai.getByLabel("Kalimat 1").fill("I goed to the office.");
    await pakai.getByLabel("Kalimat 2").fill("She likes coffee.");
    await pakai.getByLabel("Kalimat 3").fill("We work from home on Friday.");
    await pakai.getByRole("button", { name: "Cek dengan AI" }).click();
    // One call for the three sentences.
    await expect.poll(() => api.checks.length).toBe(1);
    await expect(page.getByText("I went to the office.")).toBeVisible();
    await expectStep(page, "Pakai", "Selesai");
    await expect
      .poll(() => api.laporan.filter((l) => l.jenis === "kalimat_dicek").length)
      .toBe(3);

    // The results come back from the log after a reload.
    await page.reload();
    if (!isPhone(page)) await step(page, "Pakai").click();
    await expect(
      page.locator("#pakai").getByText("I went to the office."),
    ).toBeVisible();
    // Phones: the count is in the form's own heading; wider, the step is
    // marked done in the orbit.
    if (isPhone(page))
      await expect(page.locator("#pakai")).toContainText("3/3 kalimat");
    else await expectStep(page, "Pakai", "selesai");
  });

  test("Kata: hitungan naik saat menandai, turun saat dibatalkan", async ({
    page,
  }) => {
    await at(page, MONDAY);
    await expectStep(page, "Kata", "0/6");
    await page.goto("/vocab");
    await markKnown(page.locator("article").first());
    await page
      .getByRole("link", { name: /^Rencana/ })
      .first()
      .click();
    await expectStep(page, "Kata", "1/6");
    // In-app navigation (a reload would re-read the fixed mock progress).
    await page
      .getByRole("link", { name: /^Kosakata/ })
      .first()
      .click();
    await page
      .locator("article")
      .first()
      .getByRole("button", { name: "Hafal", exact: true })
      .click();
    await acceptConfirm(page, "Batalkan hafal");
    await page
      .getByRole("link", { name: /^Rencana/ })
      .first()
      .click();
    await expectStep(page, "Kata", "0/6");
  });

  test("Buka → dalam aplikasi membawa ?mode=pendek ke Main peran", async ({
    page,
  }) => {
    // Thursday's "Pakai" is a short roleplay. A client-side move, not a
    // fresh load: the page must still see the query.
    await at(page, THURSDAY);
    await openStep(page, "Pakai");
    await expect(page).toHaveURL(/\/scenario\/roleplay\/.+\?mode=pendek/);
    await roleplaySettings(page, (s) =>
      expect(
        s.getByRole("button", { name: /pendek · 6 giliran$/i }),
      ).toHaveAttribute("aria-pressed", "true"),
    );
  });

  test("Mulai ulang minggu ini: tanpa menghapus streak dan riwayat", async ({
    page,
    api,
  }) => {
    await at(page, MONDAY);
    if (isPhone(page)) {
      await atur(page);
      await page
        .getByRole("button", { name: "Mulai ulang minggu ini" })
        .click();
    } else {
      await page.getByRole("button", { name: "Menu rencana" }).click();
      await page
        .getByRole("menuitem", { name: "Mulai ulang minggu ini" })
        .click();
    }
    await acceptConfirm(page, "Mulai ulang");
    await expect
      .poll(() => JSON.stringify(api.lastPut("plan") ?? {}))
      .toContain('"mulai":');
  });
});

test.describe("kepala desktop", () => {
  test.use({
    mock: {
      session: { ...semua, menus: [...semua.menus, "progress" as const] },
      progress: { level: "pre", weeks: { pre: "1" } },
    },
  });

  test("desktop: sapaan, baris tanggal, tab Minggu ini dan Progres", async ({
    page,
  }) => {
    test.skip(isPhone(page), "desktop head");
    await at(page, MONDAY);
    await expect(
      page.getByRole("heading", { level: 2, name: "Selamat pagi" }),
    ).toBeVisible();
    await expect(page.getByText(/^Senin, 16 Nov · Minggu 1 · /)).toBeVisible();
    const tabs = page.getByRole("tablist", { name: "Bagian Rencana" });
    // "⋯" holds only "Mulai ulang"; weeks are changed in "Minggu ini".
    await page.getByRole("button", { name: "Menu rencana" }).click();
    await expect(page.getByRole("menuitemradio")).toHaveCount(0);
    await expect(
      page.getByRole("menuitem", { name: "Mulai ulang minggu ini" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");

    await tabs.getByRole("tab", { name: "Minggu ini" }).click();
    await expect(langkah(page)).toHaveCount(0);
    // The open week sits on top; the list holds only the other weeks.
    const weeks = page.getByRole("navigation", { name: "Pindah minggu" });
    await expect(weeks.getByRole("button", { name: /^1 · / })).toHaveCount(0);
    await weeks.getByRole("button", { name: /^2 · / }).click();
    await expect(page.getByText(/^Senin, 16 Nov · Minggu 2 · /)).toBeVisible();
    await expect(weeks.getByRole("button", { name: /^1 · / })).toBeVisible();
    await expect(weeks.getByRole("button", { name: /^2 · / })).toHaveCount(0);
    await tabs.getByRole("tab", { name: "Hari ini" }).click();
    await expect(langkah(page)).toHaveCount(6);
    await tabs.getByRole("tab", { name: "Progres" }).click();
    await expect(page).toHaveURL(/\/progress/);
  });
});

test.describe("menu mati", () => {
  test.use({
    mock: {
      session: {
        ...semua,
        menus: semua.menus.filter((m) => m !== "ai" && m !== "roleplay"),
      },
      progress: { level: "pre", weeks: { pre: "1" } },
    },
  });

  test("langkah dari menu yang mati tidak tampil", async ({ page }) => {
    await at(page, MONDAY);
    await expect(langkah(page)).toHaveCount(5);
    await expect(step(page, "Pakai")).toHaveCount(0);
  });
});

test.describe("data lama", () => {
  const MON = dayOf(MONDAY);
  test.use({
    mock: {
      progress: {
        level: "pre",
        weeks: { pre: "1" },
        // A day of the old Rencana (three blocks).
        plan: { days: { [MON]: { b1: true, b2: true, b3: true } } },
      },
    },
  });

  test("hari lama tetap dihitung untuk streak", async ({ page }) => {
    await at(page, TUESDAY);
    // The head is per screen width (phone / wider): the visible one.
    await expect(
      page.getByText(/Streak\s*1\s*hari/).filter({ visible: true }),
    ).toBeVisible();
  });
});

test.describe("checkpoint", () => {
  const SAT = dayOf(SATURDAY);

  test.describe("belum lulus", () => {
    test.use({
      mock: { session: semua, progress: { level: "pre", weeks: { pre: "1" } } },
    });

    test("akhir pekan: hanya Ulang; checkpoint menyebut yang kurang", async ({
      page,
    }) => {
      await at(page, SATURDAY);
      await expect(langkah(page)).toHaveCount(1);
      await expect(page.getByText(/^Checkpoint minggu/)).toBeVisible();
      const missing = page.getByText(
        "Belum lulus: Kosakata, Grammar, Menyimak, Tugas nyata. Boleh diulang besok, atau tetap lanjut.",
      );
      if (isPhone(page)) await expect(missing).toBeVisible();
      else {
        // The right panel: each requirement says "belum" itself, no extra
        // line repeating them.
        await expect(missing).toHaveCount(0);
        const panel = page.getByRole("complementary", {
          name: "Panel samping",
        });
        for (const name of [
          /^Kosakata/,
          /^Grammar/,
          /^Menyimak/,
          /^Tugas nyata/,
        ])
          await expect(panel.getByRole("link", { name })).toContainText(
            "belum",
          );
      }
    });
  });

  test.describe("lulus", () => {
    test.use({
      mock: {
        session: semua,
        progress: { level: "pre", weeks: { pre: "1" } },
        laporan: checkpointLulus(SAT, false),
      },
    });

    test("ringkasan tugas nyata, lulus, pindah ke minggu berikutnya", async ({
      page,
      api,
    }) => {
      await at(page, SATURDAY);
      const box = page.getByLabel(/Ringkasan tugas nyata/);
      await box.fill(Array.from({ length: 30 }, () => "word").join(" "));
      await expect(
        page.getByRole("button", { name: "Simpan ringkasan" }),
      ).toBeDisabled();
      await box.fill(Array.from({ length: 70 }, () => "word").join(" "));
      await page.getByRole("button", { name: "Simpan ringkasan" }).click();
      await expect(
        page.getByText("Lulus. Kamu siap ke minggu berikutnya."),
      ).toBeVisible();
      await expect
        .poll(() => JSON.stringify(api.lastPut("plan") ?? {}))
        .toContain('"lulus":');
      await page
        .getByRole("button", { name: "Pindah ke minggu berikutnya" })
        .click();
      await expect.poll(() => api.lastPut("weeks")).toMatchObject({ pre: "2" });
    });
  });
});
