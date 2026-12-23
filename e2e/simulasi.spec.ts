import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

import { expect, test } from "./support/fixtures";

// Simulasi TOEFL ITP (docs/simulasi-tes/RENCANA.md, Tahap 1b) lewat
// /dev/simulasi dengan set contoh. Set 1 dan 2 berwaktu pendek (Listening 65,
// Structure 30, Reading 45 detik), jadi beberapa tes menunggu waktu sungguhan.
// Set 3 berukuran asli.

const HALAMAN = "/dev/simulasi";
const HASIL = "ge-simulasi-v1:dev";
const UJIAN = "ge-simulasi-ujian-v1:dev";

const simpanan = (page: Page, kunci: string) =>
  page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), kunci);

const tombol = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name, exact: true });

const judul = (page: Page, name: string | RegExp) =>
  page.getByRole("heading", { name, exact: true });

const banner = (page: Page) =>
  page.getByRole("region", { name: "Ujian yang belum selesai" });

const pilih = (page: Page, no: number, teks: string) =>
  page
    .getByRole("group", { name: `Question ${no}`, exact: true })
    .getByRole("button", { name: teks, exact: true });

const next = (page: Page) => tombol(page, "Next").click();

/** Sisa waktu di layar ujian, dalam detik. */
const sisa = async (page: Page) => {
  const [m, s] = (
    await page.getByRole("timer", { name: "Time left" }).innerText()
  )
    .trim()
    .split(":")
    .map(Number);
  return m * 60 + s;
};

/** Tidak ada yang bisa (atau terpotong karena) digeser menyamping. Daftar
 * nomor di desktop memang digulir, jadi dikecualikan. */
const tanpaGeser = async (page: Page, layar: string) => {
  const lebar = await page.evaluate(() => {
    const salah: string[] = [];
    const d = document.documentElement;
    if (d.scrollWidth > window.innerWidth)
      salah.push(`halaman ${d.scrollWidth} > ${window.innerWidth}`);
    for (const el of document.querySelectorAll<HTMLElement>("body *")) {
      if (el.clientWidth <= 1 || el.getAttribute("role") === "toolbar")
        continue;
      const s = getComputedStyle(el);
      if (s.overflowX === "visible" || s.textOverflow === "ellipsis") continue;
      if (el.scrollWidth > el.clientWidth + 1)
        salah.push(
          `${el.tagName}.${el.className} ${el.scrollWidth} > ${el.clientWidth}`,
        );
    }
    return salah;
  });
  expect(lebar, `geser menyamping di ${layar}`).toEqual([]);
};

const tanpaPelanggaran = async (page: Page, layar: string) => {
  await page.evaluate(() => document.fonts.ready);
  // Animasi masuk (dialog, lembar) membuat kontras terbaca salah.
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => a.effect?.getTiming().iterations !== Infinity)
        .map((a) => a.finished.catch(() => null)),
    ),
  );
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect
    .soft(
      violations.map(
        (v) =>
          `${v.id}: ${v.help}\n  ${v.nodes.map((n) => n.target.join(" ")).join("\n  ")}`,
      ),
      `axe di ${layar}`,
    )
    .toEqual([]);
};

/** Dari halaman depan sampai halaman set. */
const pilihTujuan = async (page: Page) => {
  await page.goto(HALAMAN);
  await tombol(page, "Mulai").click();
  await expect(judul(page, "TOEFL ITP untuk apa?")).toBeVisible();
  await tombol(page, /^Beasiswa S2 dalam negeri/).click();
  await tombol(page, "Pakai tujuan ini").click();
  await expect(judul(page, "Pilih set")).toBeVisible();
};

const mulaiPerBagian = async (page: Page, set: number, bagian: string) => {
  await tombol(page, new RegExp(`^Set ${set}`)).click();
  await tombol(page, /^Per bagian/).click();
  await page
    .getByRole("group", { name: "Bagian yang dikerjakan" })
    .getByRole("button", { name: new RegExp(`^${bagian}`) })
    .click();
  const nama = bagian.split(" ")[0];
  await tombol(page, new RegExp(`^(Mulai|Ulangi) ${nama}$`)).click();
};

/** Structure set 1: soal 1 dan 3 benar, soal 2 dan 4 salah. */
const jawabStructure = async (page: Page) => {
  await pilih(page, 1, "rings").click();
  await next(page);
  await pilih(page, 2, "despite").click();
  await next(page);
  await tombol(page, "B: flies").click();
  await next(page);
  await tombol(page, "A: old").click();
};

const selesaikan = async (page: Page) => {
  await next(page);
  const dialog = page.getByRole("alertdialog");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Selesaikan" }).click();
};

/** Ubah penyimpanan dari halaman lain di asal yang sama, saat menu Simulasi
 * tidak berjalan: ujian dimundurkan `ms`, seperti selama itu ditinggal. */
const mundurkan = async (page: Page, ms: number) => {
  await page.goto("/dev/ui");
  await page.evaluate(
    ([k, n]) => {
      const u = JSON.parse(localStorage.getItem(k as string)!);
      for (const c of Object.values<Record<string, number | null>>(u.bagian))
        if (c.ditutup === null)
          for (const f of ["mulai", "selesai", "terlihat"])
            c[f] = c[f]! - (n as number);
      localStorage.setItem(k as string, JSON.stringify(u));
    },
    [UJIAN, ms],
  );
};

const rekamAudio = (page: Page) =>
  page.addInitScript(() => {
    const w = window as unknown as { __audio: HTMLMediaElement[] };
    w.__audio = [];
    const asli = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      if (!w.__audio.includes(this)) w.__audio.push(this);
      return asli.call(this);
    };
  });

/** Ada audio yang benar-benar berjalan (posisinya maju). */
const audioBerjalan = (page: Page) =>
  expect
    .poll(
      () =>
        page.evaluate(() =>
          (window as unknown as { __audio: HTMLMediaElement[] }).__audio.some(
            (a) => !a.paused && a.currentTime > 0.2,
          ),
        ),
      { timeout: 10_000 },
    )
    .toBe(true);

const mulaiListening = async (page: Page) => {
  await expect(judul(page, "Cek suara dulu")).toBeVisible();
  await expect(page.getByText("Audio sudah tersimpan")).toBeVisible();
  await tombol(page, "Mulai Listening").click();
};

const soalTerbuka = (page: Page, no: number, teks: string) =>
  expect(pilih(page, no, teks)).toBeEnabled({ timeout: 30_000 });

test("Per bagian: hasil, jumlah benar, pembahasan, dan alasan salah", async ({
  page,
}) => {
  await page.goto(HALAMAN);
  await tombol(page, "Mulai").click();
  await tombol(page, /^Beasiswa S2 dalam negeri/).click();
  await tanpaGeser(page, "tujuan");
  await tombol(page, "Pakai tujuan ini").click();

  // Set pertama yang belum dikerjakan sudah terpilih (RENCANA 4.1).
  await expect(tombol(page, /^Set 1/)).toHaveAttribute("aria-pressed", "true");
  await tanpaGeser(page, "pilih set");
  await mulaiPerBagian(page, 1, "Structure");

  await expect(page.getByRole("timer")).toBeVisible();
  await jawabStructure(page);
  // Selama ujian tidak ada jawaban benar (RENCANA 4.4).
  await expect(page.getByText("✓ Benar")).toHaveCount(0);
  await tanpaGeser(page, "soal Written Expression");
  await next(page);
  const dialog = page.getByRole("alertdialog");
  await expect(dialog).toContainText("Semua soal sudah dijawab");
  await expect(dialog).toContainText(/waktumu masih \d+ detik/);
  await dialog.getByRole("button", { name: "Selesaikan" }).click();

  await expect(judul(page, "31")).toBeVisible();
  await expect(page.getByText("Perkiraan skor Structure, Set 1")).toBeVisible();
  // Patokan per bagian = target ÷ 10 (RENCANA 4.6).
  await expect(
    page.getByRole("img", { name: /^Perkiraan skor 31 .*Patokan 50$/ }),
  ).toBeVisible();
  const baris = page.getByRole("listitem");
  await expect(baris.filter({ has: judul(page, "Structure") })).toContainText(
    "1 dari 2 benar",
  );
  await expect(
    baris.filter({ has: judul(page, "Written Expression") }),
  ).toContainText("1 dari 2 benar");
  await tanpaGeser(page, "hasil");
  const data = await simpanan(page, HASIL);
  expect(data.hasil).toHaveLength(1);
  expect(data.hasil[0].benar).toEqual({ structure: 2 });
  expect(await simpanan(page, UJIAN)).toBeNull();

  await tombol(page, "Lihat pembahasan").click();
  await expect(judul(page, "Pembahasan Set 1")).toBeVisible();
  await expect(tombol(page, "Yang salah, 2")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(tombol(page, "Semua, 4")).toBeVisible();
  // Alasan salah hanya di bawah pilihan yang salah dipilih.
  await expect(tombol(page, /^despite/)).toContainText("✕ Pilihanmu");
  await expect(tombol(page, /^despite/)).toContainText("Contoh alasan salah.");
  await expect(tombol(page, /^because/)).toContainText("✓ Benar");
  await expect(page.getByText("Contoh alasan salah.")).toHaveCount(1);
  await tanpaGeser(page, "pembahasan");
  await tombol(page, "Berikutnya").click();
  await expect(page.getByText("Written Expression · Soal 4")).toBeVisible();
  await expect(page.getByText("Seharusnya: accurate")).toBeVisible();

  // Per bagian tidak membuat set "selesai" (RENCANA 4.6).
  await page.goto(HALAMAN);
  await tombol(page, "Mulai").click();
  await expect(tombol(page, /^Set 1/)).toContainText("Belum");
});

test("reload di tengah bagian: waktu jalan, jawaban utuh, lanjut ke soal kosong pertama", async ({
  page,
}, info) => {
  await pilihTujuan(page);
  await mulaiPerBagian(page, 3, "Structure");
  await pilih(page, 1, "rings").click();
  await next(page);
  await next(page); // soal 2 dikosongkan
  await pilih(page, 3, "rings").click();
  const sebelum = await sisa(page);

  await page.goto("about:blank");
  await page.waitForTimeout(3000);
  await page.goto(HALAMAN);

  await expect(judul(page, "Structure masih berjalan")).toBeVisible();
  await expect(banner(page)).toContainText("TOEFL ITP Set 3.");
  await tanpaGeser(page, "halaman depan dengan banner");
  await tombol(page, "Lanjutkan").click();

  await expect(pilih(page, 2, "rings")).toBeVisible();
  expect(await sisa(page)).toBeLessThanOrEqual(sebelum - 3);
  await tombol(page, "Back").click();
  await expect(pilih(page, 1, "rings")).toHaveAttribute("aria-pressed", "true");
  await next(page);
  await next(page);
  await expect(pilih(page, 3, "rings")).toHaveAttribute("aria-pressed", "true");

  // Daftar nomor berukuran asli: lembar di HP, satu baris di desktop.
  if (info.project.name === "mobile") {
    await tombol(page, "Question list, 3 / 40").click();
    const lembar = page.getByRole("dialog");
    await expect(lembar).toContainText("2answered");
    await tanpaGeser(page, "lembar nomor");
    await lembar.getByRole("button", { name: "Question 40" }).click();
    await expect(lembar).toHaveCount(0);
  } else {
    await page
      .getByRole("toolbar", { name: "Question list" })
      .getByRole("button", { name: "Question 40" })
      .click();
  }
  await expect(page.getByText("Question 40 of 40")).toBeAttached();
  await tanpaGeser(page, "soal 40");
});

test("waktu habis saat soal terbuka: bagian terkunci, hasil tercatat sekali", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await pilihTujuan(page);
  await mulaiPerBagian(page, 1, "Structure");
  await pilih(page, 1, "rings").click();

  // Tidak disentuh sampai waktunya (30 detik) habis.
  await expect(judul(page, "31")).toBeVisible({ timeout: 45_000 });
  await expect(page.getByRole("timer")).toHaveCount(0);
  const cek = async () => {
    const data = await simpanan(page, HASIL);
    expect(data.hasil).toHaveLength(1);
    expect(data.hasil[0].jawaban).toEqual({ structure: { 1: 0 } });
    expect(data.hasil[0].benar).toEqual({ structure: 1 });
    expect(data.hasil[0].selesai - data.hasil[0].mulai).toBe(30_000);
    expect(await simpanan(page, UJIAN)).toBeNull();
  };
  await cek();
  for (let i = 0; i < 2; i++) {
    await page.reload();
    await expect(judul(page, "Simulasi tes")).toBeVisible();
    await expect(banner(page)).toHaveCount(0);
    await cek();
  }
});

test("waktu habis saat dialog Selesaikan terbuka: dialognya hilang", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await pilihTujuan(page);
  await mulaiPerBagian(page, 1, "Structure");
  await jawabStructure(page);
  await next(page);
  await expect(page.getByRole("alertdialog")).toBeVisible();
  await expect(judul(page, "31")).toBeVisible({ timeout: 45_000 });
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
  expect((await simpanan(page, HASIL)).hasil).toHaveLength(1);
});

test("waktu habis saat aplikasi ditutup: hasil tercatat tepat sekali", async ({
  page,
  context,
}) => {
  test.setTimeout(90_000);
  await pilihTujuan(page);
  await mulaiPerBagian(page, 1, "Structure");
  await pilih(page, 1, "rings").click();
  await page.close();

  const lagi = await context.newPage();
  await lagi.waitForTimeout(31_000);
  await lagi.goto(HALAMAN);
  await expect(judul(lagi, "31")).toBeVisible();
  for (let i = 0; i < 3; i++) {
    const data = await simpanan(lagi, HASIL);
    expect(data.hasil).toHaveLength(1);
    expect(data.hasil[0].jawaban).toEqual({ structure: { 1: 0 } });
    expect(await simpanan(lagi, UJIAN)).toBeNull();
    await lagi.reload();
    await expect(judul(lagi, "Simulasi tes")).toBeVisible();
    await expect(banner(lagi)).toHaveCount(0);
  }
});

test("ujian penuh: Listening sampai hasil, satu arah", async ({ page }) => {
  // Listening contoh 65 detik berjalan sungguhan.
  test.setTimeout(180_000);
  await rekamAudio(page);
  await pilihTujuan(page);
  await tombol(page, "Mulai Set 1").click();
  await tanpaGeser(page, "cek suara");
  await mulaiListening(page);

  await expect(judul(page, "Part A directions")).toBeVisible();
  await audioBerjalan(page);
  await tanpaGeser(page, "petunjuk Listening");

  await soalTerbuka(page, 1, "The shop is closed.");
  // Pertanyaan hanya terdengar, tanpa putar ulang (RENCANA 2.1).
  await expect(page.getByText("What does the man mean?")).toHaveCount(0);
  await expect(tombol(page, /putar|ulang|play|pause|replay/i)).toHaveCount(0);
  await expect(tombol(page, "Back")).toHaveCount(0);
  await expect(tombol(page, "Next")).toHaveCount(0);
  await tanpaGeser(page, "Listening Part A");
  await pilih(page, 1, "The shop is closed.").click();
  await soalTerbuka(page, 2, "Phoning the station");
  await pilih(page, 2, "Phoning the station").click();

  // Part B: pilihan semua soalnya tampil sejak audio mulai.
  await soalTerbuka(page, 3, "The library");
  await expect(pilih(page, 4, "After lunch")).toBeEnabled();
  await pilih(page, 3, "The library").click();
  await pilih(page, 4, "After lunch").click();
  await tanpaGeser(page, "Listening Part B");

  await soalTerbuka(page, 5, "Sea ice");
  await pilih(page, 5, "Sea ice").click();
  await pilih(page, 6, "It lowers the freezing point").click();

  await expect(judul(page, "Listening selesai")).toBeVisible({
    timeout: 45_000,
  });
  await expect(page.getByText("6 dari 6 terjawab")).toBeVisible();
  await expect(page.getByRole("timer")).toHaveCount(0);
  await tanpaGeser(page, "antar bagian");

  await tombol(page, "Mulai Structure").click();
  await pilih(page, 1, "rings").click();
  await next(page);
  await pilih(page, 2, "because").click();
  await next(page);
  await tombol(page, "B: flies").click();
  await next(page);
  await tombol(page, "D: accurately").click();
  await selesaikan(page);

  await expect(judul(page, "Structure selesai")).toBeVisible();
  // Reload di jeda: bagian yang lewat tidak bisa dibuka lagi.
  await page.reload();
  await expect(judul(page, /Set 1, tinggal Reading$/)).toBeVisible();
  await tombol(page, "Lanjutkan").click();
  await expect(judul(page, "Structure selesai")).toBeVisible();
  await expect(tombol(page, "Back")).toHaveCount(0);
  await expect(tombol(page, /Mulai (Listening|Structure)/)).toHaveCount(0);
  await tombol(page, "Mulai Reading").click();

  await tombol(page, "Lighthouses").click();
  await next(page);
  // Di bawah 1100 px tanpa nomor baris, soal menyebut paragraf.
  const lebar = page.viewportSize()!.width;
  await expect(
    page.getByRole("heading", {
      name: `The word "shore" in ${lebar >= 1100 ? "line 2" : "paragraph 1"} is closest in meaning to`,
    }),
  ).toBeVisible();
  await tombol(page, "ship").click();
  await tanpaGeser(page, "soal Reading");
  await next(page);
  await tombol(page, "Wood").click();
  await selesaikan(page);

  await expect(judul(page, "310")).toBeVisible();
  await expect(page.getByText("Perkiraan skor Set 1")).toBeVisible();
  const baris = page.getByRole("listitem");
  for (const [bagian, benar] of [
    ["Listening", "6 dari 6 benar"],
    ["Structure", "4 dari 4 benar"],
    ["Reading", "2 dari 3 benar"],
  ])
    await expect(baris.filter({ has: judul(page, bagian) })).toContainText(
      benar,
    );
  const data = await simpanan(page, HASIL);
  expect(data.hasil).toHaveLength(1);
  expect(data.hasil[0].benar).toEqual({
    listening: 6,
    structure: 4,
    reading: 2,
  });
  expect(await simpanan(page, UJIAN)).toBeNull();

  await tombol(page, "Lihat pembahasan").click();
  await expect(tombol(page, "Yang salah, 1")).toBeVisible();
  await expect(tombol(page, /^ship/)).toContainText("Contoh alasan salah.");

  await page.goto(HALAMAN);
  await expect(page.getByText("Skor 310")).toBeVisible();
  await expect(banner(page)).toHaveCount(0);
  await tombol(page, "Pilih set").click();
  await expect(tombol(page, /^Set 1/)).toContainText("310");
  await expect(tombol(page, /^Set 2/)).toHaveAttribute("aria-pressed", "true");
});

test("Listening setelah reload: audio terus berjalan, lanjut ke soal yang tepat", async ({
  page,
}) => {
  test.setTimeout(120_000);
  await rekamAudio(page);
  await pilihTujuan(page);
  await tombol(page, "Mulai Set 1").click();
  await mulaiListening(page);
  await soalTerbuka(page, 1, "The shop is closed.");
  await pilih(page, 1, "The shop is closed.").click();

  await page.reload();
  await expect(judul(page, "Listening masih berjalan")).toBeVisible();
  await tombol(page, "Lanjutkan").click();
  await expect(judul(page, "Audio terus berjalan")).toBeVisible();

  // Sekitar detik ke-29: soal 3 baru ditanyakan (boleh dijawab sampai 36).
  // Soal 2 sudah lewat tanpa dijawab.
  const u = await simpanan(page, UJIAN);
  await mundurkan(page, 29_000 - (Date.now() - u.bagian.listening.mulai));
  await page.goto(HALAMAN);
  await tombol(page, "Lanjutkan").click();
  await expect(judul(page, "Audio terus berjalan")).toBeVisible();
  await expect(page.getByText(/Kamu keluar selama \d+ detik/)).toBeVisible();
  await expect(
    page.locator("dl > div").filter({ hasText: "Terlewat" }),
  ).toContainText("Soal 2");
  await tanpaGeser(page, "Audio terus berjalan");
  await tombol(page, "Lanjut ke soal 3").click();

  await expect(
    page.getByRole("group", { name: "Question 3", exact: true }),
  ).toHaveAttribute("aria-current", "true");
  await audioBerjalan(page);
  await soalTerbuka(page, 3, "The library");
  await pilih(page, 3, "The library").click();
  expect((await simpanan(page, UJIAN)).bagian.listening.jawaban).toEqual({
    1: 1,
    3: 2,
  });

  // Waktu Listening habis selama aplikasi ditutup.
  await mundurkan(page, 60_000);
  await page.goto(HALAMAN);
  await expect(judul(page, "Structure belum dimulai")).toBeVisible();
  await tombol(page, "Lanjutkan").click();
  await expect(judul(page, "Listening selesai")).toBeVisible();
  await expect(page.getByText("2 dari 6 terjawab")).toBeVisible();
});

test("ujian penuh: waktu Structure habis saat ditinggal, bagiannya terkunci", async ({
  page,
}) => {
  await pilihTujuan(page);
  await tombol(page, "Mulai Set 1").click();
  await mulaiListening(page);
  await expect(judul(page, "Part A directions")).toBeVisible();
  await mundurkan(page, 70_000);
  await page.goto(HALAMAN);
  await tombol(page, "Lanjutkan").click();
  await tombol(page, "Mulai Structure").click();
  await pilih(page, 1, "rings").click();

  await mundurkan(page, 40_000);
  await page.goto(HALAMAN);
  await expect(judul(page, /Set 1, tinggal Reading$/)).toBeVisible();
  await tombol(page, "Lanjutkan").click();
  await expect(judul(page, "Waktu Structure habis")).toBeVisible();
  await expect(
    page.locator("dl > div").filter({ hasText: "Terjawab" }),
  ).toContainText("1 dari 4");
  await expect(pilih(page, 1, "rings")).toHaveCount(0);
  await expect(tombol(page, "Back")).toHaveCount(0);
  await tanpaGeser(page, "Waktu Structure habis");
  const u = await simpanan(page, UJIAN);
  expect(u.bagian.structure.ditutup).toBe(u.bagian.structure.selesai);
  expect(u.bagian.structure.jawaban).toEqual({ 1: 0 });
  expect((await simpanan(page, HASIL)).hasil).toEqual([]);
});

test("memulai ujian lain: konfirmasi, Batal tidak menghapus apa pun", async ({
  page,
}) => {
  await pilihTujuan(page);
  await mulaiPerBagian(page, 3, "Structure");
  await pilih(page, 1, "rings").click();

  await tombol(page, "Keluar dari simulasi").click();
  const dialog = page.getByRole("alertdialog");
  await expect(dialog).toContainText("Waktu tetap berjalan");
  await tanpaGeser(page, "dialog keluar");
  await dialog.getByRole("button", { name: "Lanjut mengerjakan" }).click();
  await expect(page.getByRole("timer")).toBeVisible();
  await tombol(page, "Keluar dari simulasi").click();
  await dialog.getByRole("button", { name: "Keluar", exact: true }).click();
  await expect(judul(page, "Structure masih berjalan")).toBeVisible();

  const sebelum = await simpanan(page, UJIAN);
  await tombol(page, "Mulai").click();
  await mulaiPerBagian(page, 2, "Structure");
  await expect(dialog).toContainText("Structure di Set 3 masih berjalan.");
  await tanpaGeser(page, "dialog ujian baru");
  await dialog.getByRole("button", { name: "Batal" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(judul(page, "Pilih set")).toBeVisible();
  expect(await simpanan(page, UJIAN)).toEqual(sebelum);
  // Escape juga berarti Batal.
  await tombol(page, "Mulai Structure").click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  expect(await simpanan(page, UJIAN)).toEqual(sebelum);

  await tombol(page, "Mulai Structure").click();
  await dialog.getByRole("button", { name: "Mulai yang baru" }).click();
  await expect(pilih(page, 1, "rings")).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  expect((await simpanan(page, UJIAN)).set).toBe("contoh-itp-2");
});

test("selama ujian, Tab tidak keluar ke halaman di belakang", async ({
  page,
}) => {
  await pilihTujuan(page);
  await mulaiPerBagian(page, 3, "Structure");
  await expect(pilih(page, 1, "rings")).toBeVisible();
  // Halaman contoh tidak punya menu. Satu tombol di <main> mewakili menu
  // AppShell yang nanti ada di belakang layar ujian.
  await page.evaluate(() => {
    const b = document.createElement("button");
    b.textContent = "Menu di belakang";
    document.querySelector("main")!.append(b);
  });
  const keluar: string[] = [];
  for (const kunci of ["Tab", "Shift+Tab"])
    for (let i = 0; i < 60; i++) {
      await page.keyboard.press(kunci);
      const el = await page.evaluate(() => {
        const a = document.activeElement as HTMLElement;
        return a.closest("main") && !a.closest(".fixed") ? a.textContent : null;
      });
      if (el) keluar.push(`${kunci} ke-${i + 1}: ${el}`);
    }
  expect(keluar).toEqual([]);
});

test.describe("axe", () => {
  test("halaman depan, tujuan, set", async ({ page }) => {
    await page.goto(HALAMAN);
    await expect(judul(page, "Simulasi tes")).toBeVisible();
    await tanpaPelanggaran(page, "halaman depan");
    await tanpaGeser(page, "halaman depan");
    await tombol(page, "Mulai").click();
    await tanpaPelanggaran(page, "tujuan");
    await tombol(page, /^Syarat kampus/).click();
    await tombol(page, "Pakai tujuan ini").click();
    await expect(
      page.getByRole("alert").filter({ hasText: "Isi antara" }),
    ).toBeVisible();
    await tanpaPelanggaran(page, "tujuan isi sendiri salah");
    await tanpaGeser(page, "tujuan isi sendiri");
    await page.getByLabel("Skor yang diminta").fill("475");
    await tombol(page, "Pakai target 475").click();
    await expect(judul(page, "Pilih set")).toBeVisible();
    await expect(page.getByText("Target 475 · Syarat kampus")).toBeVisible();
    await tanpaPelanggaran(page, "set, ujian penuh");
    await tombol(page, /^Per bagian/).click();
    await tanpaPelanggaran(page, "set, per bagian");
    await tanpaGeser(page, "set, per bagian");
  });

  test("hasil dan pembahasan", async ({ page }) => {
    await page.goto(HALAMAN);
    await page.evaluate((kunci) => {
      localStorage.setItem(
        kunci,
        JSON.stringify({
          tujuan: {
            itp: { id: "s2-dalam-negeri", isi: null, diubah: 1 },
          },
          hasil: [
            {
              id: "contoh-itp:penuh:1",
              tes: "itp",
              set: "contoh-itp",
              mode: "penuh",
              mulai: 1,
              selesai: 2,
              jawaban: {
                listening: { 1: 0 },
                structure: { 1: 0, 2: 0 },
                reading: { 1: 0, 2: 1 },
              },
              benar: { listening: 0, structure: 1, reading: 1 },
            },
          ],
        }),
      );
    }, HASIL);
    await page.reload();
    await tombol(page, "Pilih set").click();
    await tombol(page, /^Set 1/).click();
    await tanpaPelanggaran(page, "set dengan hasil");
    await tombol(page, /^Lihat hasil/).click();
    await expect(judul(page, "310")).toBeVisible();
    await tanpaPelanggaran(page, "hasil");
    await tanpaGeser(page, "hasil ujian penuh");
    await tombol(page, "Lihat pembahasan").click();
    await tanpaPelanggaran(page, "pembahasan Listening");
    await tombol(page, /^Semua,/).click();
    for (let i = 0; i < 12; i++) {
      await tanpaGeser(page, `pembahasan ${i + 1}`);
      // Written Expression (soal 9) dan Reading (soal 11).
      if (i === 8 || i === 11 - 1)
        await tanpaPelanggaran(page, `pembahasan ${i + 1}`);
      const lanjut = tombol(page, "Berikutnya");
      if (await lanjut.isDisabled()) break;
      await lanjut.click();
    }
  });

  test("layar soal", async ({ page }) => {
    await pilihTujuan(page);
    await mulaiPerBagian(page, 3, "Reading");
    await expect(page.getByRole("timer")).toBeVisible();
    await tanpaPelanggaran(page, "soal Reading");
    await tanpaGeser(page, "soal Reading berukuran asli");
  });
});
