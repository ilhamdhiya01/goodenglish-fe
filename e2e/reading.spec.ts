import AxeBuilder from "@axe-core/playwright";

import {
  acceptConfirm,
  answerReadingQuiz,
  navLink,
  openApp,
  pickVocabType,
  rowAction,
} from "./support/app";
import { expect, test } from "./support/fixtures";
import {
  adminSession,
  lapor,
  readingSession,
  readingText,
  slowVoice,
  spoken,
  today,
  wibDay,
} from "./support/mock-api";

// "Bacaan": list → read → tap words → save to Ulang → listen → 5 questions.

test.describe("pelajar", () => {
  test.use({ mock: { session: readingSession, progress: { level: "pre" } } });
  test.describe.configure({ timeout: 90_000 });

  test("skor di bawah 4/5: belum selesai, soal boleh diulang sekali", async ({
    page,
    api,
  }) => {
    await openApp(page, "/reading/rt1");
    await page
      .getByRole("button", { name: /Selesai membaca · jawab 5 soal/ })
      .click();
    const answerWrong = () =>
      answerReadingQuiz(page, /Wrong 1/, "Salah", "rain");
    // The label is upper case wider (theme), as written on a phone.
    const notDone = page.getByText(/^belum selesai$/i);
    await answerWrong();
    await expect(notDone).toBeVisible();
    await page.getByRole("button", { name: "Ulangi soal (sekali)" }).click();
    await answerWrong();
    await expect(notDone).toBeVisible();
    // The one retry is used: only "Baca lagi" now.
    await expect(
      page.getByRole("button", { name: "Ulangi soal (sekali)" }),
    ).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Baca lagi" })).toBeVisible();
    // Both tries are scored, the text isn't done.
    await expect
      .poll(
        () =>
          (api.lastPut("reading") as { results?: unknown[] } | undefined)
            ?.results?.length,
      )
      .toBe(2);
    expect(
      (api.lastPut("reading") as { done?: object } | undefined)?.done ?? {},
    ).toEqual({});
  });

  test("daftar, baca, tap kata, simpan, soal, selesai", async ({
    page,
    api,
  }) => {
    await openApp(page, "/reading");
    await expect(
      page.getByRole("heading", { name: "Bacaan", level: 2, exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Bacaan (lain )?minggu ini/ }),
    ).toBeVisible();
    // Phone: today's text is a card without the status; the rest are rows.
    await expect(page.getByText("Belum dibaca").first()).toBeVisible();

    await page.getByRole("link", { name: /A rainy morning/ }).click();
    await expect(page).toHaveURL(/\/reading\/rt1$/);
    await expect(
      page.getByRole("heading", { name: "A rainy morning", level: 2 }),
    ).toBeVisible();

    // A word in neither Kosakata nor the glossary: asked once, then cached.
    await page.getByRole("button", { name: "quokka", exact: true }).click();
    const sheet = page.getByRole("dialog", { name: 'Arti kata "quokka"' });
    await expect(sheet.getByText("arti-quokka")).toBeVisible();
    await expect(sheet.getByText("Arti dari AI")).toBeVisible();
    // A noun: no verb forms.
    await expect(sheet.getByText(/^Bentuk:/)).toHaveCount(0);
    // Only admins can add a word for every learner.
    await expect(
      sheet.getByRole("button", { name: "Tambahkan untuk semua pelajar" }),
    ).toHaveCount(0);
    await sheet.getByRole("button", { name: "Simpan ke Ulang" }).click();
    await expect(
      sheet.getByText(/Disimpan sebagai kartu pribadi/),
    ).toBeVisible();
    await page.keyboard.press("Escape");

    await expect
      .poll(() => api.lastPut("custom") as { en: string }[] | undefined)
      .toEqual([
        expect.objectContaining({
          en: "quokka",
          id: "arti-quokka",
          level: "pre",
          week: 1,
          personal: true,
          source: "Bacaan: A rainy morning",
        }),
      ]);
    await expect
      .poll(
        () =>
          (api.lastPut("srs") as Record<string, unknown> | undefined)?.[
            "1:w:quokka"
          ],
      )
      .toEqual({ st: 0, due: today() + 1 });

    await page.getByRole("button", { name: "quokka", exact: true }).click();
    await expect(sheet.getByText(/Sudah ada di Ulang/)).toBeVisible();
    await page.keyboard.press("Escape");
    expect(
      api.reading.filter((c) => c.call === "POST /reading/lookup"),
    ).toHaveLength(1);

    // Glossary word: no server call.
    await page.getByRole("button", { name: "puddle", exact: true }).click();
    const gl = page.getByRole("dialog", { name: 'Arti kata "puddle"' });
    await expect(gl.getByText("genangan air")).toBeVisible();
    await expect(gl.getByText("Glosarium bacaan ini")).toBeVisible();
    await page.keyboard.press("Escape");

    // A word of this week (underlined), meaning from Kosakata.
    await page.getByRole("button", { name: "have", exact: true }).click();
    const kv = page.getByRole("dialog", { name: 'Arti kata "have"' });
    await expect(
      kv.getByText("punya / makan (mis. sarapan, makan siang)"),
    ).toBeVisible();
    await expect(kv.getByText(/Kosakata [AB][12] · .* minggu 1/)).toBeVisible();
    await page.keyboard.press("Escape");
    expect(
      api.reading.filter((c) => c.call === "POST /reading/lookup"),
    ).toHaveLength(1);

    // Translation and audio.
    await page.getByRole("button", { name: "Terjemahan paragraf 1" }).click();
    await expect(page.getByText(/Aku punya mainan quokka kecil/)).toBeVisible();
    await page.getByRole("button", { name: "Putar semua" }).click();
    await expect
      .poll(() => spoken(page))
      .toEqual(
        expect.arrayContaining([
          "I have a small quokka toy.",
          "It can be fun to jump in a puddle!",
        ]),
      );

    // The 5 questions.
    await page
      .getByRole("button", { name: /Selesai membaca · jawab 5 soal/ })
      .click();
    // Phone: one question at a time, each to be answered before the next.
    await expect(
      page.getByRole("button", { name: /^(Periksa jawaban|Soal berikutnya)$/ }),
    ).toBeDisabled();
    await answerReadingQuiz(page, /Right/, "Benar", "Puddles");
    await expect(page.getByText(/^Skor 5 ?\/ ?5$/)).toBeVisible();
    await expect(page.getByText(/1 kata disimpan ke Ulang/)).toBeVisible();
    await expect(page.getByText("Penjelasan 1.")).toBeVisible();

    await expect
      .poll(
        () =>
          (api.lastPut("reading") as { done?: object } | undefined)?.done ?? {},
      )
      .toHaveProperty("rt1");
    const doc = api.lastPut("reading") as {
      results: { score: number; savedWords: number; textId: string }[];
    };
    expect(doc.results[0]).toMatchObject({
      textId: "rt1",
      score: 5,
      savedWords: 1,
    });

    await page.getByRole("link", { name: "Kembali ke daftar" }).click();
    // Desktop shows a "Selesai" chip; the phone today-card says "✓ selesai".
    await expect(
      page
        .getByText(/^Selesai$|✓ selesai/)
        .filter({ visible: true })
        .first(),
    ).toBeVisible();

    // The private card in Kosakata › Jenis › Kataku (pribadi).
    // In-app navigation: the mock doesn't keep saved progress across reloads.
    await navLink(page, "Kosakata").filter({ visible: true }).first().click();
    await expect(page).toHaveURL(/\/vocab/);
    await pickVocabType(page, "Kataku (pribadi)");
    // The card renders its badges in two layouts; one is visible.
    await expect(
      page.getByText("Pribadi", { exact: true }).filter({ visible: true }),
    ).toHaveCount(1);
    await expect(
      page.getByText("Bacaan: A rainy morning").filter({ visible: true }),
    ).toHaveCount(1);
  });

  test("kata kerja dari AI: bentuk V2/V3 tampil dan ikut tersimpan", async ({
    page,
    api,
  }) => {
    await openApp(page, "/reading/rt1");
    await page.getByRole("button", { name: "jump", exact: true }).click();
    const sheet = page.getByRole("dialog", { name: 'Arti kata "jump"' });
    await expect(sheet.getByText("jump → jumped → jumped")).toBeVisible();
    await sheet.getByRole("button", { name: "Simpan ke Ulang" }).click();
    await expect
      .poll(() => api.lastPut("custom") as { en: string }[] | undefined)
      .toEqual([
        expect.objectContaining({ en: "jump", v2: "jumped", v3: "jumped" }),
      ]);
    // The AI's explanation is kept with the card.
    await expect
      .poll(
        () =>
          (
            api.lastPut("custom") as
              { note?: { core: string }; noteChecked?: boolean }[] | undefined
          )?.[0],
      )
      .toMatchObject({
        noteChecked: true,
        note: { core: "Jump artinya melompat." },
      });
  });

  test("axe: daftar, layar baca, popup kata, soal", async ({ page }) => {
    const check = async (where: string) => {
      const { violations } = await new AxeBuilder({ page })
        .include("main")
        .analyze();
      expect(
        violations.map((v) => `${v.id}: ${v.help}`),
        where,
      ).toEqual([]);
    };
    await openApp(page, "/reading");
    await check("daftar");
    await page.getByRole("link", { name: /A rainy morning/ }).click();
    await expect(
      page.getByRole("heading", { name: "A rainy morning", level: 2 }),
    ).toBeVisible();
    await check("baca");
    await page.getByRole("button", { name: "puddle", exact: true }).click();
    await expect(
      page.getByRole("dialog").getByText("genangan air"),
    ).toBeVisible();
    // Let the sheet's fade/slide-in finish (axe reads colors mid-animation).
    await page.waitForTimeout(500);
    const { violations } = await new AxeBuilder({ page })
      .include("[role=dialog]")
      .analyze();
    expect(
      violations.map(
        (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
      ),
    ).toEqual([]);
    await page.keyboard.press("Escape");
    await page
      .getByRole("button", { name: /Selesai membaca · jawab 5 soal/ })
      .click();
    await check("soal");
  });

  test("Putar semua: Berhenti lalu Lanjutkan dari kalimat itu", async ({
    page,
  }) => {
    const said = await slowVoice(page);
    await openApp(page, "/reading/rt1");
    const play = page.getByRole("button", {
      name: /^(Putar semua|Berhenti|Lanjutkan)$/,
    });
    // dispatchEvent: the voice-model toast may cover the button.
    await play.dispatchEvent("click");
    await expect.poll(async () => (await said()).length).toBe(3);
    await play.dispatchEvent("click");
    await expect(play).toHaveText("Lanjutkan");
    await play.dispatchEvent("click");
    await expect
      .poll(async () => (await said())[3])
      .toBe("It can be fun to jump in a puddle!");
    // Read to the end, it starts over.
    await expect(play).toHaveText("Putar semua", { timeout: 10_000 });
  });
});

// Bacaan harian: the server makes one text a day and sends this week's.
test.describe("lebih dari 6 kata sehari", () => {
  test.use({
    mock: {
      session: readingSession,
      progress: { level: "pre" },
      laporan: Array.from({ length: 6 }, (_, i) =>
        lapor("kata_ditandai", today(), { kunci: `1:w:x${i}`, sisa: 20 }),
      ),
    },
  });

  test("ditanya sebelum disimpan; Escape hanya menutup pertanyaannya", async ({
    page,
    api,
  }) => {
    await openApp(page, "/reading/rt1");
    await expect
      .poll(() => JSON.stringify(api.lastPut("plan") ?? ""))
      .toContain('"v2":true');
    await page.getByRole("button", { name: "quokka", exact: true }).click();
    const sheet = page.getByRole("dialog", { name: 'Arti kata "quokka"' });
    const save = sheet.getByRole("button", { name: "Simpan ke Ulang" });
    const ask = page.getByRole("alertdialog", {
      name: "Sudah 6 kata hari ini. Mau tambah lagi?",
    });

    await save.click();
    const no = ask.getByRole("button", { name: "Cukup dulu" });
    const yes = ask.getByRole("button", { name: "Lanjut" });
    await expect(yes).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(no).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(ask).toBeHidden();
    await expect(save).toBeVisible();
    expect(api.lastPut("custom")).toBeUndefined();

    await save.click();
    await yes.click();
    await expect(
      sheet.getByText(/Disimpan sebagai kartu pribadi/),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();

    // Agreed once: the next word is saved right away.
    await page.getByRole("button", { name: "jump", exact: true }).click();
    const jump = page.getByRole("dialog", { name: 'Arti kata "jump"' });
    await jump.getByRole("button", { name: "Simpan ke Ulang" }).click();
    await expect(
      jump.getByText(/Disimpan sebagai kartu pribadi/),
    ).toBeVisible();
  });
});

test.describe("bacaan harian", () => {
  test.use({
    mock: {
      session: readingSession,
      progress: { level: "pre" },
      readingTexts: [
        readingText("rd-old2", { day: wibDay(2), title: "Older ants" }),
        readingText("rd-old", { day: wibDay(1), title: "Yesterday's bees" }),
        readingText("rd-new", { title: "Today's whales" }),
      ],
    },
  });

  test("hanya bacaan harian, terbaru dulu, dan bisa dibaca", async ({
    page,
  }) => {
    await openApp(page, "/reading");
    const daily = page.getByRole("heading", { name: /Bacaan .*minggu ini/ });
    await expect(daily).toBeVisible();
    await expect(page.getByText(/Minggu \d|Teks A/)).toHaveCount(0);
    // In main: the phone top bar has a "Hari ini 2/5" chip too.
    const links = page
      .getByRole("main")
      .getByRole("link", { name: /Hari ini|Kemarin|Older ants/ });
    // Phone: today's text is a card, its link "Mulai membaca" named fully.
    await expect(links.nth(0)).toHaveAccessibleName(/Hari ini/);
    await expect(links.nth(0)).toHaveAccessibleName(/Today's whales/);
    await expect(links.nth(1)).toHaveAccessibleName(/Kemarin/);
    await expect(links.nth(2)).toHaveAccessibleName(/Older ants/);
    const { violations } = await new AxeBuilder({ page })
      .include("main")
      .analyze();
    expect(violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);

    await links.nth(0).click();
    await expect(
      page.getByText(/bacaan harian · hari ini/i).filter({ visible: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Today's whales", level: 2 }),
    ).toBeVisible();
  });
});

test.describe("belum ada bacaan", () => {
  test.use({
    mock: {
      session: readingSession,
      progress: { level: "pre" },
      readingTexts: [],
    },
  });

  test("menampilkan pesan, bukan error", async ({ page }) => {
    await openApp(page, "/reading");
    await expect(
      page.getByText(/Belum ada bacaan untuk level ini/),
    ).toBeVisible();
  });
});

test.describe("admin", () => {
  test.use({ mock: { session: adminSession } });

  test("harian saja: peringatan, terbitkan, ubah, sembunyikan, hapus", async ({
    page,
    api,
  }) => {
    await page.goto("/admin/reading");
    const warned = page.locator("li", { hasText: "Warned draft" });
    await expect(
      warned.getByText(
        'Jawaban soal "temukan kata" ("puddles") tidak ada di teks.',
      ),
    ).toBeVisible();
    // Nothing to write by hand: the server makes the texts daily.
    await expect(page.getByRole("button", { name: /Buat draf/ })).toHaveCount(
      0,
    );
    await expect(page.getByRole("combobox", { name: "Minggu" })).toHaveCount(0);

    // Publishing a draft with warnings asks first.
    await rowAction(page, warned, "Terbitkan");
    await expect(page.getByRole("alertdialog")).toContainText(
      "Yakin terbitkan?",
    );
    await acceptConfirm(page, "Terbitkan");
    await expect
      .poll(() => api.reading.map((c) => c.call))
      .toContain("POST /admin/reading/rd1/publish");
    // Published on purpose despite the warnings.
    expect(
      api.reading.find((c) => c.call === "POST /admin/reading/rd1/publish")
        ?.body,
    ).toEqual({ force: true });
    await expect(warned.getByText("Terbit", { exact: true })).toBeVisible();

    await warned.getByRole("button", { name: "Lihat isi" }).click();
    const content = page.getByRole("dialog", { name: /^Isi bacaan/ });
    await expect(content.getByText(/Kata target:/)).toBeVisible();
    await content.getByRole("button", { name: "Tutup" }).click();
    await warned.getByRole("button", { name: "Ubah" }).click();
    const form = page.getByRole("dialog", { name: /^Ubah bacaan/ });
    await form.getByLabel("Judul").fill("Edited reading");
    await form.getByRole("button", { name: "Simpan" }).click();
    await expect(form).toHaveCount(0);
    await expect
      .poll(
        () =>
          api.reading.find((c) => c.call === "PATCH /admin/reading/rd1")?.body,
      )
      .toMatchObject({ title: "Edited reading" });
    const patch = api.reading.find(
      (c) => c.call === "PATCH /admin/reading/rd1",
    )!.body as { words?: string[]; questions: unknown[] };
    expect(patch.words).toBeUndefined();
    expect(patch.questions).toHaveLength(5);

    const edited = page.locator("li", { hasText: "Edited reading" });
    await rowAction(page, edited, "Sembunyikan");
    await expect
      .poll(() => api.reading.map((c) => c.call))
      .toContain("POST /admin/reading/rd1/unpublish");
    await rowAction(page, edited, "Hapus");
    await acceptConfirm(page, "Hapus");
    await expect
      .poll(() => api.reading.map((c) => c.call))
      .toContain("DELETE /admin/reading/rd1");
    await expect(page.getByText("Edited reading")).toHaveCount(0);
  });
});

test.describe("admin: arti kata", () => {
  test.use({ mock: { session: adminSession } });

  test("arti kata dari AI bisa diubah dan dihapus", async ({ page, api }) => {
    await openApp(page, "/admin/reading");
    await page.getByRole("tab", { name: "Arti kata" }).click();
    const list = page.getByRole("list", { name: "Arti kata tersimpan" });
    const row = list.locator("li", { hasText: "went" });
    await expect(row).toContainText("The light went out.");
    await row.getByRole("button", { name: "Ubah" }).click();
    await row.getByLabel("Arti").fill("padam");
    await row.getByRole("button", { name: "Simpan" }).click();
    await expect
      .poll(
        () =>
          api.reading.find((c) => c.call === "PATCH /admin/word-meanings/wm1")
            ?.body,
      )
      .toMatchObject({ meaningId: "padam" });
    await expect(row).toContainText("= padam");
    await expect(row).toContainText("go → went → gone");

    await row.getByRole("button", { name: "Hapus" }).click();
    await acceptConfirm(page, "Hapus");
    await expect
      .poll(() => api.reading.map((c) => c.call))
      .toContain("DELETE /admin/word-meanings/wm1");
    await expect(
      page.getByText("Belum ada arti kata tersimpan di level ini."),
    ).toBeVisible();
  });
});

test.describe("admin: penjelasan kata", () => {
  test.use({ mock: { session: adminSession } });

  test("penjelasan dari AI bisa diubah, ditandai tidak perlu, dan dihapus", async ({
    page,
    api,
  }) => {
    await openApp(page, "/admin/reading");
    await page.getByRole("tab", { name: "Penjelasan" }).click();
    const list = page.getByRole("list", { name: "Penjelasan kata tersimpan" });
    const row = list.locator("li", { hasText: "lift" });
    await expect(row).toContainText("bahasa Inggris Amerika");
    await row.getByRole("button", { name: "Ubah" }).click();
    await row
      .getByLabel("Inti penjelasan")
      .fill("Lift artinya elevator (bahasa Inggris British).");
    await row.getByRole("button", { name: "Simpan" }).click();
    await expect
      .poll(
        () =>
          api.reading.find((c) => c.call === "PATCH /admin/word-notes/wn1")
            ?.body,
      )
      .toMatchObject({
        note: {
          core: "Lift artinya elevator (bahasa Inggris British).",
          use: [["We took the lift.", "Kami naik lift."]],
        },
      });
    await expect(row).toContainText("bahasa Inggris British");

    await row.getByRole("button", { name: "Hapus" }).click();
    await acceptConfirm(page, "Hapus");
    await expect
      .poll(() => api.reading.map((c) => c.call))
      .toContain("DELETE /admin/word-notes/wn1");
    await expect(
      page.getByText("Belum ada penjelasan kata di level ini."),
    ).toBeVisible();
  });
});

test.describe("admin: kata untuk semua pelajar", () => {
  // An admin reading as a learner does (admins get every menu).
  test.use({
    mock: {
      session: { ...readingSession, role: "admin" },
      progress: { level: "pre" },
    },
  });

  test("kata dari bacaan ditambahkan untuk semua pelajar level itu", async ({
    page,
    api,
  }) => {
    await openApp(page, "/reading/rt1");
    await page.getByRole("button", { name: "jump", exact: true }).click();
    const sheet = page.getByRole("dialog", { name: 'Arti kata "jump"' });
    await sheet
      .getByRole("button", { name: "Tambahkan untuk semua pelajar" })
      .click();
    await expect(
      sheet.getByText("Ditambahkan untuk semua pelajar level ini."),
    ).toBeVisible();
    expect(
      api.reading.find((c) => c.call === "POST /admin/shared-words")?.body,
    ).toMatchObject({
      level: "pre",
      en: "jump",
      meaningId: "arti-jump",
      v2: "jumped",
      v3: "jumped",
      example: expect.stringContaining("jump") as unknown,
      source: "Bacaan: A rainy morning",
    });
  });
});

test.describe("admin: kata bersama", () => {
  test.use({
    mock: {
      session: adminSession,
      sharedWords: [
        {
          id: "s1",
          level: "pre",
          type: "w",
          en: "hoist",
          pron: "HOIST",
          meaningId: "mengerek",
          example: "They hoisted the flag.",
          v2: "hoisted",
          v3: "hoisted",
          source: "Bacaan: Flag day",
          note: null,
        },
      ],
    },
  });

  test("kata bersama bisa diubah dan dihapus", async ({ page, api }) => {
    await openApp(page, "/admin/reading");
    await page.getByRole("tab", { name: "Kata bersama" }).click();
    const list = page.getByRole("list", { name: "Kata bersama tersimpan" });
    const row = list.locator("li", { hasText: "hoist" });
    await expect(row).toContainText("hoist → hoisted → hoisted");
    await expect(row).toContainText("Bacaan: Flag day");
    await row.getByRole("button", { name: "Ubah" }).click();
    await row.getByLabel("Arti").fill("menaikkan dengan tali");
    await row.getByRole("button", { name: "Simpan" }).click();
    await expect
      .poll(
        () =>
          api.reading.find((c) => c.call === "PATCH /admin/shared-words/s1")
            ?.body,
      )
      .toMatchObject({ meaningId: "menaikkan dengan tali", v2: "hoisted" });
    await expect(row).toContainText("= menaikkan dengan tali");

    await row.getByRole("button", { name: "Hapus" }).click();
    await acceptConfirm(page, "Hapus");
    await expect
      .poll(() => api.reading.map((c) => c.call))
      .toContain("DELETE /admin/shared-words/s1");
    await expect(
      page.getByText(/Belum ada kata bersama di level ini/),
    ).toBeVisible();
  });
});
