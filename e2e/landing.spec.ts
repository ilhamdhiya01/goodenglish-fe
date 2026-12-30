import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

import { expect, test } from "./support/fixtures";

// Landing page (`/` tanpa sesi). Demonya memakai naskah tetap, jadi hasilnya
// selalu sama. Keadaan yang tidak ada di `/` dibuka lewat /dev/landing.

const TANPA_SESI = { mock: { session: null } };

test.use(TANPA_SESI);

const buka = async (page: Page, alamat = "/") => {
  await page.goto(alamat);
  await page.evaluate(() => document.fonts.ready);
  // Ketukan sebelum React terpasang tidak berbuat apa-apa.
  await page.waitForFunction(() =>
    Object.keys(document.querySelector(".landing button")!).some((k) =>
      k.startsWith("__react"),
    ),
  );
};

/** Bagian layar yang digulir ke tengah cerita malam (0 petang, 1 besok pagi). */
const keMalam = (page: Page, p: number) =>
  page.evaluate((x) => {
    const g = document.getElementById("cara-kerja")!;
    const atas = g.getBoundingClientRect().top + scrollY;
    scrollTo(0, atas + (g.offsetHeight - innerHeight) * x);
  }, p);

test.describe("kedai dan malam", () => {
  test("kalimat yang salah dibetulkan, lalu muncul lagi besok pagi", async ({
    page,
  }) => {
    await buka(page);
    const kedai = page.getByRole("group", { name: /Coba pesan kopi/ });
    await expect(kedai.getByRole("button", { name: "Kirim" })).toBeDisabled();

    await kedai.getByRole("button", { name: "I want two latte." }).click();
    await expect(page.locator(".gelas.saji")).toHaveCount(2);
    await expect(page.locator(".ucapan")).toContainText("Anything else?");
    await expect(
      kedai.getByRole("button", { name: "How much it is?" }),
    ).toBeFocused();

    await kedai.getByRole("textbox").fill("How much is it");
    await page.keyboard.press("Enter");
    await expect(kedai).toContainText("Struk obrolanmu");
    await expect(kedai.getByRole("listitem")).toHaveCount(1);
    await expect(kedai).toContainText("I want two lattes.");

    await kedai.getByRole("button", { name: "Lihat besok paginya" }).click();
    const jawab = page.getByRole("textbox", { name: "Tulis yang benar" });
    await expect(jawab).toBeFocused({ timeout: 10_000 });
    await expect(page.locator(".jam")).toContainText("Besok");
    await expect(page.locator(".slip")).toContainText("Kalimatmu di kedai");

    const kartu = page.locator(".pagi-k");
    for (const [teks, hasil] of [
      ["I want two latte", "Belum tepat."],
      ["I want two lates", "Hampir."],
      ["i want two lattes", "Benar!"],
    ]) {
      await jawab.fill(teks);
      await kartu.getByRole("button", { name: "Cek" }).click();
      await expect(kartu.getByRole("status")).toContainText(hasil);
      const lagi = kartu.getByRole("button", { name: "Coba lagi" });
      await expect(lagi).toBeFocused();
      if (hasil !== "Benar!") await lagi.click();
    }
    await expect(page.locator(".jejak")).toContainText("Dikuasai");
  });

  test("kalimat asing diminta ditulis lagi, dan tanpa salah ada contohnya", async ({
    page,
  }) => {
    await buka(page);
    const kedai = page.getByRole("group", { name: /Coba pesan kopi/ });
    await kedai.getByRole("textbox").fill("Where is the toilet?");
    await kedai.getByRole("button", { name: "Kirim" }).click();
    await expect(kedai.getByRole("alert")).toContainText("belum paham");
    await expect(kedai.getByRole("textbox")).toBeFocused();

    await kedai.getByRole("button", { name: /Can I get two/ }).click();
    await kedai.getByRole("button", { name: "How much is it?" }).click();
    await expect(kedai).toContainText("sudah benar semua");
    await kedai.getByRole("button", { name: "Pesan lagi" }).click();
    await expect(kedai).toContainText("1 dari 2");
    await expect(page.locator(".gelas.saji")).toHaveCount(0);
  });

  test("kesalahan selain contohnya juga muncul besok pagi", async ({
    page,
  }) => {
    await buka(page);
    const kedai = page.getByRole("group", { name: /Coba pesan kopi/ });
    await kedai.getByRole("textbox").fill("we want two iced latte");
    await page.keyboard.press("Enter");
    await kedai.getByRole("button", { name: "How much is it?" }).click();
    await kedai.getByRole("button", { name: "Lihat besok paginya" }).click();
    const kartu = page.locator(".pagi-k");
    await expect(kartu.getByRole("textbox")).toBeFocused({ timeout: 10_000 });
    await expect(kartu).toContainText("e want two iced latte");
  });

  test("kartu besok pagi baru bisa dipakai setelah tampil", async ({
    page,
  }) => {
    await buka(page);
    await keMalam(page, 0.4);
    await expect(page.locator(".pagi-k")).toHaveJSProperty("inert", true);
    await expect(page.locator(".pagi-k")).toBeHidden();
    // Lompatan gulir tidak melompati malamnya: dua bingkai kemudian belum pagi.
    expect(
      await page.evaluate(async () => {
        const g = document.getElementById("cara-kerja")!;
        scrollBy(0, (g.offsetHeight - innerHeight) * 0.58);
        await new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
        return document.querySelector<HTMLElement>(".pagi-k")!.inert;
      }),
    ).toBe(true);
    await expect(page.locator(".pagi-k")).toHaveJSProperty("inert", false);
    await expect(page.locator(".pagi-k")).toBeVisible();
  });
});

test("situasi: tujuan dipilih dengan klik atau panah, isinya ikut berganti", async ({
  page,
}) => {
  await buka(page);
  const bagian = page.locator("#isi-main-peran");
  const tab = bagian.getByRole("tab");
  await expect(tab).toHaveCount(3);
  const daftar = bagian.getByRole("tabpanel");
  for (const [i, n] of [4, 5, 4].entries()) {
    await tab.nth(i).click();
    await expect(tab.nth(i)).toHaveAttribute("aria-selected", "true");
    const situasi = daftar.getByRole("button");
    await expect(situasi).toHaveCount(n);
    for (let s = 0; s < n; s++) {
      await situasi.nth(s).click();
      await expect(situasi.nth(s)).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator(".gel li").first()).toBeVisible();
    }
  }
  await tab.nth(2).press("ArrowRight");
  await expect(tab.nth(0)).toBeFocused();
  await expect(daftar).toContainText("Memesan di kafe");
});

test("Ngobrol Live: contohnya diputar, dijeda, dibantu, lalu catatannya muncul", async ({
  page,
}, info) => {
  await buka(page);
  const cara = page.getByRole("tablist", { name: "Cara ngobrol" });
  await cara.getByRole("tab", { name: /Main peran/ }).press("ArrowRight");
  await expect(cara.getByRole("tab", { name: /Ngobrol Live/ })).toBeFocused();
  await expect(page.locator("#isi-main-peran")).toBeHidden();
  const bagian = page.locator("#isi-ngobrol-live");
  const hp = info.project.name === "mobile";
  const catatan = bagian.getByText("2 bagian perlu dibetulkan");
  await expect(catatan).toBeVisible({ visible: !hp });

  await bagian.getByRole("button", { name: "Dengar contohnya" }).click();
  await expect(bagian.getByRole("status")).toHaveText("AI bicara");
  await expect(catatan).toHaveCount(0);
  await bagian.getByRole("button", { name: "Bantu aku" }).click();
  await expect(bagian.getByRole("status")).toHaveText("Dijeda");
  await expect(bagian.getByText("I usually wake up at …")).toBeVisible();
  await bagian.getByRole("button", { name: "Lanjut" }).first().click();

  // Bolanya memajukan contoh satu giliran sampai selesai.
  const bola = bagian.locator(".bola button").first();
  await expect(async () => {
    await bola.click({ timeout: 500 });
    await expect(catatan).toBeVisible({ timeout: 100 });
  }).toPass({ intervals: [50] });
  await expect(bagian.getByText("“Office” di sini perlu “the”.")).toBeVisible();
  if (hp)
    await expect(
      bagian.getByRole("tab", { name: "Setelah selesai" }),
    ).toHaveAttribute("aria-selected", "true");
});

test("sehari: delapan langkah dikerjakan di HP dan tercentang di komputer", async ({
  page,
}) => {
  await buka(page);
  const bagian = page.locator("#sehari");
  const hp = bagian.getByRole("group", { name: /Contoh aplikasi/ });
  const lanjut = hp.locator(".bwh button");
  await bagian.getByRole("radio", { name: "40 menit" }).click();
  await expect(bagian.locator("#busur li")).toHaveCount(8);

  await hp.getByRole("button", { name: "Mulai: Ulang" }).click();
  await expect(hp.getByRole("heading")).toBeFocused();
  await lanjut.click();
  await expect(hp.getByRole("status")).toContainText("belum berubah");
  await hp.getByRole("textbox").fill("I want two lattes");
  await page.keyboard.press("Enter");
  await expect(hp.getByRole("status")).toContainText("Tepat.");
  await expect(lanjut).toBeFocused();
  await expect(lanjut).toHaveText("Lanjut: Kata");
  await expect(bagian.locator(".km .beres")).toHaveCount(1);
  await expect(bagian.locator(".km .jml")).toHaveText("1/8 langkah · 40 menit");

  const kerjakan: [string, () => Promise<void>, string][] = [
    [
      "Kosakata minggu ini",
      async () => {
        await lanjut.click();
        await hp.getByRole("button", { name: /Ingat/ }).click();
      },
      "Bagus.",
    ],
    [
      "First day at work",
      async () => {
        await hp.getByRole("button", { name: "arrives" }).click();
        await hp.getByRole("button", { name: "Simpan ke Ulang" }).click();
      },
      "Tersimpan.",
    ],
    [
      "A atau an?",
      () => hp.getByRole("button", { name: "an", exact: true }).click(),
      "vokal",
    ],
    ["Kalimatmu hari ini", () => lanjut.click(), "Discuss nggak perlu about"],
    [
      "Dengar dulu, jangan dibaca",
      () => hp.getByRole("button", { name: "Bensin mereka habis" }).click(),
      "Tepat.",
    ],
    [
      "Satu bacaan lagi",
      () => hp.getByRole("button", { name: "Besok" }).click(),
      "Tepat.",
    ],
    [
      "Small talk sebelum meeting",
      () => hp.getByRole("button", { name: "I very good, thanks." }).click(),
      "perlu am",
    ],
  ];
  for (const [i, [judul, kerja, hasil]] of kerjakan.entries()) {
    await lanjut.click();
    await expect(hp.getByRole("heading")).toHaveText(judul);
    await kerja();
    await expect(hp.getByRole("status")).toContainText(hasil);
    await expect(bagian.locator("#busur .beres")).toHaveCount(i + 2);
  }
  await expect(bagian.locator(".km .jml")).toHaveText("8/8 langkah · 40 menit");
  await lanjut.click();
  await expect(bagian.locator(".lead")).toContainText("Beres.");

  // Lama belajar yang lebih pendek hanya menyisakan langkahnya sendiri.
  for (const [menit, n] of [
    ["15 menit", 4],
    ["25 menit", 6],
  ] as const) {
    await bagian.getByRole("radio", { name: menit }).click();
    await expect(bagian.locator("#busur li")).toHaveCount(n);
    await expect(bagian.locator(".km .oval li")).toHaveCount(n);
  }
});

test("sehari: tema mengganti HP, komputer, dan tablet bersamaan", async ({
  page,
}, info) => {
  await buka(page);
  const bagian = page.locator("#sehari");
  // Foto tablet ada di lapisannya sendiri, di atas foto komputer.
  const foto = (besar: string) =>
    bagian.evaluate(
      (b, alat) =>
        [
          getComputedStyle(b.querySelector(".awl")!, "::after"),
          getComputedStyle(b.querySelector(alat)!),
        ].map((g) => /rencana-([\w-]+)\.webp/.exec(g.backgroundImage)?.[1]),
      besar === "tablet" ? ".km .lt" : ".km",
    );
  const gantiSemua = async (besar: string) => {
    for (const [nama, id] of [
      ["Gelap", "gelap"],
      ["Retro", "retro"],
      ["Buku tulis", "buku"],
      ["Terang", "terang"],
    ]) {
      await bagian.getByRole("radio", { name: nama }).click();
      await expect(bagian).toHaveAttribute("data-tema", id);
      expect(await foto(besar)).toEqual([id, `${id}-${besar}`]);
    }
  };
  await gantiSemua("desktop");
  if (info.project.name === "desktop") {
    await bagian.getByRole("radio", { name: "Tablet" }).click();
    await gantiSemua("tablet");
  }
  await bagian.getByRole("radio", { name: "Terang" }).press("ArrowLeft");
  await expect(bagian).toHaveAttribute("data-tema", "buku");
});

test("sehari: alat besarnya komputer atau tablet, langkahnya tetap", async ({
  page,
}, info) => {
  await buka(page);
  const bagian = page.locator("#sehari");
  const pilihan = bagian.getByRole("radiogroup", { name: /komputer atau/ });
  const alat = bagian.locator(".km");
  if (info.project.name === "mobile") {
    await expect(pilihan).toBeHidden();
    await expect(alat).toBeHidden();
    return;
  }
  await bagian.getByRole("button", { name: "Mulai: Ulang" }).click();
  await bagian.getByRole("textbox").fill("I want two lattes");
  await page.keyboard.press("Enter");
  await expect(alat).toHaveAccessibleName(/di komputer, .*, 1 dari 6/);

  await pilihan.getByRole("radio", { name: "Komputer" }).press("ArrowRight");
  await expect(pilihan.getByRole("radio", { name: "Tablet" })).toBeFocused();
  await expect(alat).toHaveAccessibleName(/di tablet, .*, 1 dari 6/);
  await expect(alat.locator(".beres")).toHaveCount(1);

  // Di layar tablet tidak ada pilihannya: selalu tablet.
  await pilihan.getByRole("radio", { name: "Komputer" }).click();
  await page.setViewportSize({ width: 820, height: 1180 });
  await expect(pilihan).toBeHidden();
  await expect(alat).toBeVisible();
  await expect(alat).toHaveAccessibleName(/di tablet/);
});

test.describe("suara", () => {
  // Suara browser diganti pencatat: yang dibacakan masuk ke `__dibacakan`.
  test.beforeEach(({ page }) =>
    page.addInitScript(() => {
      const dibacakan: string[] = [];
      Object.assign(window, { __dibacakan: dibacakan });
      window.speechSynthesis.speak = (u) => {
        dibacakan.push(u.text);
        setTimeout(() => u.onend?.(new Event("end") as never), 50);
      };
    }),
  );
  const dibacakanBrowser = (page: Page) =>
    page.evaluate(
      () => (window as unknown as { __dibacakan: string[] }).__dibacakan,
    );
  const berkas = (page: Page, nama: string) =>
    page.waitForResponse(
      (r) => r.url().endsWith(`/landing/suara/${nama}.mp3`) && r.ok(),
    );

  test("memakai rekaman, dan percakapan diputar berurutan", async ({
    page,
  }) => {
    await buka(page);
    const sapa = berkas(page, "hi-what-can-i-get-for-you");
    await page.getByRole("button", { name: "Dengarkan Gegi" }).click();
    await sapa;

    await page.getByRole("tab", { name: "Sehari-hari" }).click();
    const bola = page.getByRole("button", { name: "Putar obrolan ini" });
    const baris = [
      "hi-what-can-i-get-for-you--michael",
      "can-i-have-an-iced-latte-please",
      "sure-what-size--michael",
    ].map((nama) => berkas(page, nama));
    await bola.click();
    for (const [i, b] of baris.entries()) {
      await b;
      await expect(page.locator(".gel li").nth(i)).toHaveClass(/baca/);
    }
    await expect(bola).toHaveAttribute("data-state", "playing");
    await expect(bola).toHaveAttribute("data-state", "idle", {
      timeout: 10_000,
    });
    expect(await dibacakanBrowser(page)).toEqual([]);
  });

  test("suara browser hanya untuk kalimat bebas atau rekaman yang gagal", async ({
    page,
  }) => {
    await buka(page);
    const kedai = page.getByRole("group", { name: /Coba pesan kopi/ });
    await kedai.getByRole("textbox").fill("we want two iced latte");
    await page.keyboard.press("Enter");
    await kedai.getByRole("button", { name: "How much is it?" }).click();
    await kedai.getByRole("button", { name: "Lihat besok paginya" }).click();
    const kartu = page.locator(".pagi-k");
    const jawab = kartu.getByRole("textbox");
    await expect(jawab).toBeFocused({ timeout: 10_000 });
    await jawab.fill("we want two iced lattes");
    await page.keyboard.press("Enter");
    await kartu.getByRole("button", { name: /^Dengarkan/ }).click();
    await expect
      .poll(() => dibacakanBrowser(page))
      .toEqual(["We want two iced lattes."]);

    await page.route("**/landing/suara/**", (r) => r.abort());
    await page
      .locator(".u-kosa")
      .getByRole("button", { name: "Dengarkan: run out of" })
      .click();
    await expect
      .poll(() => dibacakanBrowser(page))
      .toEqual(["We want two iced lattes.", "run out of"]);
  });
});

test("latihan: keenam contohnya bisa dicoba", async ({ page }) => {
  await buka(page);
  const bagian = page.locator("#materi");
  const ubin = (judul: string) =>
    bagian.getByRole("article").filter({ hasText: judul });

  const baca = ubin("Bacaan baru");
  await expect(baca.locator(".kata-k")).toContainText("introduce");
  await baca.getByRole("button", { name: "Dimas" }).first().click();
  await expect(baca.locator(".kata-k")).toContainText("nama orang");
  await expect(baca.getByRole("button", { name: /Simpan/ })).toHaveCount(0);
  await baca.getByRole("button", { name: "arrives" }).click();
  await baca.getByRole("button", { name: "Simpan ke Ulang" }).click();
  await expect(baca.locator(".kata-k")).toContainText("Tersimpan.");

  const kartu = ubin("kartu kosakata");
  for (const [kata, arti] of [
    ["run out of", "kehabisan"],
    ["reliable", "andal"],
    ["commute", "perjalanan pulang-pergi kerja"],
  ]) {
    await expect(kartu.locator(".en")).toHaveText(kata);
    await kartu.getByRole("button", { name: "Buka jawaban" }).click();
    await expect(kartu.locator(".en")).toHaveText(arti);
    await expect(kartu.getByRole("button", { name: /Ingat/ })).toBeFocused();
    await kartu.getByRole("button", { name: /Ragu/ }).click();
  }
  await expect(kartu.locator(".en")).toHaveText("run out of");

  // Arah sebaliknya: diketik dan dinilai, tanpa suara yang membocorkannya.
  await kartu.getByRole("button", { name: "Indo → Inggris" }).click();
  await expect(kartu).toContainText("ketik Inggrisnya");
  for (const [arti, ketik, hasil, kata] of [
    ["kehabisan", "run out off", "Hampir.", "run out of"],
    ["andal", "Reliable", "Benar!", "reliable"],
    ["perjalanan pulang-pergi kerja", "", "Belum tahu.", "commute"],
  ]) {
    await expect(kartu.locator(".en")).toHaveText(arti);
    await expect(kartu.getByRole("button", { name: /^Dengar/ })).toHaveCount(0);
    if (ketik) {
      await kartu.getByRole("textbox").fill(ketik);
      await page.keyboard.press("Enter");
    } else await kartu.getByRole("button", { name: "Nggak tahu" }).click();
    await expect(kartu.getByRole("status")).toContainText(hasil);
    await expect(kartu.locator(".en")).toHaveText(kata);
    await expect(kartu.getByRole("button", { name: "Lanjut" })).toBeFocused();
    await kartu.getByRole("button", { name: "Lanjut" }).click();
    await expect(kartu.getByRole("textbox")).toBeFocused();
  }
  const arahAwal = kartu.getByRole("button", { name: "Inggris → Indo" });
  await arahAwal.click();
  await expect(arahAwal).toBeFocused();
  await expect(arahAwal).toHaveAttribute("aria-pressed", "true");
  await expect(kartu.locator(".en")).toHaveText("run out of");

  const grammar = ubin("soal grammar");
  await grammar.getByRole("button", { name: "a", exact: true }).click();
  await expect(grammar.getByRole("status")).toContainText("Jadi an, bukan a.");
  await grammar.getByRole("button", { name: "an", exact: true }).click();
  await expect(grammar.getByRole("status")).toContainText("Benar.");

  const simak = ubin("Audio baru");
  await expect(simak.getByRole("status")).toHaveText(
    "Tekan bolanya, terus dengarkan",
  );
  await simak.getByRole("button", { name: "Putar contoh audio" }).click();
  await expect(simak.getByRole("status")).toContainText("The deadline", {
    timeout: 12_000,
  });

  const lafal = ubin("Bisa bedakan bunyinya?");
  await lafal.getByRole("button", { name: "Putar satu kata" }).click();
  await expect(lafal.getByRole("status")).toHaveText("Yang mana?");
  await lafal.getByRole("button", { name: "bad", exact: true }).click();
  await expect(lafal.getByRole("status")).toHaveText(/^(Benar!|Bukan, tadi)/);
});

test("latihan: di HP digeser satu per satu, di komputer semuanya tampil", async ({
  page,
}, info) => {
  await buka(page);
  const maju = page.getByRole("button", { name: "Latihan berikutnya" });
  if (info.project.name === "desktop") {
    await expect(maju).toBeHidden();
    return;
  }
  const ke = page.locator(".geser span");
  await expect(ke).toHaveText("1 dari 6");
  for (let i = 2; i <= 6; i++) {
    await maju.click();
    await expect(ke).toHaveText(`${i} dari 6`);
  }
  await page.getByRole("button", { name: "Latihan sebelumnya" }).click();
  await expect(ke).toHaveText("5 dari 6");
  const kartu = page.getByRole("group", { name: "Contoh latihan" });
  // Gulirnya selesai: kartu kelima rapat ke tepi kiri.
  await expect
    .poll(() =>
      kartu.evaluate((k) =>
        Math.round(k.children[4].getBoundingClientRect().left),
      ),
    )
    .toBe(20);
  await kartu.press("ArrowLeft");
  await expect(ke).toHaveText("4 dari 6");
});

test("level: tangganya naik saat terlihat", async ({ page }) => {
  await buka(page);
  const tangga = page.locator(".tangga");
  await expect(tangga).not.toHaveClass(/tiba/);
  await tangga.scrollIntoViewIfNeeded();
  await expect(tangga).toHaveClass(/tiba/);
  await expect(tangga.getByRole("listitem")).toHaveCount(5);
});

test("tanya jawab: hanya satu yang terbuka, dan Gegi ikut menjawab", async ({
  page,
}, info) => {
  await buka(page);
  const bagian = page.locator("#tanya");
  const soal = bagian.locator("summary");
  await expect(soal).toHaveCount(9);
  // Di komputer Gegi langsung menjawab yang pertama; di HP semuanya tertutup.
  if (info.project.name === "desktop") {
    await expect(soal.first().locator("xpath=..")).toHaveAttribute("open", "");
    await soal.first().click();
  }
  await expect(bagian.locator("details[open]")).toHaveCount(0);
  await expect(bagian.locator("[data-gegi=berpikir]")).toBeVisible();
  for (let i = 0; i < 9; i++) {
    await soal.nth(i).click();
    await expect(bagian.locator("details[open]")).toHaveCount(1);
    await expect(soal.nth(i).locator("xpath=..")).toHaveAttribute("open", "");
    // Pertanyaannya tidak tertutup menu di atas.
    const atas = await soal.nth(i).evaluate((s) => {
      const papan = document.querySelector(".papan")!.getBoundingClientRect();
      return s.getBoundingClientRect().top - papan.bottom;
    });
    expect(atas).toBeGreaterThanOrEqual(0);
  }
  await expect(bagian.locator("[data-gegi=senang]")).toBeVisible();
  await soal.nth(8).press("Enter");
  await expect(bagian.locator("details[open]")).toHaveCount(0);
  await expect(bagian.locator("[data-gegi=berpikir]")).toBeVisible();
});

test("dialog privasi terbuka dari tanya jawab, footer, dan alamatnya", async ({
  page,
}) => {
  await buka(page);
  const dialog = page.getByRole("dialog", { name: /Privasi/i });
  await page.getByText("Malu kalau salah. Ada yang dengar?").click();
  for (const tautan of [
    page.getByRole("link", { name: "Baca soal privasi" }),
    page.getByRole("contentinfo").getByRole("link", { name: "Privasi" }),
  ]) {
    await tautan.click();
    await expect(dialog).toBeVisible();
    await expect(page).toHaveURL(/#privasi$/);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page).not.toHaveURL(/#privasi/);
  }
  await page.goto("about:blank");
  await buka(page, "/#privasi");
  await expect(dialog).toBeVisible();
});

test("/privasi: isinya sama dengan dialog, juga untuk yang sudah masuk", async ({
  page,
  context,
}) => {
  await buka(page);
  const isi = (await page.locator("dialog .priv-i").textContent())!;
  await context.addCookies([
    { name: "session", value: "e2e", domain: "localhost", path: "/" },
  ]);
  await page.goto("/privasi");
  await expect(page).toHaveURL(/\/privasi$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Kebijakan privasi" }),
  ).toBeVisible();
  await expect(page.locator(".priv-i")).toHaveText(isi);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    ),
  ).toBeLessThanOrEqual(0);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("harga: setiap tombol beli membuka WhatsApp admin dengan pesannya", async ({
  page,
}) => {
  await buka(page);
  for (const [nama, isi] of [
    ["Beli Basic lewat WhatsApp", "GoodEnglish Basic yang Rp35 ribu."],
    ["Beli Premium lewat WhatsApp", "GoodEnglish Premium yang Rp55 ribu."],
    ["Minta lewat WhatsApp", "aku mau coba GoodEnglish gratis dulu."],
    ["Tanya admin di WhatsApp", "aku mau tanya soal GoodEnglish."],
  ]) {
    const tombol = page.getByRole("link", { name: nama });
    await expect(tombol).toHaveAttribute("target", "_blank");
    const url = new URL((await tombol.getAttribute("href"))!);
    expect(url.origin + url.pathname).toBe("https://wa.me/6287729175496");
    expect(url.searchParams.get("text")).toContain(isi);
  }
  await expect(
    page.getByRole("link", { name: "Coba gratis dengan akun Google" }),
  ).toHaveAttribute("href", "/api/v1/auth/google/start?coba=1");
  await page
    .locator("#awal")
    .getByRole("link", { name: "Lihat harga" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Cukup bayar sekali." }),
  ).toBeInViewport();
  await expect(page.locator(".landing")).not.toContainText("belum diisi");
});

test("layar pertama: coba gratis dan harganya terlihat tanpa menggulir", async ({
  page,
}, info) => {
  // Tinggi HP dikurangi bilah browsernya.
  if (info.project.name === "mobile")
    await page.setViewportSize({ width: 360, height: 640 });
  await buka(page);
  const awal = page.locator("#awal");
  const coba = awal.getByRole("link", { name: "Coba gratis 3 hari" });
  await expect(coba).toBeInViewport({ ratio: 1 });
  await expect(coba).toHaveAttribute(
    "href",
    "/api/v1/auth/google/start?coba=1",
  );
  await expect(awal.getByText("Rp55 ribu, bayar sekali")).toBeInViewport({
    ratio: 1,
  });
  await awal.getByRole("link", { name: /Baca ceritanya/ }).click();
  await expect(
    page.getByRole("heading", { name: "Yang bikin GoodEnglish" }),
  ).toBeInViewport();
});

test.describe("di dalam Instagram atau TikTok", () => {
  test.use({ userAgent: "Mozilla/5.0 (iPhone) AppleWebKit Instagram 300.0" });

  test("coba gratis lewat WhatsApp, dan Google hanya dijelaskan", async ({
    page,
  }) => {
    await page.context().grantPermissions(["clipboard-write"]);
    // axe di bawah tidak boleh mengukur balon yang masih memudar masuk.
    await page.emulateMedia({ reducedMotion: "reduce" });
    const dihitung: string[] = [];
    page.on("request", (r) => {
      if (r.url().endsWith("/landing/events")) dihitung.push(r.postData()!);
    });
    await buka(page);
    const kelihatan = page.locator('a[href*="/auth/google/"]:visible');
    await expect(kelihatan).toHaveCount(0);
    await expect(
      page.getByRole("link", { name: "Coba gratis 3 hari lewat WhatsApp" }),
    ).toHaveAttribute("href", /^https:\/\/wa\.me\//);
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Coba gratis" })
      .click();
    const kotak = page.locator("#coba");
    await expect(kotak).toBeInViewport();
    await expect(kotak).toContainText("Mau pakai akun Google?");
    await kotak.getByRole("button", { name: /Salin alamat/ }).click();
    await expect(kotak).toContainText("Alamat disalin");
    expect(dihitung).toContain('{"event":"visit","inApp":true}');
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
});

test("harga: di HP kartunya digeser, di layar lebar berdampingan", async ({
  page,
}, info) => {
  await buka(page);
  const [basic, premium] = ["Basic", "Premium"].map((name) =>
    page.getByRole("article").filter({
      has: page.getByRole("heading", { name, exact: true }),
    }),
  );
  const pilih = page.getByRole("group", { name: "Pilih paket" });
  if (info.project.name === "desktop") {
    await expect(pilih).toBeHidden();
    const [b, p] = [await basic.boundingBox(), await premium.boundingBox()];
    expect(b!.y).toBe(p!.y);
    expect(b!.x).toBeLessThan(p!.x);
    return;
  }
  // Premium dulu, dan tepi Basic terlihat supaya ketahuan bisa digeser.
  await premium.scrollIntoViewIfNeeded();
  expect((await premium.boundingBox())!.x).toBe(20);
  const tepi = (await basic.boundingBox())!.x;
  expect(tepi).toBeGreaterThan(300);
  expect(tepi).toBeLessThan(370);
  for (const [nama, kartu] of [
    ["Basic", basic],
    ["Premium", premium],
  ] as const) {
    const tombol = pilih.getByRole("button", { name: nama });
    await tombol.click();
    await expect(tombol).toHaveAttribute("aria-pressed", "true");
    await expect(kartu).toBeInViewport({ ratio: 0.6 });
  }
});

test("rincian simulasi dan level dilipat di HP, terbuka di komputer", async ({
  page,
}, info) => {
  await buka(page);
  const rinci = page.locator("#simulasi .ukur");
  const bukti = page.locator("#level .bukti");
  if (info.project.name === "desktop") {
    for (const r of await rinci.all()) await expect(r).toBeVisible();
    await expect(bukti).toBeVisible();
    return;
  }
  await expect(page.locator("#simulasi .ukur:visible")).toHaveCount(0);
  await page.getByRole("button", { name: "Isi tes IELTS" }).click();
  await expect(page.locator("#simulasi .ukur:visible")).toHaveCount(1);
  await expect(bukti).toBeHidden();
  await page.getByText("Cek mingguan, ujian, dan sertifikat").click();
  await expect(bukti).toBeVisible();
});

test.describe("keadaan lain, lewat /dev/landing", () => {
  test.use({ mock: {} });

  test("data pemilik yang terisi tampil", async ({ page }, info) => {
    await buka(page, "/dev/landing?data=contoh");
    if (info.project.name === "mobile")
      await page.getByText("Contoh chat dengan admin").click();
    await expect(page.locator(".wa .tanda")).toHaveText(
      "Lama balasan: contoh lama balasan",
    );
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Privasi" })
      .click();
    await expect(page.getByRole("dialog", { name: "Privasi" })).toContainText(
      "Contoh penanggung jawab",
    );
  });

  test("simulasi dimatikan: tidak ada yang menyebutnya", async ({ page }) => {
    await buka(page, "/dev/landing?simulasi=mati");
    await expect(page.locator("#simulasi")).toHaveCount(0);
    await expect(page.locator("[href='#simulasi']")).toHaveCount(0);
    await expect(page.locator(".landing")).not.toContainText(
      /simulasi|TOEFL|TOEIC|IELTS|4\.000/i,
    );
    await expect(page.locator(".landing")).toContainText("2.450-an soal");
  });
});

test("tombol bawah di HP hanya tampil di tengah halaman", async ({
  page,
}, info) => {
  await buka(page);
  const tombol = page.locator(".bawah-hp");
  await expect(tombol).toBeHidden();
  await page.locator("#situasi").scrollIntoViewIfNeeded();
  if (info.project.name === "desktop") {
    await expect(tombol).toBeHidden();
    return;
  }
  await expect(tombol).toBeVisible();
  for (const [id, tampil] of [
    ["harga", false],
    ["mulai", false],
    ["penutup", false],
    ["simulasi", true],
  ] as const) {
    await page
      .locator(`#${id}`)
      .evaluate((b) => b.scrollIntoView({ behavior: "instant" }));
    await expect(tombol, id).toBeVisible({ visible: tampil });
  }
});

test.describe("alamat", () => {
  test("tanpa sesi: / landing page, yang lain ke /access", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/:\d+\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /Latihan ngomong/ }),
    ).toBeVisible();
    for (const alamat of ["/app", "/plan", "/review", "/simulasi", "/admin"]) {
      await page.goto(alamat);
      await expect(page).toHaveURL(
        new RegExp(`/access\\?callbackUrl=${encodeURIComponent(alamat)}$`),
      );
    }
    await page.goto("/");
    await page.getByRole("banner").getByRole("link", { name: /Masuk/ }).click();
    await expect(page).toHaveURL(/\/access$/);
  });

  test("mesin pencari: robots.txt dan sitemap.xml terbuka tanpa sesi", async ({
    page,
  }) => {
    const buka = async (alamat: string, tipe: string) => {
      const res = await page.request.get(alamat, { maxRedirects: 0 });
      expect(res.status(), alamat).toBe(200);
      expect(res.headers()["content-type"], alamat).toContain(tipe);
      return res.text();
    };
    const robots = await buka("/robots.txt", "text/plain");
    expect(robots).toContain("Sitemap: https://goodenglish.my.id/sitemap.xml");
    // Diblokir berarti noindex di /access tidak pernah terbaca.
    expect(robots).not.toMatch(/Disallow: \/(access|\s|$)/);
    const sitemap = await buka("/sitemap.xml", "application/xml");
    expect(sitemap.match(/<loc>.*?<\/loc>/g)).toEqual([
      "<loc>https://goodenglish.my.id</loc>",
      "<loc>https://goodenglish.my.id/tes-level</loc>",
      "<loc>https://goodenglish.my.id/privasi</loc>",
    ]);

    // Yang lain tetap tertutup, termasuk alamat yang tidak ada.
    for (const alamat of ["/plan", "/admin/tokens", "/coba", "/tidak-ada"]) {
      const res = await page.request.get(alamat, { maxRedirects: 0 });
      expect(res.status(), alamat).toBe(307);
      expect(res.headers().location, alamat).toContain("/access?callbackUrl=");
    }
  });

  test("mesin pencari: halaman publik boleh diindeks, /access tidak", async ({
    page,
  }) => {
    const robots = page.locator('meta[name="robots"]');
    for (const alamat of ["/", "/tes-level", "/privasi"]) {
      await page.goto(alamat);
      await expect(robots).toHaveCount(0);
    }
    await page.goto("/access");
    await expect(robots).toHaveAttribute("content", /noindex/);
  });

  test("www dialihkan permanen ke domain utama", async ({ page }) => {
    const res = await page.request.get("/access?callbackUrl=%2Fplan", {
      headers: { host: "www.goodenglish.my.id" },
      maxRedirects: 0,
    });
    expect(res.status()).toBe(308);
    expect(res.headers().location).toBe(
      "https://goodenglish.my.id/access?callbackUrl=%2Fplan",
    );
  });

  test("data terstruktur: isinya terlihat di halaman", async ({ page }) => {
    await page.goto("/");
    const { "@graph": isi } = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent())!,
    );
    const [organisasi, , aplikasi] = isi;
    for (const akun of organisasi.sameAs)
      await expect(page.locator(`.landing a[href="${akun}"]`)).toBeVisible();
    const badan = page.locator(".landing");
    await expect(badan).toContainText(aplikasi.description);
    await expect(badan).toContainText(organisasi.founder.name);
    await expect(
      badan.locator(`a[href="${organisasi.founder.sameAs}"]`),
    ).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toContainText(
      organisasi.contactPoint.telephone
        .replace("+62", "0")
        .replace(/(\d{4})(\d{4})/, "$1-$2-"),
    );
    for (const { name, price } of aplikasi.offers) {
      const kartu = page.getByRole("article").filter({
        has: page.getByRole("heading", { name, exact: true }),
      });
      await expect(kartu.locator(".rp b")).toHaveText(`Rp${price / 1000} ribu`);
    }
    const logo = new URL(organisasi.logo).pathname;
    const res = await page.request.get(logo, { maxRedirects: 0 });
    expect(res.headers()["content-type"]).toBe("image/png");
  });

  test("pratinjau link: gambarnya terbuka tanpa sesi", async ({ page }) => {
    await page.goto("/");
    const isi = (nama: string) =>
      page.locator(`meta[property="og:${nama}"]`).getAttribute("content");
    expect((await isi("title"))!.length).toBeLessThan(60);
    expect((await isi("description"))!.length).toBeLessThan(90);
    const gambar = new URL((await isi("image"))!);
    expect(gambar.origin).toBe("https://goodenglish.my.id");
    const res = await page.request.get(gambar.pathname, { maxRedirects: 0 });
    expect(res.headers()["content-type"]).toBe("image/jpeg");
    expect((await res.body()).length).toBeLessThan(300_000);
  });

  test.describe("dengan sesi", () => {
    test.use({ mock: {} });
    test("/ dan /app menuju /plan", async ({ page }) => {
      for (const alamat of ["/", "/app"]) {
        await page.goto(alamat);
        await expect(page).toHaveURL(/\/plan$/);
      }
    });
  });
});

test.describe("mutu halaman", () => {
  /** Menggulir sampai bawah, supaya gambar dan gerak masuknya selesai. */
  const sampaiBawah = async (page: Page) => {
    for (const id of await page
      .locator(".landing section[id], .landing footer")
      .evaluateAll((s) => s.map((x) => x.id))) {
      await page
        .locator(`#${id}`)
        .evaluate((s) => s.scrollIntoView({ behavior: "instant" }));
      await page.waitForTimeout(120);
    }
  };

  test("axe: tidak ada pelanggaran", async ({ page }) => {
    test.setTimeout(90_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await buka(page);
    await sampaiBawah(page);
    const cek = async () =>
      (await new AxeBuilder({ page }).analyze()).violations.map(
        (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
      );
    expect(await cek()).toEqual([]);

    // Setelah demonya dipakai: struk, satu langkah, jawaban, dan dialog.
    await page.getByRole("button", { name: "I want two latte." }).click();
    await page.getByRole("button", { name: "How much it is?" }).click();
    await page.locator(".apk .mul").click();
    await page.getByRole("button", { name: "tanpa artikel" }).click();
    await page.getByRole("button", { name: "Indo → Inggris" }).click();
    await page.getByRole("tab", { name: /Ngobrol Live/ }).click();
    await page.getByText("AI-nya bisa dipakai sepuasnya?").click();
    expect(await cek()).toEqual([]);
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Privasi" })
      .click();
    expect(await cek()).toEqual([]);
  });

  test("gerakan minimal: semuanya tampil diam", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await buka(page);
    await expect(page.locator(".landing")).not.toHaveClass(/gerak/);
    await expect(page.locator(".pagi-k")).toBeVisible();
    await sampaiBawah(page);
    const bergerak = await page.evaluate(() =>
      document
        .getAnimations()
        .filter((a) => {
          const { duration, iterations } = a.effect!.getComputedTiming();
          return (
            a.playState === "running" &&
            (Number(duration) > 50 || iterations === Infinity)
          );
        })
        .map((a) => (a as CSSAnimation).animationName),
    );
    expect(bergerak).toEqual([]);
  });

  test("tidak bisa digeser ke samping, dan hanya mengirim hitungan", async ({
    page,
  }, info) => {
    const api: string[] = [];
    page.on("request", (r) => {
      if (r.url().includes("/api/"))
        api.push(`${new URL(r.url()).pathname} ${r.postData()}`);
    });
    const lebar = info.project.name === "desktop" ? [1280, 900] : [360, 390];
    for (const width of lebar) {
      await page.setViewportSize({ width, height: 800 });
      await buka(page);
      await sampaiBawah(page);
      expect(
        await page.evaluate(() => {
          scrollTo({ left: 200, behavior: "instant" });
          return [scrollX, document.documentElement.scrollWidth];
        }),
      ).toEqual([0, width]);
    }
    const dihitung = ["visit", "price"].map(
      (event) => `/api/v1/landing/events {"event":"${event}","inApp":false}`,
    );
    expect(api).toEqual([...dihitung, ...dihitung]);
  });

  test("tidak diam-diam bertambah panjang", async ({ page }, info) => {
    await buka(page);
    const tinggi = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    expect(tinggi).toBeLessThanOrEqual(
      info.project.name === "desktop" ? 11700 : 12500,
    );
  });

  test("warnanya tidak mengikuti tema yang tersimpan", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const warna = async (tema: string) => {
      await page.goto("/");
      await page.evaluate((t) => localStorage.setItem("ge-theme-v1", t), tema);
      await buka(page);
      return page.evaluate(() =>
        [
          document.documentElement,
          ...document.querySelectorAll(".landing, .landing *"),
        ].map((e) => {
          const g = getComputedStyle(e);
          return [
            // Tanpa animasinya: Gegi berganti wajah sesaat setelah dibuka.
            e.tagName +
              "." +
              e.getAttribute("class")?.replace(/animate-\S+/g, ""),
            g.color,
            g.backgroundColor,
            g.backgroundImage,
            g.borderColor,
            g.fill,
            g.boxShadow,
            g.borderRadius,
            // Font <html> milik aplikasi; .landing memakai fontnya sendiri.
            e.closest(".landing") && g.fontFamily,
          ].join(" | ");
        }),
      );
    };
    const terang = await warna("terang");
    for (const tema of ["gelap", "retro", "buku"]) {
      const beda = (await warna(tema)).filter((w, i) => w !== terang[i]);
      expect(beda, tema).toEqual([]);
    }
  });

  test.describe("aplikasi", () => {
    test.use({ mock: {} });
    test("font dan CSS landing page tidak ikut dimuat", async ({ page }) => {
      for (const alamat of ["/access", "/plan"]) {
        await page.goto(alamat);
        await page.waitForLoadState("networkidle");
        const bocor = await page.evaluate(() => ({
          font: [...document.fonts].filter((f) => /gabarito/i.test(f.family))
            .length,
          css: [...document.styleSheets].filter((l) =>
            [...l.cssRules].some((r) => r.cssText.startsWith(".landing")),
          ).length,
        }));
        expect(bocor, alamat).toEqual({ font: 0, css: 0 });
      }
    });
  });
});
