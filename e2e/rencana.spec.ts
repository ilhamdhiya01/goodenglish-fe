import type { Page } from "@playwright/test";

import {
  acceptConfirm,
  beCard,
  markKnown,
  openApp,
  roleplaySettings,
} from "./support/app";
import { expect, test } from "./support/fixtures";
import {
  ALL_MENUS,
  checkpointLulus,
  fullSession,
  lapor,
} from "./support/mock-api";

// Rencana harian: steps from the activity log (never from opening a page),
// duration, streak, the weekly checkpoint, and old data.

const MONDAY = "2026-11-16T09:00:00";
const TUESDAY = "2026-11-17T09:00:00";
const WEDNESDAY = "2026-11-18T09:00:00";
const THURSDAY = "2026-11-19T09:00:00";
const SATURDAY = "2026-11-14T09:00:00";
const dayOf = (iso: string) => Math.floor(Date.parse(iso) / 86400000);

const isPhone = (page: Page) => page.viewportSize()!.width < 700;
// The steps are the balls (radios) of the orbit, named "Kata · 2/6" or
// "Ulang, selesai" (every screen width).
const orbit = (page: Page) =>
  page.getByRole("radiogroup", { name: "Langkah hari ini" });
const langkah = (page: Page) => orbit(page).getByRole("radio");
const step = (page: Page, name: string) =>
  orbit(page).getByRole("radio", { name: new RegExp(`^${name}`) });
/** The step shows this (its progress, or "selesai"). */
const expectStep = (page: Page, name: string, text: string) =>
  expect(step(page, name)).toHaveAccessibleName(new RegExp(text, "i"));
/** Opens a step: turn the orbit to it and press "Buka". */
const openStep = async (page: Page, name: string) => {
  await step(page, name).click();
  await page.getByRole("button", { name: "Buka", exact: true }).click();
};
/** The duration: phones, a chip that opens the choices; wider, a switch in
 * the tab row. */
const pickDurasi = async (page: Page, d: number) => {
  if (isPhone(page)) {
    await page.getByRole("button", { name: /^\d+ mnt$/ }).click();
    await page.getByRole("menuitemradio", { name: `${d} menit` }).click();
  } else await page.getByRole("button", { name: `${d} mnt` }).click();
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
// Goal "kerja": pre rotates standup → smalltalk.
test.describe("tautan langkah dalam aplikasi", () => {
  test.use({
    mock: {
      session: semua,
      progress: {
        level: "pre",
        weeks: { pre: "2" },
        plan: { tujuan: "kerja" },
      },
    },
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
    await expect(
      isPhone(page)
        ? page.getByText("0/6 langkah", { exact: true })
        : page.getByRole("link", { name: /^Hari ini\s*0\/6 langkah →$/ }),
    ).toBeVisible();
    await expect(langkah(page)).toHaveCount(6);
    await expect(page.getByText("Selesai", { exact: true })).toHaveCount(0);
    await expect(
      // "Mulai" while nothing is done yet, then "Lanjut".
      page.getByRole("button", { name: "Mulai: Ulang" }),
    ).toBeVisible();

    await pickDurasi(page, 15);
    await expect(langkah(page)).toHaveCount(4);
    await pickDurasi(page, 40);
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
    // The form shows while the Pakai ball is in front of the orbit.
    await step(page, "Pakai").click();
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
    await step(page, "Pakai").click();
    await expect(
      page.locator("#pakai").getByText("I went to the office."),
    ).toBeVisible();
    await expectStep(page, "Pakai", "selesai");
  });

  test("Kata: hitungan naik saat menandai, turun saat dibatalkan", async ({
    page,
  }) => {
    await at(page, MONDAY);
    await expectStep(page, "Kata", "0/6");
    await page.goto("/vocab");
    await markKnown(await beCard(page));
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
    await (
      await beCard(page)
    )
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
    await page.getByRole("button", { name: "Menu rencana" }).click();
    await page
      .getByRole("menuitem", { name: "Mulai ulang minggu ini" })
      .click();
    await acceptConfirm(page, "Mulai ulang");
    await expect
      .poll(() => JSON.stringify(api.lastPut("plan") ?? {}))
      .toContain('"mulai":');
  });
});

// Six words of another week don't finish the step: this week's words are
// still needed, so marking them isn't questioned.
test.describe("kata minggu lain", () => {
  test.use({
    mock: {
      session: semua,
      progress: { level: "pre", weeks: { pre: "1" } },
      laporan: Array.from({ length: 6 }, (_, i) =>
        lapor(
          "kata_ditandai",
          dayOf(MONDAY),
          { kunci: `2:w:x${i}`, sisa: 20 },
          { week: 2 },
        ),
      ),
    },
  });

  test("kata yang masih dibutuhkan misi tidak ditanya", async ({ page }) => {
    await at(page, MONDAY);
    await expectStep(page, "Kata", "0/6");
    await page
      .getByRole("link", { name: /^Kosakata/ })
      .first()
      .click();
    await markKnown(await beCard(page));
    await page
      .getByRole("link", { name: /^Rencana/ })
      .first()
      .click();
    await expectStep(page, "Kata", "1/6");
  });
});

// 29 cards answered and two due: 31 today, one more than the daily limit.
test.describe("antrean Ulang penuh", () => {
  const T = dayOf(MONDAY);
  test.use({
    mock: {
      session: semua,
      progress: {
        level: "pre",
        weeks: { pre: "1" },
        known: { "1:w:be": 1, "1:w:have": 1 },
        srs: {
          "1:w:be": { st: 1, due: T },
          "1:w:have": { st: 1, due: T },
        },
        done: { day: T, n: 29 },
      },
    },
  });

  test("Kata boleh dilewati, dan langkahnya selesai", async ({ page, api }) => {
    await at(page, MONDAY);
    await step(page, "Kata").click();
    await page
      .getByRole("button", {
        name: "Antrean Ulang masih panjang · lewati kata baru hari ini",
      })
      .click();
    await expectStep(page, "Kata", "selesai");
    await expect
      .poll(() => api.laporan.map((l) => l.jenis))
      .toContain("langkah_dilewati");
  });
});

test.describe("orbit digeser", () => {
  test.use({
    hasTouch: true,
    mock: { session: semua, progress: { level: "pre", weeks: { pre: "1" } } },
  });

  test("mouse: tarik ke kiri = langkah berikutnya, lepas di atas bola tidak memilihnya", async ({
    page,
  }) => {
    await at(page, MONDAY);
    await expect(langkah(page).nth(0)).toBeChecked();
    const b = (await langkah(page).nth(0).boundingBox())!;
    const [x, y] = [b.x + b.width / 2, b.y + b.height / 2];
    await page.mouse.move(x, y);
    await page.mouse.down();
    // The ball stays under the mouse, so the release lands on it.
    await page.mouse.move(x - 60, y, { steps: 6 });
    await page.mouse.up();
    await expect(langkah(page).nth(1)).toBeChecked();
    // A plain click still picks a ball.
    await langkah(page).nth(0).click();
    await expect(langkah(page).nth(0)).toBeChecked();
  });

  test("jari: ke samping memutar orbit, ke atas tidak", async ({ page }) => {
    await at(page, MONDAY);
    await expect(langkah(page).nth(0)).toBeChecked();
    const cdp = await page.context().newCDPSession(page);
    const swipe = async (dx: number, dy: number) => {
      const b = (await orbit(page).boundingBox())!;
      const [x, y] = [b.x + b.width / 2, b.y + b.height * 0.9];
      const send = (type: "touchStart" | "touchMove" | "touchEnd", k = 0) =>
        cdp.send("Input.dispatchTouchEvent", {
          type,
          touchPoints:
            type === "touchEnd" ? [] : [{ x: x + dx * k, y: y + dy * k }],
        });
      await send("touchStart");
      for (let i = 1; i <= 8; i++) await send("touchMove", i / 8);
      await send("touchEnd");
    };
    await swipe(-90, 0);
    await expect(langkah(page).nth(1)).toBeChecked();
    await swipe(90, 0);
    await expect(langkah(page).nth(0)).toBeChecked();
    // Last: the page glides on after it, so the ring isn't where it was.
    await swipe(0, -120);
    await expect(langkah(page).nth(0)).toBeChecked();
  });
});

test.describe("kepala", () => {
  test.use({
    mock: {
      session: { ...semua, menus: [...semua.menus, "progress" as const] },
      progress: { level: "pre", weeks: { pre: "1" } },
    },
  });

  test("sapaan, baris tanggal, tab Minggu ini dan Progres", async ({
    page,
  }) => {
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
    // Phones: the line over the orbit; wider, the avatar's streak badge.
    await expect(
      isPhone(page)
        ? page.getByText(/Streak\s*1\s*hari/).filter({ visible: true })
        : page.getByRole("img", { name: "1 hari beruntun" }).first(),
    ).toBeVisible();
  });
});

test.describe("checkpoint", () => {
  const SAT = dayOf(SATURDAY);

  test.describe("belum lulus", () => {
    test.use({
      mock: { session: semua, progress: { level: "pre", weeks: { pre: "1" } } },
    });

    // One view of the checkpoint on every width: the right panel, or the
    // page itself on phones.
    const rows = (page: Page) =>
      isPhone(page)
        ? page.locator("main")
        : page.getByRole("complementary", { name: "Panel samping" });

    test("hari biasa: daftar checkpoint tetap tampil", async ({ page }) => {
      await at(page, TUESDAY);
      await expect(page.getByText(/^Checkpoint minggu/)).toBeVisible();
      const kosakata = rows(page)
        .locator("summary")
        .filter({ hasText: /^Kosakata/ });
      await expect(kosakata).toContainText("belum");
      // Open: what to do, where it stands, and the way there.
      await kosakata.click();
      await expect(
        rows(page).getByText(/kerjakan Tes cepat "Minggu ini"/),
      ).toBeVisible();
      await expect(rows(page).getByText("belum dikerjakan")).toBeVisible();
      await expect(
        rows(page).getByRole("link", { name: "Kerjakan →" }),
      ).toHaveAttribute("href", "/vocab?tes");
    });

    test("Kerjakan Grammar: langsung ke latihan hari ini", async ({ page }) => {
      await at(page, TUESDAY);
      await rows(page)
        .locator("summary")
        .filter({ hasText: /^Grammar/ })
        .click();
      const link = rows(page).getByRole("link", { name: "Kerjakan →" });
      // Today's practice: a Grammar page, one kind, one set.
      const href = (await link.getAttribute("href"))!;
      const m = href.match(
        /^\/grammar\/(\w+)\?latihan=(mc|order|type)&set=(\w+)$/,
      );
      expect(m, href).not.toBeNull();
      await link.click();
      await expect(page).toHaveURL(new RegExp(`/grammar/${m![1]}$`));
      const pill = { mc: /^1 · /, order: /^2 · /, type: /^3 · / }[
        m![2] as "mc" | "order" | "type"
      ];
      const stage = page.getByRole("button", { name: pill });
      await expect(stage).toHaveAttribute("aria-pressed", "true");
      await expect(stage).toBeInViewport();
      await expect(page.getByText("Soal 1 / 20")).toBeVisible();
    });

    test("Jumat: langkah Tes cepat membuka tes minggu ini", async ({
      page,
    }) => {
      await at(page, "2026-11-20T09:00:00");
      await step(page, "Tes cepat").click();
      await expect(page.getByText("Ikut checkpoint · Kosakata")).toBeVisible();
      await page.getByRole("button", { name: "Buka", exact: true }).click();
      await expect(
        page.getByRole("dialog", { name: "Tes cepat" }),
      ).toBeVisible();
      await expect(page).toHaveURL(/\/vocab$/);
    });

    test("latihan grammar berganti tiap hari", async ({ page }) => {
      const bentuk = async () => {
        await step(page, "Bentuk").click();
        return page
          .getByText(/^(Pilihan ganda|Susun kata|Ketik) · /)
          .first()
          .textContent();
      };
      await at(page, MONDAY);
      const senin = await bentuk();
      await page.clock.setFixedTime(new Date(TUESDAY));
      await page.reload();
      const selasa = await bentuk();
      expect(senin).toBeTruthy();
      expect(selasa).not.toBe(senin);
    });

    test("akhir pekan: hanya Ulang; checkpoint menyebut yang kurang", async ({
      page,
    }) => {
      await at(page, SATURDAY);
      await expect(langkah(page)).toHaveCount(1);
      await expect(page.getByText(/^Checkpoint minggu/)).toBeVisible();
      // Each requirement says "belum" itself.
      for (const name of [/^Kosakata/, /^Grammar/, /^Menyimak/, /^Tugas nyata/])
        await expect(
          rows(page).locator("summary").filter({ hasText: name }),
        ).toContainText("belum");
    });
  });

  test.describe("lulus", () => {
    test.use({
      mock: {
        session: semua,
        // Goal "kerja": week 1's scenario is standup, as in the reports.
        progress: {
          level: "pre",
          weeks: { pre: "1" },
          plan: { tujuan: "kerja" },
        },
        laporan: checkpointLulus(SAT),
      },
    });

    test("lulus, pindah ke minggu berikutnya", async ({ page, api }) => {
      await at(page, SATURDAY);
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

// Gegi menyapa: Gegi's word above the orbit, from the plan's days alone.
test.describe("Gegi menyapa", () => {
  const WED = dayOf(WEDNESDAY);
  const full = { b1: true, b2: true, b3: true };
  const core = (page: Page) => page.locator("img[data-gegi]");
  const daysOf = (...ago: number[]) =>
    Object.fromEntries(ago.map((a) => [WED - a, full]));

  test.describe("balik setelah lama", () => {
    test.use({
      mock: {
        session: semua,
        progress: {
          level: "pre",
          weeks: { pre: "1" },
          plan: { days: daysOf(10) },
        },
        versionedProgress: true,
      },
    });

    test("lembar ke Ulang, sekali sehari", async ({ page, api }) => {
      await at(page, WEDNESDAY);
      const sheet = page.getByRole("dialog", { name: "Lama nggak ketemu!" });
      await expect(
        sheet.getByText(/Sudah 10 hari kamu nggak mampir/),
      ).toBeVisible();
      await expect(sheet.locator('img[data-gegi="sedih"]')).toBeVisible();
      await sheet.getByRole("button", { name: "Mulai Ulang" }).click();
      await expect(page).toHaveURL(/\/review$/);
      // Saved in the token, not in this browser.
      await expect
        .poll(() => api.lastPut("guide"))
        .toMatchObject({ sapaan: WED });
      await page.goto("/plan");
      await expect(orbit(page)).toBeVisible();
      await expect(
        page.getByRole("dialog", { name: "Lama nggak ketemu!" }),
      ).toHaveCount(0);
    });

    test.describe("sudah ditutup di perangkat lain", () => {
      test.use({
        mock: {
          session: semua,
          progress: {
            level: "pre",
            weeks: { pre: "1" },
            plan: { days: daysOf(10) },
            guide: { sapaan: WED },
          },
        },
      });

      test("tidak muncul lagi hari itu", async ({ page }) => {
        await at(page, WEDNESDAY);
        await expect(orbit(page)).toBeVisible();
        await expect(
          page.getByRole("dialog", { name: "Lama nggak ketemu!" }),
        ).toHaveCount(0);
      });
    });
  });

  test.describe("streak putus", () => {
    test.use({
      mock: {
        session: semua,
        progress: {
          level: "pre",
          weeks: { pre: "1" },
          plan: { days: daysOf(3, 4, 5) },
        },
      },
    });

    test("sedih sekali, lalu ajakan kecil", async ({ page }) => {
      await at(page, WEDNESDAY);
      await expect(
        page.getByRole("status").filter({ hasText: "streak 3 hari putus" }),
      ).toBeVisible();
      await expect(core(page)).toHaveAttribute("data-gegi", "sedih");
    });
  });

  test.describe("sore belum belajar", () => {
    test.use({
      mock: {
        session: semua,
        progress: {
          level: "pre",
          weeks: { pre: "1" },
          plan: { days: daysOf(1, 2) },
        },
        versionedProgress: true,
      },
    });

    test("jam 18: ajakan; × menutup sampai besok", async ({ page }) => {
      // The app reads the hour in the token's zone (WIB); CI runs in UTC.
      await at(page, "2026-11-18T18:00:00+07:00");
      const bubble = page
        .getByRole("status")
        .filter({ hasText: "belum aman hari ini" });
      await expect(bubble).toContainText("Streak 2 harimu belum aman");
      await expect(bubble).toContainText("Mulai dari Ulang dulu");
      await expect(core(page)).toHaveAttribute("data-gegi", "bicara");
      await bubble.getByRole("button", { name: "Tutup sampai besok" }).click();
      await expect(bubble).toHaveCount(0);
      await expect(core(page)).toHaveAttribute("data-gegi", "biasa");
      await page.reload();
      await expect(orbit(page)).toBeVisible();
      await expect(page.getByText("belum aman hari ini")).toHaveCount(0);
    });

    test("pagi hari biasa: Gegi diam", async ({ page }) => {
      await at(page, WEDNESDAY);
      await expect(orbit(page)).toBeVisible();
      await expect(core(page)).toHaveAttribute("data-gegi", "biasa");
      await expect(
        page.getByRole("button", { name: "Tutup sampai besok" }),
      ).toHaveCount(0);
    });
  });
});
