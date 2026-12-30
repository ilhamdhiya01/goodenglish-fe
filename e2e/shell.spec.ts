import {
  clickAccountAction,
  openAiPanel,
  openApp,
  openMore,
  openSettings,
} from "./support/app";
import { expect, test } from "./support/fixtures";
import {
  fullSession,
  limitedSession,
  ngobrolSession,
  readingSession,
} from "./support/mock-api";

// The page frame: every element of the old header / tabs / level cards /
// "Hari ini" bar is still reachable in at most two taps.

const MENUS = [
  "Rencana",
  "Kosakata",
  "Ulang",
  "Skenario",
  "Kesalahan umum",
  "Grammar",
  "Pelafalan",
  "Cheat sheet",
];

const isPhone = (w: number) => w < 700;

test("delapan menu tercapai dan yang aktif ditandai", async ({ page }) => {
  await openApp(page, "/plan");
  const phone = isPhone(page.viewportSize()!.width);
  const nav = page.getByRole("navigation", { name: "Menu utama" });
  for (const name of MENUS) {
    const direct = nav.getByRole("link", { name: new RegExp(`^${name}`) });
    if (await direct.isVisible()) continue;
    expect(phone, `${name} tidak terlihat di navigasi`).toBe(true);
    const more = await openMore(page);
    await expect(more.getByRole("link", { name })).toBeVisible();
    await page.keyboard.press("Escape");
  }
  await expect(nav.getByRole("link", { name: /^Rencana/ })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("aksi akun ada di menu ⋯ atau di Pengaturan (HP)", async ({ page }) => {
  await openApp(page, "/plan");
  const phone = isPhone(page.viewportSize()!.width);
  if (phone) {
    const settings = await openSettings(page);
    for (const name of ["Ekspor progres", "Impor progres", "Keluar"]) {
      await expect(
        settings.getByRole("button", { name: new RegExp(`^${name}`) }),
      ).toBeVisible();
    }
  } else {
    await page.getByRole("button", { name: "Menu akun" }).click();
    for (const name of ["Ekspor progres", "Impor progres", "Keluar"]) {
      await expect(page.getByRole("menuitem", { name })).toBeVisible();
    }
  }
});

test("pemilih level membuka keempat level dan mengganti level", async ({
  page,
}) => {
  await openApp(page, "/vocab");
  await page.getByRole("button", { name: /pilih level$/ }).click();
  const pemula = page
    .getByRole("menuitemradio", { name: /Beginner/ })
    .or(
      page
        .getByRole("dialog", { name: "Pilih level" })
        .getByRole("button", { name: /Beginner/ }),
    );
  await expect(pemula).toBeVisible();
  for (const name of [
    "A2 · Pre-intermediate",
    "B1 · Intermediate",
    "B2 · Upper-intermediate",
  ]) {
    await expect(page.getByText(name, { exact: true }).last()).toBeVisible();
  }
  await pemula.click();
  await expect(
    page.getByRole("button", { name: /^A1.*pilih level$/ }),
  ).toBeVisible();
});

test("Hari ini: chip di HP; di layar lebar angka di panel kanan menuju langkah berikutnya", async ({
  page,
}) => {
  await openApp(page, "/vocab");
  if (isPhone(page.viewportSize()!.width)) {
    await expect(
      page.getByRole("link", { name: /^Hari ini \d+\/\d+\s*, buka Rencana$/ }),
    ).toBeVisible();
    return;
  }
  const panel = page.getByRole("complementary", { name: "Panel samping" });
  await panel
    .getByRole("link", { name: /^Hari ini\s*\d+\/\d+ langkah →$/ })
    .click();
  // The day's first step is Ulang.
  await expect(page).toHaveURL(/\/review/);
});

test("panel kanan: Hari ini berisi checkpoint dan ujian; bisa disembunyikan dan diingat", async ({
  page,
}) => {
  await openApp(page, "/plan");
  test.skip(isPhone(page.viewportSize()!.width), "desktop frame");
  const panel = page.getByRole("complementary", { name: "Panel samping" });
  await expect(panel.getByRole("tab", { name: "Hari ini" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(panel.getByText(/^Checkpoint minggu \d+$/)).toBeVisible();
  // Only the requirements of the menus this token has.
  for (const name of [/^Kosakata/, /^Grammar/])
    await expect(
      panel.locator("summary").filter({ hasText: name }),
    ).toBeVisible();
  await expect(panel.getByText(/^Ujian akhir level [AB][12] · /)).toBeVisible();
  await page.getByRole("button", { name: "Sembunyikan panel kanan" }).click();
  await expect(panel).toHaveCount(0);
  await page.reload();
  await expect(page.getByText("Memuat…")).toHaveCount(0, { timeout: 15_000 });
  await expect(panel).toHaveCount(0);
  await page.getByRole("button", { name: "Tampilkan panel kanan" }).click();
  await expect(panel).toBeVisible();
});

test("tab halaman: satu per menu yang dibuka, kembali ke halaman terakhirnya, bisa dibuang", async ({
  page,
}) => {
  await openApp(page, "/plan");
  test.skip(isPhone(page.viewportSize()!.width), "desktop frame");
  const tabs = page.getByRole("navigation", { name: "Tab halaman" });
  await expect(tabs.getByRole("link")).toHaveCount(1);
  // The only tab can't be dropped.
  await expect(tabs.getByRole("button")).toHaveCount(0);
  const nav = page.getByRole("navigation", { name: "Menu utama" });
  await nav.getByRole("link", { name: /^Grammar/ }).click();
  await expect(tabs.getByRole("link")).toHaveCount(2);
  await expect(tabs.getByRole("link", { name: "Grammar" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  // /grammar opens its first section.
  await expect(page).toHaveURL(/\/grammar\/\w+/);
  const grammarUrl = page.url();
  await tabs.getByRole("link", { name: "Rencana" }).click();
  await expect(page).toHaveURL(/\/plan/);
  await tabs.getByRole("link", { name: "Grammar" }).click();
  await expect(page).toHaveURL(grammarUrl);
  // Dropping the open tab shows its neighbour.
  await tabs.getByRole("button", { name: "Buang tab Grammar" }).click();
  await expect(page).toHaveURL(/\/plan/);
  await expect(tabs.getByRole("link")).toHaveCount(1);
});

test("desktop: bar atas penuh berisi logo, jejak halaman, cari, level, panduan dan menu akun", async ({
  page,
}) => {
  await openApp(page, "/vocab");
  test.skip(isPhone(page.viewportSize()!.width), "desktop frame");
  const bar = page.getByRole("banner");
  await expect(
    bar.getByRole("link", { name: "GoodEnglish", exact: true }),
  ).toHaveAttribute("href", "/plan");
  const crumb = bar.getByRole("navigation", { name: "Jejak halaman" });
  await expect(crumb).toContainText("Pre-intermediate");
  await expect(crumb).toContainText("Kosakata");
  await expect(
    bar.getByRole("combobox", { name: "Cari kata di semua level" }),
  ).toBeVisible();
  await expect(bar.getByRole("button", { name: /pilih level$/ })).toBeVisible();
  await expect(bar.getByRole("button", { name: "Panduan" })).toBeVisible();
  await expect(bar.getByRole("button", { name: "Menu akun" })).toBeVisible();
  await page.goto("/grammar");
  await expect(crumb).toContainText("Grammar");
});

test("desktop: menu samping bisa diciutkan jadi rel ikon, dan diingat", async ({
  page,
}) => {
  await openApp(page, "/plan");
  test.skip(isPhone(page.viewportSize()!.width), "desktop frame");
  const side = page.getByRole("complementary", { name: "Navigasi" });
  const width = async () => (await side.boundingBox())!.width;
  expect(await width()).toBeGreaterThan(180);
  await page.getByRole("button", { name: "Ciutkan menu samping" }).click();
  await expect.poll(width).toBeLessThan(90);
  // Still every menu, named by its icon's label.
  const nav = page.getByRole("navigation", { name: "Menu utama" });
  await expect(nav.getByRole("link", { name: /^Kosakata/ })).toBeVisible();
  await page.reload();
  await expect(page.getByText("Memuat…")).toHaveCount(0, { timeout: 15_000 });
  expect(await width()).toBeLessThan(90);
  await page.getByRole("button", { name: "Lebarkan menu samping" }).click();
  await expect.poll(width).toBeGreaterThan(180);
});

test("blok profil: nama token dan level · minggu", async ({ page }) => {
  await openApp(page, "/plan");
  const w = page.viewportSize()!.width;
  test.skip(w >= 700 && w < 1100, "tablet: rel ikon, tanpa blok");
  const box = isPhone(w)
    ? await openMore(page)
    : page.getByRole("complementary", { name: "Navigasi" });
  await expect(box.getByText("E2E", { exact: true })).toBeVisible();
  // Token without an end date: no token line.
  await expect(box.getByText(/^Token/)).toHaveCount(0);
  // Fresh learner: no streak yet, so no badge.
  await expect(box.getByRole("img", { name: /hari beruntun/ })).toHaveCount(0);
});

test("tombol kembali ke atas muncul setelah menggulir", async ({ page }) => {
  await openApp(page, "/vocab");
  // aria-hidden while invisible, so not found by role until it shows.
  const top = page.locator('button[aria-label="Kembali ke atas"]:visible');
  await expect(top).toHaveCSS("opacity", "0");
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 3));
  await expect(top).toHaveCSS("opacity", "1");
  // Wider: at the page's right edge, not over the right panel.
  if (!isPhone(page.viewportSize()!.width)) {
    const panel = page.getByRole("complementary", { name: "Panel samping" });
    if (await panel.isVisible()) {
      const b = (await top.boundingBox())!;
      const p = (await panel.boundingBox())!;
      expect(b.x + b.width).toBeLessThan(p.x);
    }
  }
  await top.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(50);
});

test("Tanya AI: tombol di bar atas HP / tab di panel kanan", async ({
  page,
}) => {
  await openApp(page, "/plan");
  const panel = await openAiPanel(page);
  await expect(panel).toBeVisible();
  // Phone: a full-screen dialog that Escape closes. Wider: a tab of the
  // right panel, with no top-bar button of its own.
  if (isPhone(page.viewportSize()!.width)) {
    await page.keyboard.press("Escape");
    await expect(panel).toHaveCount(0);
  } else
    await expect(
      page.getByRole("banner").getByRole("button", { name: "Tanya AI" }),
    ).toHaveCount(0);
});

test("HP: Pengaturan di Lainnya; Tujuan, Tema dan Suara layar sendiri", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "mobile", "phone screens");
  await openApp(page, "/plan");
  const settings = await openSettings(page);
  const rows = settings.getByRole("button");
  // Lainnya: Tes penempatan (Menu lain), then Pengaturan in the mock's order.
  await expect(rows.nth(1)).toHaveText(/^Tujuan belajar/);
  await expect(rows.nth(2)).toHaveText(/^Tema/);
  await expect(rows.nth(3)).toHaveText(/^Kecepatan suara/);
  await settings.getByRole("button", { name: /^Tema/ }).click();
  const theme = page.getByRole("dialog", { name: "Tema" });
  await theme.getByRole("radio", { name: "Gelap" }).check();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "gelap");
  await theme.getByRole("button", { name: "Kembali" }).click();
  await expect(settings.getByText("Gelap")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test.describe("HP: Ngobrol Live di bar bawah", () => {
  test.use({
    mock: {
      session: {
        ...ngobrolSession,
        menus: [...readingSession.menus, "ngobrol"],
      },
    },
  });

  test("menggantikan Bacaan, yang pindah ke Lainnya", async ({
    page,
  }, info) => {
    test.skip(info.project.name !== "mobile", "phone bottom nav");
    // The narrowest phone: every label still fits on one line of its slot.
    await page.setViewportSize({ width: 320, height: 640 });
    await openApp(page, "/plan");
    const nav = page.getByRole("navigation", { name: "Menu utama" });
    await expect(nav.getByRole("link")).toHaveText([
      /Rencana$/,
      /Ulang$/,
      /Kosakata$/,
      /^Ngobrol$/,
    ]);
    const slots = await nav.locator(":scope > *").evaluateAll((els) =>
      els.map((el) => {
        const text = document.createRange();
        text.selectNodeContents(el.lastChild!);
        return {
          lines: text.getClientRects().length,
          free: el.clientWidth - text.getBoundingClientRect().width,
        };
      }),
    );
    expect(slots).toHaveLength(5);
    for (const { lines, free } of slots) {
      expect(lines).toBe(1);
      expect(free).toBeGreaterThanOrEqual(0);
    }

    const more = await openMore(page);
    await expect(more.getByRole("link").first()).toHaveText(/^Bacaan/);
    await expect(more.getByRole("link", { name: /Ngobrol/ })).toHaveCount(0);
    await nav.getByRole("link", { name: "Ngobrol" }).click();
    await expect(page).toHaveURL(/\/ngobrol$/);
    await expect(more).toHaveCount(0);
    // Ngobrol Live is a focus screen: no bottom nav until "Kembali".
    await expect(nav).toBeHidden();
    await page.getByRole("button", { name: "Kembali" }).click();
    await expect(page).toHaveURL(/\/plan$/);
    await expect(nav.getByRole("link", { name: "Ngobrol" })).toBeVisible();
  });
});

test.describe("token terbatas", () => {
  test.use({ mock: { session: limitedSession } });

  test("semua menu muat tanpa Lainnya; aksi akun di menu ⋯", async ({
    page,
  }) => {
    await openApp(page, "/plan");
    const nav = page.getByRole("navigation", { name: "Menu utama" });
    await expect(nav.getByRole("link")).toHaveCount(3);
    await expect(page.getByRole("button", { name: "Lainnya" })).toHaveCount(0);
    await clickAccountAction(page, "Impor progres");
    await expect(page.getByRole("button", { name: "Tanya AI" })).toHaveCount(0);
    await expect(page.getByRole("tab", { name: "Tanya AI" })).toHaveCount(0);
    // Phone: no Lainnya, so Tes penempatan is in Pengaturan.
    if (isPhone(page.viewportSize()!.width))
      await expect(
        (await openSettings(page)).getByRole("button", {
          name: "Tes penempatan",
        }),
      ).toBeVisible();
  });
});

test("kecepatan halaman dikirim saat halaman disembunyikan", async ({
  page,
}) => {
  await openApp(page, "/vocab");
  const sent = page.waitForRequest(
    (r) => r.url().endsWith("/api/v1/vitals") && r.method() === "POST",
  );
  // Like switching apps on a phone: the page becomes hidden.
  await page.evaluate(() => {
    Object.defineProperty(document, "visibilityState", { value: "hidden" });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  const body = (await sent).postDataJSON();
  expect(body.path).toBe("/vocab");
  expect(body.metrics.map((m: { name: string }) => m.name)).toEqual(
    expect.arrayContaining(["TTFB", "FCP"]),
  );
});

// "Akun Google": only when the backend has Google sign-in on.
test.describe("Akun Google", () => {
  test.use({ mock: { google: true } });

  test("belum tertaut: tombol tautkan menuju Google", async ({ page }) => {
    await openApp(page, "/plan");
    await clickAccountAction(page, "Akun Google");
    const dialog = page.getByRole("dialog", { name: "Akun Google" });
    await page.route("**/auth/google/link", (r) => r.fulfill({ body: "g" }));
    await dialog.getByRole("button", { name: "Tautkan akun Google" }).click();
    await expect(page).toHaveURL(/\/auth\/google\/link$/);
  });

  test("kembali dari Google: toast lalu URL bersih", async ({ page }) => {
    await openApp(page, "/plan?google=linked");
    await expect(page.getByText("Akun Google tertaut")).toBeVisible();
    await expect(page).toHaveURL(/\/plan$/);
  });
});

test.describe("Akun Google tertaut", () => {
  test.use({
    mock: {
      google: true,
      session: { ...fullSession, googleEmail: "budi@gmail.com" },
    },
  });

  test("lepas tautan setelah konfirmasi", async ({ page, api }) => {
    await openApp(page, "/plan");
    await clickAccountAction(page, "Akun Google");
    const dialog = page.getByRole("dialog", { name: "Akun Google" });
    await expect(dialog.getByText("budi@gmail.com")).toBeVisible();
    await dialog.getByRole("button", { name: "Lepas tautan" }).click();
    await page
      .getByRole("alertdialog")
      .getByRole("button", { name: "Lepas tautan" })
      .click();
    await expect(page.getByText("Tautan Google dilepas")).toBeVisible();
    await expect(
      dialog.getByRole("button", { name: "Tautkan akun Google" }),
    ).toBeVisible();
    expect(api.google).toEqual(["unlink"]);
  });
});

test("Akun Google tersembunyi bila fitur mati", async ({ page }) => {
  await openApp(page, "/plan");
  if (page.viewportSize()!.width < 700) {
    const settings = await openSettings(page);
    await expect(
      settings.getByRole("button", { name: /^Akun Google/ }),
    ).toHaveCount(0);
  } else {
    await page.getByRole("button", { name: "Menu akun" }).click();
    await expect(
      page.getByRole("menuitem", { name: "Akun Google" }),
    ).toHaveCount(0);
  }
});
