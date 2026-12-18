import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

import { acceptConfirm, openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import {
  adminSession,
  listeningSession,
  listenItem,
  spoken,
  wibDay,
} from "./support/mock-api";

// "Menyimak": one audio in five steps (mock "Menyimak satu audio"), Bunyi
// mirip in Pelafalan, and the admin bank. Headless runs make no sound;
// window.__spoken tells the test what was played.

const putar = (page: Page) =>
  page.getByRole("button", { name: "Putar", exact: true }).first();

const lastSpoken = async (page: Page) => {
  const s = await spoken(page);
  return s[s.length - 1];
};

const ITEMS = [
  listenItem("today", { title: "Rina dan Dan sebelum rapat" }),
  listenItem("old", { day: wibDay(1), title: "Konfirmasi ke tim" }),
  listenItem("mono", {
    day: wibDay(2),
    type: "monolog",
    title: "Memesan ruang rapat",
  }),
];
const LINES = ITEMS[0].lines.map((l) => l.text);

const audioSession = {
  mock: {
    session: listeningSession,
    progress: { level: "pre" },
    listeningItems: ITEMS,
  },
};

test.describe("pelajar", () => {
  test.use(audioSession);
  test.describe.configure({ timeout: 90_000 });

  test("beranda: hari ini, kartu minggu ini, sebelumnya per hari", async ({
    page,
  }) => {
    await openApp(page, "/listening");
    await expect(
      page.getByRole("heading", { name: "Menyimak", level: 2 }),
    ).toBeVisible();
    await expect(page.getByText("Rina dan Dan sebelum rapat")).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Mulai dengar" }),
    ).toHaveAttribute("href", "/listening/today");
    await expect(
      page.getByText("Checkpoint belum dikerjakan", { exact: true }),
    ).toBeVisible();
    await expect(page.getByText(/^0 dari \d hari menyimak$/)).toBeVisible();
    await expect(
      page.getByRole("listitem", { name: /hari ini: belum$/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Sebelumnya minggu ini" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /^Kemarin · / }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Konfirmasi ke tim.*Percakapan/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Memesan ruang rapat.*Belum/ }),
    ).toHaveAttribute("href", "/listening/mono");
    // No weekly audio any more.
    await expect(
      page.getByText("Audio minggu ini", { exact: true }),
    ).toHaveCount(0);
  });

  test("satu audio: lima langkah sampai hasil dan checkpoint", async ({
    page,
    api,
  }) => {
    await openApp(page, "/listening");
    await page.getByRole("link", { name: "Mulai dengar" }).click();
    await expect(page).toHaveURL(/\/listening\/today$/);

    // 1. Paham isi: every message plays at once, text closed.
    await expect(
      page.getByRole("heading", { name: "Paham isi", level: 1 }),
    ).toBeVisible();
    await expect(
      page.getByText("1 dari 5 · Rina dan Dan sebelum rapat"),
    ).toBeVisible();
    await expect.poll(() => spoken(page)).toEqual(LINES);
    await expect(page.getByText(LINES[1])).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Lanjut" })).toBeDisabled();
    await page.getByRole("button", { name: "Rencana rapat hari ini" }).click();
    await expect(page.getByText(/^Belum tepat\./)).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Laporan yang belum selesai/ }),
    ).toBeDisabled();
    await page.getByRole("button", { name: "Lanjut" }).click();

    // 2. Detail: two questions, one at a time; a message replays on tap.
    await expect(
      page.getByRole("heading", { name: "Detail", level: 1 }),
    ).toBeVisible();
    await expect(page.getByText("Soal 1 dari 2")).toBeVisible();
    await page.getByRole("button", { name: "Putar pesan 6 dari Dan" }).click();
    expect(await lastSpoken(page)).toBe(LINES[5]);
    await page.getByRole("button", { name: "Sore ini" }).click();
    await expect(page.getByText(/^Benar\./)).toBeVisible();
    await page.getByRole("button", { name: "Lanjut" }).click();
    await expect(page.getByText("Soal 2 dari 2")).toBeVisible();
    await page
      .getByRole("button", { name: "Angka penjualan dari Maya" })
      .click();
    await page.getByRole("button", { name: "Lanjut" }).click();

    // 3. Tangkap kata: two run-together words, two gaps.
    await expect(
      page.getByRole("heading", { name: "Tangkap kata", level: 1 }),
    ).toBeVisible();
    await expect(page.getByText("Sedang dikerjakan")).toBeVisible();
    // Phones show only the message worked on and its neighbours.
    await expect(
      page
        .getByRole("button", { name: /^Putar pesan \d/ })
        .filter({ visible: true }),
    ).toHaveCount(test.info().project.name === "mobile" ? 3 : 6);
    await page
      .getByRole("button", { name: "Putar Pesan Rina yang pertama" })
      .click();
    expect(await lastSpoken(page)).toBe(LINES[0]);
    await expect(page.getByRole("button", { name: "Periksa" })).toBeDisabled();
    await page.getByRole("textbox", { name: "Kata pertama" }).fill("Did");
    await page.getByRole("textbox", { name: "Kata kedua" }).fill("you");
    await page.getByRole("button", { name: "Periksa" }).click();
    await expect(
      page.getByText(/^Benar: "Did you"\. Sering terdengar seperti "didja"/),
    ).toBeVisible();
    // The message opens once its gap is checked.
    await expect(page.getByText(LINES[0])).toBeVisible();
    await page.getByRole("button", { name: "Lanjut" }).click();
    await expect(page.getByText("Pesan Dan yang pertama")).toBeVisible();
    await page.getByRole("textbox", { name: "Kata pertama" }).fill("going");
    await page.getByRole("textbox", { name: "Kata kedua" }).fill("too");
    await page.getByRole("button", { name: "Periksa" }).click();
    await expect(page.getByText(/^Jawabannya: "going to"/)).toBeVisible();
    await page.getByRole("button", { name: "Lanjut" }).click();

    // 4. Dikte: one message, marked word by word.
    await expect(
      page.getByRole("heading", { name: "Dikte", level: 1 }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: "Putar Pesan Dan yang kedua" })
      .click();
    expect(await lastSpoken(page)).toBe(LINES[3]);
    await page.getByRole("button", { name: "Pelan" }).click();
    await page
      .getByRole("textbox", { name: "Tulis yang kamu dengar." })
      .fill("I'm still waiting for the sales number from Maya.");
    await page.getByRole("button", { name: "Periksa" }).click();
    await expect(page.getByText("✓ 9 dari 10 kata benar (90%)")).toBeVisible();
    await page.getByRole("button", { name: "Lihat hasil" }).click();

    // 5. Hasil: scores, checkpoint, transcript with notes.
    await expect(
      page.getByRole("heading", { name: "Hasil", level: 1 }),
    ).toBeVisible();
    await expect(page.getByText("2 / 3")).toBeVisible();
    await expect(page.getByText("1 / 2")).toBeVisible();
    await expect(page.getByText("Checkpoint terpenuhi")).toBeVisible();
    await expect(page.getByText('✓ "Did you" tertangkap')).toBeVisible();
    await expect(page.getByText('✗ "going to" terlewat')).toBeVisible();
    await expect(page.getByText("✓ Dikte 90%")).toBeVisible();
    await expect(
      page.getByText("hold something up = menghambat"),
    ).toBeVisible();
    await expect
      .poll(() => api.laporan.map((l) => [l.jenis, l.skor, l.total]).sort())
      .toEqual([
        ["dengar_selesai", 2, 3],
        ["dikte_selesai", 9, 10],
      ]);

    await page.getByRole("link", { name: "Selesai" }).click();
    await expect(page).toHaveURL(/\/listening$/);
    await expect(page.getByText("Checkpoint lulus")).toBeVisible();
    await expect(page.getByText(/dikte terbaik 90%/)).toBeVisible();
  });

  test("ulangan: tersimpan saat Periksa, tidak dihitung checkpoint", async ({
    page,
    api,
  }) => {
    // Steps 1-4 with any answers; the dictation decides the score.
    const walk = async () => {
      await page
        .getByRole("button", { name: "Rencana rapat hari ini" })
        .click();
      await page.getByRole("button", { name: "Lanjut" }).click();
      await page.getByRole("button", { name: "Sore ini" }).click();
      await page.getByRole("button", { name: "Lanjut" }).click();
      await page
        .getByRole("button", { name: "Angka penjualan dari Maya" })
        .click();
      await page.getByRole("button", { name: "Lanjut" }).click();
      for (const [a, b] of [
        ["Did", "you"],
        ["going", "to"],
      ]) {
        await page.getByRole("textbox", { name: "Kata pertama" }).fill(a);
        await page.getByRole("textbox", { name: "Kata kedua" }).fill(b);
        await page.getByRole("button", { name: "Periksa" }).click();
        await page.getByRole("button", { name: "Lanjut" }).click();
      }
      await page
        .getByRole("textbox", { name: "Tulis yang kamu dengar." })
        .fill("I'm still waiting for the sales numbers from Maya.");
      await page.getByRole("button", { name: "Periksa" }).click();
    };
    const baru = () =>
      api.laporan
        .filter((l) => l.jenis === "dikte_selesai")
        .map((l) => (l.data as { baru?: boolean }).baru);

    await openApp(page, "/listening/today");
    await walk();
    await page.getByRole("button", { name: "Lihat hasil" }).click();
    await expect(page.getByText("Checkpoint terpenuhi")).toBeVisible();

    // The answer has been seen: a repeat is practice only.
    await page.getByRole("button", { name: "Ulangi dari awal" }).click();
    await walk();
    await expect.poll(baru).toEqual([true, false]);
    // Already saved at "Periksa": leaving asks nothing.
    await page.getByRole("button", { name: "Keluar" }).click();
    await expect(page).toHaveURL(/\/listening$/);

    // In-app, no reload: the mock server doesn't keep progress.
    await page.locator('a[href="/listening/today"]').first().click();
    await walk();
    await page.getByRole("button", { name: "Lihat hasil" }).click();
    await expect(page.getByText("Latihan ulang")).toBeVisible();
    await expect(
      page.getByText("Tidak dihitung untuk checkpoint (skor: 100%)."),
    ).toBeVisible();
  });

  test("Keluar di tengah alur minta konfirmasi", async ({ page }) => {
    await openApp(page, "/listening/old");
    await expect(
      page.getByRole("heading", { name: "Paham isi", level: 1 }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Keluar" }).click();
    await expect(page.getByText("Progres audio ini akan hilang")).toBeVisible();
    await acceptConfirm(page, "Keluar");
    await expect(page).toHaveURL(/\/listening$/);
  });

  test("link lama: Dikte dan Dengar ke beranda, Bunyi mirip ke Pelafalan", async ({
    page,
  }) => {
    await openApp(page, "/listening/dikte");
    await expect(page).toHaveURL(/\/listening$/);
    await openApp(page, "/listening/bunyi");
    await expect(page).toHaveURL(/\/pronunciation\?bagian=bunyi$/);
    await expect(page.getByText("Kata mana yang kamu dengar?")).toBeVisible();
  });

  test("Pelafalan › Bunyi mirip: hasil per bunyi dan link ke Bunyi sulit", async ({
    page,
  }) => {
    await openApp(page, "/pronunciation?bagian=bunyi");
    for (let i = 0; i < 20; i++) {
      await expect(
        page.getByText(new RegExp(`soal ${i + 1} ?/ ?20$`, "i")),
      ).toBeVisible();
      if (i === 0) await putar(page).click();
      const said = /^Say (\w+) again\.$/.exec(await lastSpoken(page))![1];
      const texts = await page
        .locator("button[data-word]")
        .evaluateAll((els) => els.map((e) => e.getAttribute("data-word")!));
      // The first 8 wrong on purpose, so some sounds need work.
      const choice = i < 8 ? texts.find((t) => t !== said)! : said;
      await page.getByRole("button", { name: choice, exact: true }).click();
      if (i === 0) {
        await page.getByRole("button", { name: "Dengar bedanya" }).click();
        const [a, b] = texts;
        await expect
          .poll(async () => (await spoken(page)).slice(-2))
          .toEqual([`Say ${a} again.`, `Say ${b} again.`]);
      }
      await page
        .getByRole("button", { name: i < 19 ? "Lanjut" : "Lihat hasil" })
        .click();
    }
    await expect(page.getByText("Per bunyi")).toBeVisible();
    await expect(page.getByText("12 dari 20 benar")).toBeVisible();
    await page
      .getByRole("link", { name: /Perlu latihan/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/pronunciation\?bagian=sounds/);
    await expect(
      page.getByText("Pasangan kata (beda arti)").first(),
    ).toBeVisible();
  });
});

test.describe("aksesibilitas", () => {
  test.use(audioSession);

  test("axe: beranda, soal, Tangkap kata, Hasil", async ({ page }) => {
    test.setTimeout(90_000);
    const check = async (where: string) => {
      const { violations } = await new AxeBuilder({ page })
        .include("main")
        .analyze();
      expect(
        violations.map((v) => `${v.id}: ${v.help}`),
        where,
      ).toEqual([]);
    };
    await openApp(page, "/listening");
    await check("beranda");
    await openApp(page, "/listening/today");
    await page
      .getByRole("button", { name: "Laporan yang belum selesai" })
      .click();
    await check("soal");
    for (const a of ["Sore ini", "Angka penjualan dari Maya"]) {
      await page.getByRole("button", { name: "Lanjut" }).click();
      await page.getByRole("button", { name: a }).click();
    }
    await page.getByRole("button", { name: "Lanjut" }).click();
    await check("Tangkap kata");
    for (const [a, b] of [
      ["did", "you"],
      ["going", "to"],
    ]) {
      await page.getByRole("textbox", { name: "Kata pertama" }).fill(a);
      await page.getByRole("textbox", { name: "Kata kedua" }).fill(b);
      await page.getByRole("button", { name: "Periksa" }).click();
      await page.getByRole("button", { name: "Lanjut" }).click();
    }
    await page
      .getByRole("textbox", { name: "Tulis yang kamu dengar." })
      .fill(LINES[3]);
    await page.getByRole("button", { name: "Periksa" }).click();
    await page.getByRole("button", { name: "Lihat hasil" }).click();
    await check("Hasil");
  });
});

test.describe("belum ada audio", () => {
  test.use({
    mock: {
      session: listeningSession,
      progress: { level: "pre" },
      listeningItems: [],
    },
  });

  test("menampilkan pesan, bukan error", async ({ page }) => {
    await openApp(page, "/listening");
    await expect(
      page.getByText("Audio minggu baru sedang disiapkan."),
    ).toBeVisible();
    await expect(
      page.getByText("Belum ada audio", { exact: true }),
    ).toBeVisible();
    // Nothing else this week either: no hint to try other audio.
    await expect(page.getByText(/coba audio sebelumnya/)).toHaveCount(0);
  });
});

test.describe("admin", () => {
  test.use({ mock: { session: adminSession } });

  test("harian saja: terbitkan, ubah, sembunyikan, hapus", async ({
    page,
    api,
  }) => {
    await page.goto("/admin/listening");
    await expect(page.getByText("Station draft")).toBeVisible();
    // Nothing to generate by hand: the server makes the items daily.
    await expect(page.getByRole("button", { name: /Generate/ })).toHaveCount(0);
    await expect(page.getByRole("combobox", { name: "Minggu" })).toHaveCount(0);
    await expect(
      page.getByText(/soal minggu lalu dihapus otomatis/),
    ).toBeVisible();

    const station = page.locator("li", { hasText: "Station draft" });
    await station.getByRole("button", { name: "Terbitkan" }).click();
    await expect
      .poll(() => api.listening.map((c) => c.call))
      .toContain("POST /admin/listening/bank1/publish");
    await expect(station.getByText("Terbit", { exact: true })).toBeVisible();

    await station.getByRole("button", { name: "Lihat isi" }).click();
    const content = page.getByRole("dialog", { name: /^Isi soal/ });
    await expect(content.getByText(/^1\. /).first()).toBeVisible();
    await content.getByRole("button", { name: "Tutup" }).click();
    await station.getByRole("button", { name: "Ubah" }).click();
    const form = page.getByRole("dialog", { name: /^Ubah soal/ });
    await form.getByLabel("Judul").fill("Edited title");
    await form.getByRole("button", { name: "Simpan" }).click();
    await expect(form).toHaveCount(0);
    await expect
      .poll(
        () =>
          api.listening.find((c) => c.call === "PATCH /admin/listening/bank1")
            ?.body,
      )
      .toMatchObject({ title: "Edited title" });

    const edited = page.locator("li", { hasText: "Edited title" });
    await edited.getByRole("button", { name: "Sembunyikan" }).click();
    await expect
      .poll(() => api.listening.map((c) => c.call))
      .toContain("POST /admin/listening/bank1/unpublish");
    await expect(
      edited.getByText("Disembunyikan", { exact: true }),
    ).toBeVisible();
    await edited.getByRole("button", { name: "Hapus" }).click();
    await acceptConfirm(page, "Hapus");
    await expect
      .poll(() => api.listening.map((c) => c.call))
      .toContain("DELETE /admin/listening/bank1");
    await expect(page.getByText("Edited title")).toHaveCount(0);
  });
});
