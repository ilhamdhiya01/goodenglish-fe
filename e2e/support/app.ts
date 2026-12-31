import { expect, type Locator, type Page } from "@playwright/test";

// Everything that depends on WHERE the shell puts a control lives here, so a
// layout change (header icons → ⋯ menu, tabs → sidebar/bottom nav, ...) only
// touches these helpers, never the flows in e2e/*.spec.ts.

/** Open a route and wait until the shell has loaded session + progress. */
export const openApp = async (page: Page, path = "/plan") => {
  await page.goto(path);
  await expect(page.getByText("Memuat…")).toHaveCount(0, { timeout: 15_000 });
  await expect(page.locator("main, body").first()).toBeVisible();
};

/** Wait until nothing fades or slides in or out any more: halfway, axe reads
 * the text as too pale. Endless animations are left alone. */
export const settled = (page: Page) =>
  page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => a.effect?.getTiming().iterations !== Infinity)
        .map((a) => a.finished.catch(() => null)),
    ).then(() => undefined),
  );

const isPhone = (page: Page) => (page.viewportSize()?.width ?? 1280) < 700;

/** The global search field; on a phone it first opens the search screen. */
export const globalSearchInput = async (page: Page): Promise<Locator> => {
  if (isPhone(page))
    await page.getByRole("button", { name: "Cari kata" }).click();
  return page.getByRole("combobox", { name: "Cari kata di semua level" });
};

export const searchResults = (page: Page): Locator =>
  page.getByTestId("search-result");

/** Phone: the "Lainnya" page (menus that don't fit the bottom nav). */
export const openMore = async (page: Page): Promise<Locator> => {
  await page.getByRole("button", { name: "Lainnya" }).click();
  return page.getByRole("region", { name: "Lainnya" });
};

/** Phone: where the Pengaturan rows are: inline in Lainnya, or (four menus
 * or fewer) the Pengaturan screen from the top bar's ⋯. */
export const openSettings = async (page: Page): Promise<Locator> => {
  const more = page.getByRole("button", { name: "Lainnya" });
  if (await more.isVisible()) return openMore(page);
  await page.getByRole("button", { name: "Pengaturan", exact: true }).click();
  return page.getByRole("dialog", { name: "Pengaturan" });
};

/** Account actions live in the ⋯ menu (computer); on a phone in "Lainnya"
 * or, with four menus or fewer, in Pengaturan from the top bar's ⋯. */
export const clickAccountAction = async (page: Page, name: string) => {
  if (!isPhone(page)) {
    await page.getByRole("button", { name: "Menu akun" }).click();
    await page.getByRole("menuitem", { name }).click();
    return;
  }
  if (
    name === "Tes penempatan" &&
    (await page.getByRole("button", { name: "Lainnya" }).isVisible())
  ) {
    await (await openMore(page)).getByRole("button", { name }).click();
    return;
  }
  await (
    await openSettings(page)
  )
    .getByRole("button", { name: new RegExp(`^${name}`) })
    .click();
};

/** Ulang's "Sertakan kartu kesalahan" switch (phone: in the head's ⋯). */
export const toggleReviewMistakes = async (page: Page) => {
  if (!isPhone(page)) {
    await page
      .getByRole("switch", { name: /Sertakan kartu kesalahan/ })
      .click();
    return;
  }
  await page.getByRole("button", { name: "Opsi ulang" }).click();
  await page
    .getByRole("dialog", { name: "Opsi ulang" })
    .getByRole("switch", { name: /Sertakan kartu kesalahan/ })
    .click();
  await page.keyboard.press("Escape");
};

/** Grammar's Latihan soal, with a set running. Phone: the bar opens the
 * sets and tapping one (the first, or `set`) starts it; wider: "Mulai 20
 * soal" in the page. */
export const startPractice = async (page: Page, set = 0) => {
  if (isPhone(page)) {
    await page.getByRole("button", { name: /^Latihan soal · \d+ set/ }).click();
    await page
      .getByRole("dialog")
      .locator("button")
      .filter({ has: page.getByRole("progressbar") })
      .nth(set)
      .click();
    return;
  }
  await page.getByRole("button", { name: "Mulai 20 soal" }).first().click();
};

/** Bacaan's 5 questions (3 options, Benar/Salah, the word), then "Periksa
 * jawaban". Phone: one question per screen, "Soal berikutnya" between. */
export const answerReadingQuiz = async (
  page: Page,
  option: RegExp,
  trueFalse: "Benar" | "Salah",
  word: string,
) => {
  if (isPhone(page)) {
    const next = page.getByRole("button", { name: "Soal berikutnya" });
    for (let i = 0; i < 3; i++) {
      await page.getByRole("button", { name: option }).first().click();
      await next.click();
    }
    await page.getByRole("button", { name: trueFalse, exact: true }).click();
    await next.click();
    await page.getByRole("textbox", { name: "Jawabanmu" }).fill(word);
  } else {
    for (let i = 0; i < 3; i++)
      await page.getByRole("button", { name: option }).nth(i).click();
    await page
      .getByRole("button", { name: new RegExp(`${trueFalse}$`) })
      .first()
      .click();
    await page.getByRole("textbox", { name: "Jawaban soal 5" }).fill(word);
  }
  await page.getByRole("button", { name: "Periksa jawaban" }).click();
};

/** Main peran's setup options: in the page wider, behind "Pengaturan" (a
 * sheet) on a phone. Runs `check` with them in view, then closes it. */
export const roleplaySettings = async (
  page: Page,
  check: (scope: Page | Locator) => Promise<void>,
) => {
  if (!isPhone(page)) return check(page);
  await page.getByRole("button", { name: /^Pengaturan/ }).click();
  await check(page.getByRole("dialog", { name: "Pengaturan" }));
  await page.keyboard.press("Escape");
};

/** Kesalahan umum's parts (Baca, Kuis, Punyaku): tabs on a phone. */
export const errorsPart = (page: Page, name: RegExp): Locator =>
  page.getByRole("tab", { name });

/** Kesalahan umum's level: a select wider, the title's sheet on a phone. */
/** Punyaku's filters: in the page wider, in the "Filter" sheet on a phone
 * (closed again after `set`). Status by its wide-screen label. */
export const mistakeFilters = async (
  page: Page,
  set: (f: {
    scope: Page | Locator;
    status: (label: "Aktif" | "Diarsipkan") => Promise<unknown>;
  }) => Promise<unknown>,
) => {
  const phone = isPhone(page);
  if (phone) await page.getByRole("button", { name: "Filter" }).click();
  const scope = phone ? page.getByRole("dialog", { name: "Filter" }) : page;
  await set({
    scope,
    status: (label) =>
      phone
        ? scope.getByRole("button", { name: label }).click()
        : scope.getByLabel("Status").selectOption({ label }),
  });
  if (!phone) return;
  await page.keyboard.press("Escape");
  // It slides out first; its buttons share names with the page's.
  await expect(page.getByRole("dialog", { name: "Filter" })).toHaveCount(0);
};

/** A Pelafalan part: its pill wider; on a phone the title opens a sheet of
 * them. Checks it is the one shown. */
export const pickPronSection = async (page: Page, name: string) => {
  if (isPhone(page)) {
    await page.getByRole("button", { name: /^Pelafalan ·/ }).click();
    await page
      .getByRole("dialog", { name: "Bagian Pelafalan" })
      .getByRole("button", { name, exact: true })
      .click();
    await expect(
      page.getByRole("button", { name: /^Pelafalan ·/ }),
    ).toContainText(name);
    return;
  }
  // Wider: a tab of the "Bagian Pelafalan" row.
  const tab = page
    .getByRole("tablist", { name: "Bagian Pelafalan" })
    .getByRole("tab", { name, exact: true });
  await tab.click();
  await expect(tab).toHaveAttribute("aria-selected", "true");
};

export const importInput = (page: Page): Locator =>
  page.locator('input[type="file"][accept*="json"]');

/** Start the 20-question quick test from the week cover on /vocab. */
export const startQuickTest = async (page: Page) => {
  await page.getByRole("button", { name: /^Tes cepat/ }).click();
};

/** Turn a Kosakata mode on/off from the "Mode" sheet (phone: a switch in
 * "Mode & jenis"), then close it. */
export const toggleVocabMode = async (page: Page, name: RegExp) => {
  if (isPhone(page)) {
    await page.getByRole("button", { name: "Mode & jenis" }).click();
    await page
      .getByRole("dialog", { name: "Mode & jenis" })
      .getByRole("switch", { name })
      .click();
  } else {
    await page.getByRole("button", { name: /^Mode · \d/ }).click();
    await page
      .getByRole("dialog", { name: "Mode belajar" })
      .getByRole("button", { name })
      .click();
  }
  await page.keyboard.press("Escape");
};

/** Pre week 1's first core card, "be" (/bi/): the goal pack's cards are
 * listed before the core words. */
export const beCard = async (page: Page) => {
  const cards = page.locator("article");
  await expect(cards.filter({ hasText: "/bi/" }).first()).toBeVisible();
  // By position: "Tandai hafal" swaps the card's content, a text filter
  // would lose it.
  const i = await cards.evaluateAll((els) =>
    els.findIndex((el) => el.textContent?.includes("/bi/")),
  );
  return cards.nth(i);
};

/** Kosakata's word-type filter ("Phrasal verb", "Kataku (pribadi)"): the
 * "Jenis kata" tabs; on a phone the pills in "Mode & jenis" ("Kataku"). */
export const pickVocabType = async (page: Page, label: string) => {
  if (isPhone(page)) {
    const short = label.replace(" (pribadi)", "");
    await page.getByRole("button", { name: "Mode & jenis" }).click();
    await page
      .getByRole("dialog", { name: "Mode & jenis" })
      .getByRole("button", { name: new RegExp(`^(✓ )?${short} ·`) })
      .click();
    await page.keyboard.press("Escape");
    return;
  }
  // Wider: a tab of the "Jenis kata" row.
  await page
    .getByRole("tablist", { name: "Jenis kata" })
    .getByRole("tab", {
      name: new RegExp(`^${label.replace(/[()]/g, "\\$&")}`),
    })
    .click();
};

export const quizOptions = (page: Page): Locator =>
  page.getByTestId("quiz-option");

/** Tanya AI: full screen on phones (a dialog), a tab of the right panel
 * on wider screens (a region). */
export const aiPanel = (page: Page): Locator =>
  page
    .getByRole("dialog", { name: "Tanya AI" })
    .or(page.getByRole("region", { name: "Tanya AI" }));

export const openAiPanel = async (page: Page) => {
  // Phone: the top bar's button. Wider: the right panel's tab (word cards
  // carry a "Tanya AI" link too).
  if (page.viewportSize()!.width < 700)
    await page
      .getByRole("button", { name: "Tanya AI", exact: true })
      .first()
      .click();
  else {
    // 700–1099px: the right panel floats over the page, closed until opened.
    if (page.viewportSize()!.width < 1100)
      await page.getByRole("button", { name: "Tampilkan panel kanan" }).click();
    await page.getByRole("tab", { name: "Tanya AI" }).click();
  }
  return aiPanel(page);
};

/** Leaves Tanya AI: Escape closes the phone's dialog; wider, back to the
 * right panel's "Hari ini" tab. */
export const closeAiPanel = async (page: Page) => {
  if (page.viewportSize()!.width < 700) await page.keyboard.press("Escape");
  else await page.getByRole("tab", { name: "Hari ini" }).click();
};

export const navLink = (page: Page, name: string | RegExp): Locator =>
  page.getByRole("link", { name });

/** Answers the app's own confirm dialog (not window.confirm) with its action button. */
export const acceptConfirm = async (page: Page, label?: string) => {
  const dialog = page.getByRole("alertdialog");
  await expect(dialog).toBeVisible();
  await (
    label
      ? dialog.getByRole("button", { name: label })
      : dialog.getByRole("button").last()
  ).click();
  await expect(dialog).toBeHidden();
};

/** "Tandai hafal" first asks for the card's English word (KnownProof): type
 * it in and wait until the card is marked. Expressions default to the
 * microphone, so they're switched to typing. `card` must keep pointing at
 * the same card: not a locator filtered on its "Tandai hafal" button. */
export const markKnown = async (card: Locator) => {
  const word = (
    await card.locator("span.font-display").first().innerText()
  ).trim();
  await card.getByRole("button", { name: "Tandai hafal", exact: true }).click();
  const typeInstead = card.getByRole("button", { name: "Ketik saja" });
  if (await typeInstead.isVisible()) await typeInstead.click();
  const box = card.getByLabel(/^Ketik (kata|ungkapan) Inggris/);
  await box.fill(word);
  await box.press("Enter");
  await expect(box).toHaveCount(0, { timeout: 5_000 });
};

/** An item of the ⋯ menu of one row or card in Admin. */
export const rowAction = async (page: Page, row: Locator, item: string) => {
  await row.getByRole("button", { name: /^Aksi / }).click();
  await page.getByRole("menuitem", { name: item, exact: true }).click();
};
