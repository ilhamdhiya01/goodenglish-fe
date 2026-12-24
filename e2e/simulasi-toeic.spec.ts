import type { Page } from "@playwright/test";

import { openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import {
  audioBerjalan,
  banner,
  judul,
  mulaiPerBagian,
  mundurkan,
  next,
  pilih,
  rekamAudio,
  simpanan,
  tanpaGeser,
  tanpaPelanggaran,
  tombol,
} from "./support/simulasi";

// Simulasi TOEIC (docs/simulasi-tes/RENCANA.md, Tahap 2a) lewat
// /dev/simulasi?tes=toeic dengan set contoh. Set 1 kecil: Listening 99 detik
// berjalan sungguhan, Reading 60 detik. Set 2 berukuran asli (Reading 75
// menit). HP diuji di lebar 360 px.
//
// Jadwal Listening set 1, dalam detik: soal 1 ditanyakan 2–10, soal 2 12–20,
// percakapan 22–27, soal 3 27–37, soal 4 (grafik) 37–51, soal 5 51–61,
// pembicaraan 63–69, soal 6 69–79, soal 7 79–89, soal 8 89–99.

const HALAMAN = "/dev/simulasi?tes=toeic";
const HASIL = "ge-simulasi-v1:dev";
const UJIAN = "ge-simulasi-ujian-v1:dev-toeic";
const BUKU = "vocab-mistakes-v1";

test.beforeEach(async ({ page }, info) => {
  if (info.project.name === "mobile")
    await page.setViewportSize({ width: 360, height: 740 });
});

const diHp = (page: Page) => page.viewportSize()!.width < 700;

/** axe dan tidak ada geser ke samping. */
const periksa = async (page: Page, layar: string) => {
  await tanpaGeser(page, layar);
  await tanpaPelanggaran(page, layar);
};

/** Dari halaman depan sampai halaman set, dengan target 605. */
const pilihTujuan = async (page: Page) => {
  await page.goto(HALAMAN);
  await tombol(page, /^TOEIC/).click();
  await tombol(page, /^Lamaran atau kenaikan jabatan/).click();
  await page.getByLabel("Skor yang diminta").fill("605");
  await tombol(page, "Pakai target 605").click();
  await expect(judul(page, "Pilih set")).toBeVisible();
};

const mulaiListening = async (page: Page) => {
  await expect(judul(page, "Cek suara dulu")).toBeVisible();
  await expect(page.getByText("Audio sudah tersimpan")).toBeVisible();
  await tombol(page, "Mulai Listening").click();
};

const grup = (page: Page, no: number) =>
  page.getByRole("group", { name: `Question ${no}`, exact: true });

/** Pilihan Part 6 dan 7 ada di daerah (region) soalnya, bukan group seperti
 * Part 1–5. */
const pilihTeks = (page: Page, no: number, teks: string) =>
  page
    .getByRole("region", { name: `Question ${no}`, exact: true })
    .getByRole("button", { name: teks, exact: true });

const tab = (page: Page, no: number) =>
  page.getByRole("tab", { name: new RegExp(`^${no}( answered)?$`) });

/** Soal yang sedang dibacakan (Part 3–4): di HP tabnya pindah sendiri. */
const dibacakan = async (page: Page, no: number) => {
  await expect(grup(page, no)).toHaveAttribute("aria-current", "true", {
    timeout: 30_000,
  });
  if (diHp(page))
    await expect(tab(page, no)).toHaveAttribute("aria-selected", "true");
};

/** Tombol tandai: "Mark item for review" (desktop), "Mark for review" atau
 * "Mark" (HP), "Marked" setelah ditandai di HP. */
const tandai = (page: Page) => tombol(page, /^Mark/);

const nomorReview = (page: Page) => tombol(page, /^Question \d+/);

const diSoal = (page: Page, no: number) =>
  expect(
    page.getByRole("status").getByText(`Question ${no} of`),
  ).toBeAttached();

/** Detik yang tertulis di tombol waktu Reading. */
const waktuReading = async (page: Page) => {
  const teks = await tombol(page, /Hide time$/).innerText();
  const [, m, s] = teks.match(/(\d+):(\d\d)/)!;
  return Number(m) * 60 + Number(s);
};

const bukaDariReview = async (page: Page, no: number) => {
  await tombol(page, "Review").click();
  await tombol(page, new RegExp(`^Question ${no}(, |$)`)).click();
  await diSoal(page, no);
};

test("ujian penuh: halaman depan, Part 1–4 sendiri, jeda, Reading, hasil", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await rekamAudio(page);
  await page.goto(HALAMAN);

  // Halaman depan berupa daftar baris kalau tesnya lebih dari satu.
  await expect(judul(page, "Simulasi tes")).toBeVisible();
  await expect(page.getByRole("listitem")).toHaveCount(2);
  await expect(tombol(page, /^TOEFL ITP/)).toBeVisible();
  await expect(tombol(page, /^TOEIC/)).toContainText("200 soal, 120 menit");
  await periksa(page, "halaman depan");

  await tombol(page, /^TOEIC/).click();
  await expect(judul(page, "TOEIC untuk apa?")).toBeVisible();
  await periksa(page, "tujuan");
  await tombol(page, /^Lamaran atau kenaikan jabatan/).click();
  await page.getByLabel("Skor yang diminta").fill("603");
  await tombol(page, "Pakai tujuan ini").click();
  await expect(
    page.getByRole("alert").filter({ hasText: "kelipatan 5" }),
  ).toBeVisible();
  await periksa(page, "tujuan, isian salah");
  await page.getByLabel("Skor yang diminta").fill("605");
  await tombol(page, "Pakai target 605").click();

  await expect(judul(page, "Pilih set")).toBeVisible();
  await expect(tombol(page, /^Set 1/)).toHaveAttribute("aria-pressed", "true");
  await periksa(page, "pilih set");
  await tombol(page, "Mulai Set 1").click();

  await expect(judul(page, "Cek suara dulu")).toBeVisible();
  await expect(page.getByText("Audio sudah tersimpan")).toBeVisible();
  await periksa(page, "cek suara");
  await tombol(page, "Mulai Listening").click();

  // Part 1: empat huruf, pernyataannya tidak tertulis (RENCANA 2.2).
  await expect(judul(page, "Part 1 directions")).toBeVisible();
  await audioBerjalan(page);
  await expect(grup(page, 1).getByRole("button")).toHaveText(
    ["A", "B", "C", "D"],
    { timeout: 30_000 },
  );
  await pilih(page, 1, "C").click();
  await expect(
    page.getByRole("img", { name: "A man in front of a building" }),
  ).toBeVisible();
  await expect(page.getByText(/He is (opening|carrying)/)).toHaveCount(0);
  await expect(tombol(page, /putar|ulang|play|pause|replay/i)).toHaveCount(0);
  await expect(tombol(page, /^(Back|Next)$/)).toHaveCount(0);
  await periksa(page, "Part 1");

  // Part 2: tiga huruf, soal 1 tidak bisa dibuka lagi.
  await expect(grup(page, 2).getByRole("button")).toHaveText(["A", "B", "C"], {
    timeout: 30_000,
  });
  await pilih(page, 2, "B").click();
  await expect(grup(page, 1)).toHaveCount(0);
  await expect(
    page.getByText(/leave the package|On the front desk|At three o'clock/),
  ).toHaveCount(0);
  await periksa(page, "Part 2");

  // Part 3: pertanyaan dan grafik tampil, tiga soal satu rekaman.
  await expect(grup(page, 3)).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole("cell", { name: "Cedar" })).toBeVisible();
  if (diHp(page))
    await expect(tab(page, 3)).toHaveAttribute("aria-selected", "true");
  await pilih(page, 3, "Reserving a room").click();
  await periksa(page, "Part 3");

  await dibacakan(page, 4);
  // Soal yang waktunya lewat terkunci, jawabannya tetap terlihat.
  if (diHp(page)) await tab(page, 3).click();
  await expect(pilih(page, 3, "Reserving a room")).toBeDisabled();
  await expect(pilih(page, 3, "Reserving a room")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  if (diHp(page)) await tab(page, 4).click();
  await pilih(page, 4, "$35").click();
  // Soal bergrafik berjeda 12 detik.
  await expect(page.getByText(/ in (9|1[0-2]) seconds$/)).toBeVisible({
    timeout: 15_000,
  });

  // Tab yang tadi dipilih diganti saat pertanyaan berikutnya dibacakan.
  if (diHp(page)) await tab(page, 3).click();
  await dibacakan(page, 5);
  await pilih(page, 5, "On Friday").click();

  // Part 4.
  await expect(grup(page, 6)).toBeVisible({ timeout: 30_000 });
  await expect(grup(page, 3)).toHaveCount(0);
  await dibacakan(page, 6);
  await pilih(page, 6, "To say a repair is finished").click();
  await periksa(page, "Part 4");
  await dibacakan(page, 7);
  await pilih(page, 7, "A printer").click();
  await dibacakan(page, 8);
  await pilih(page, 8, "Come before six").click();

  await expect(judul(page, "Listening selesai")).toBeVisible({
    timeout: 30_000,
  });
  await expect(page.getByText("8 dari 8 terjawab")).toBeVisible();
  await expect(page.getByRole("timer")).toHaveCount(0);
  await periksa(page, "antar bagian");

  await tombol(page, "Mulai Reading").click();
  await diSoal(page, 101);
  await pilih(page, 101, "significant").click(); // salah
  await next(page);
  await pilih(page, 102, "by").click(); // benar
  await tombol(page, "Review").click();
  await tombol(page, /^Finish/).click();
  const dialog = page.getByRole("alertdialog");
  await expect(dialog).toContainText("11 soal belum dijawab");
  await dialog.getByRole("button", { name: "Selesaikan" }).click();

  // L 8/8 dan R 1/13 keduanya di baris tabel 0–19: 5–60, total 10–120.
  await expect(judul(page, "10–120")).toBeVisible();
  await expect(page.getByText("Perkiraan skor Set 1")).toBeVisible();
  await expect(
    page.getByText("Kurang sekitar 485 poin dari target"),
  ).toBeVisible();
  const baris = page.getByRole("listitem");
  await expect(baris.filter({ has: judul(page, "Listening") })).toContainText(
    "8 dari 8 benar",
  );
  await expect(baris.filter({ has: judul(page, "Reading") })).toContainText(
    "1 dari 13 benar",
  );
  await expect(page.getByText(/Paling cepat naik lewat/)).toContainText(
    "Reading, terutama Part 7: 0 dari 7 benar",
  );
  await periksa(page, "hasil ujian penuh");
  // Bilah tombol di HP tidak ikut terbaca tanpaGeser.
  const kanan = await tombol(page, "Lihat pembahasan").evaluate(
    (b) => b.getBoundingClientRect().right,
  );
  expect(kanan).toBeLessThanOrEqual(page.viewportSize()!.width);

  const data = await simpanan(page, HASIL);
  expect(data.hasil).toHaveLength(1);
  expect(data.hasil[0].benar).toEqual({ listening: 8, reading: 1 });
  expect(await simpanan(page, UJIAN)).toBeNull();
  // Set contoh tidak masuk Buku kesalahanku.
  expect(await simpanan(page, BUKU)).toBeNull();

  await page.goto(HALAMAN);
  await expect(tombol(page, /^TOEIC/)).toContainText("Skor 10–120");
  await expect(banner(page)).toHaveCount(0);
});

test("petunjuk Part 1–4 dan dialog keluar: axe dan tanpa geser", async ({
  page,
}) => {
  await pilihTujuan(page);
  await tombol(page, "Mulai Set 1").click();
  await mulaiListening(page);
  await expect(judul(page, "Part 1 directions")).toBeVisible();
  const mulai = (await simpanan(page, UJIAN)).bagian.listening.mulai;

  // Tiap petunjuk hanya 2 detik, jadi jamnya dibekukan di dalamnya.
  for (const [part, detik] of [
    [1, 0.5],
    [2, 10.5],
    [3, 20.5],
    [4, 61.5],
  ]) {
    await page.clock.setFixedTime(mulai + detik * 1000);
    await expect(judul(page, `Part ${part} directions`)).toBeVisible();
    await periksa(page, `petunjuk Part ${part}`);
  }
  await tombol(page, "Keluar dari simulasi").click();
  await expect(page.getByRole("alertdialog")).toContainText(
    "Waktu tetap berjalan",
  );
  await periksa(page, "dialog keluar");
});

test("Listening setelah reload: satu ketukan, kembali di posisi jadwal", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await rekamAudio(page);
  await pilihTujuan(page);
  await tombol(page, "Mulai Set 1").click();
  await mulaiListening(page);
  await pilih(page, 1, "A").click({ timeout: 30_000 });

  await page.reload();
  await expect(judul(page, "Listening masih berjalan")).toBeVisible();
  await expect(banner(page)).toContainText("TOEIC Set 1.");
  await periksa(page, "halaman depan dengan banner");

  // Sekitar detik ke-63: pembicaraan Part 4 baru mulai diputar.
  const u = await simpanan(page, UJIAN);
  await mundurkan(
    page,
    63_000 - (Date.now() - u.bagian.listening.mulai),
    UJIAN,
  );
  await page.goto(HALAMAN);
  await tombol(page, "Lanjutkan").click();
  await expect(judul(page, "Audio terus berjalan")).toBeVisible();
  await expect(
    page.locator("dl > div").filter({ hasText: "Terlewat" }),
  ).toContainText("Soal 2–5");
  await tanpaGeser(page, "Audio terus berjalan");

  await tombol(page, "Lanjut ke soal 6").click();
  await audioBerjalan(page);
  // Posisi audionya mengikuti jadwal (rekaman mulai di detik ke-63).
  const mulai = (await simpanan(page, UJIAN)).bagian.listening.mulai;
  const beda = await page.evaluate((m) => {
    const a = (
      window as unknown as { __audio: HTMLMediaElement[] }
    ).__audio.find((x) => !x.paused)!;
    return (Date.now() - m - 63_000) / 1000 - a.currentTime;
  }, mulai);
  expect(Math.abs(beda), "selisih audio dan jadwal, detik").toBeLessThan(1.5);
  await expect(grup(page, 6)).toBeVisible();
  await expect(grup(page, 3)).toHaveCount(0);
  await dibacakan(page, 6);
  await pilih(page, 6, "To change a price").click();
  expect((await simpanan(page, UJIAN)).bagian.listening.jawaban).toEqual({
    1: 0,
    6: 0,
  });
  await tanpaPelanggaran(page, "Part 4 setelah reload");
});

test("Reading: maju mundur, tandai, sembunyikan waktu, Review, reload, Finish", async ({
  page,
}) => {
  test.setTimeout(150_000);
  await pilihTujuan(page);
  await mulaiPerBagian(page, 2, "Reading");

  await diSoal(page, 101);
  await expect(tombol(page, "Back")).toBeDisabled();
  await pilih(page, 101, "significantly").click();
  await next(page);
  await next(page); // 102 dikosongkan
  await pilih(page, 103, "significant").click();
  await tombol(page, "Back").click();
  await tombol(page, "Back").click();
  await expect(pilih(page, 101, "significantly")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await periksa(page, "Part 5");

  // Lompat ke Part 6 dan 7, lalu mundur lagi melewati batas part.
  await bukaDariReview(page, 131);
  await expect(page.getByText(/Questions 131–134 refer to/)).toBeVisible();
  await expect(page.locator("mark")).toHaveText("131");
  await pilihTeks(page, 131, "while").click();
  await tandai(page).click();
  await expect(tandai(page)).toHaveAttribute("aria-pressed", "true");
  await periksa(page, "Part 6");
  await tombol(page, "Back").click();
  await diSoal(page, 130);
  await expect(tandai(page)).toHaveAttribute("aria-pressed", "false");

  await bukaDariReview(page, 147);
  await tandai(page).click();
  await periksa(page, "Part 7, satu teks");
  if (diHp(page)) {
    await tombol(page, "Hide question").click();
    await expect(tombol(page, "Show question")).toBeVisible();
    await periksa(page, "Part 7, panel soal ditutup");
    await tombol(page, "Show question").click();
  }
  await tombol(page, "Back").click();
  await diSoal(page, 146);
  for (const [no, teks] of [
    [176, 2],
    [186, 3],
  ]) {
    await bukaDariReview(page, no);
    await expect(
      page.getByRole("group", { name: `Text ${teks} of ${teks}` }),
    ).toBeAttached();
    await periksa(page, `Part 7, ${teks} teks`);
  }

  // Waktu bisa disembunyikan dan tetap berjalan.
  const sebelum = await waktuReading(page);
  expect(sebelum).toBeGreaterThan(74 * 60 - 60);
  await tombol(page, /Hide time$/).click();
  await expect(tombol(page, "Show time")).toBeVisible();
  await expect(page.getByRole("banner").getByText(/\d+:\d\d/)).toHaveCount(0);
  await periksa(page, "waktu disembunyikan");
  await page.waitForTimeout(2000);
  await tombol(page, "Show time").click();
  expect(await waktuReading(page)).toBeLessThanOrEqual(sebelum - 2);

  // Review dan ketiga saringan.
  await tombol(page, "Review").click();
  const ringkas = (n: number, teks: string) =>
    expect(
      page.locator("span").filter({ hasText: new RegExp(`^${n}${teks}$`) }),
    ).toBeVisible();
  await ringkas(3, "answered");
  await ringkas(97, "unanswered");
  await ringkas(2, "marked");
  await expect(nomorReview(page)).toHaveCount(100);
  await periksa(page, "Review, All");
  await tombol(page, "Unanswered").click();
  await expect(nomorReview(page)).toHaveCount(97);
  await expect(tombol(page, /^Question 101(,|$)/)).toHaveCount(0);
  await periksa(page, "Review, Unanswered");
  await tombol(page, "Marked").click();
  await expect(nomorReview(page)).toHaveCount(2);
  await expect(tombol(page, "Question 131, answered, marked")).toBeVisible();
  await expect(tombol(page, "Question 147, marked")).toBeVisible();
  await periksa(page, "Review, Marked");
  await tombol(page, "Question 131, answered, marked").click();
  await diSoal(page, 131);
  await expect(pilihTeks(page, 131, "while")).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  // Reload: kembali ke soal kosong pertama, jawaban dan tanda utuh.
  await page.reload();
  await expect(judul(page, "Reading masih berjalan")).toBeVisible();
  await tombol(page, "Lanjutkan").click();
  await diSoal(page, 102);
  expect((await simpanan(page, UJIAN)).bagian.reading.ditandai).toEqual([
    131, 147,
  ]);

  // Next di soal terakhir membuka Review dan konfirmasinya (RENCANA 4.5).
  await bukaDariReview(page, 200);
  await next(page);
  const dialog = page.getByRole("alertdialog");
  await expect(dialog).toContainText("97 soal belum dijawab");
  await expect(dialog).toContainText(/waktumu masih/);
  await periksa(page, "dialog Finish");
  await dialog.getByRole("button", { name: "Periksa lagi" }).click();
  await expect(nomorReview(page)).toHaveCount(100);
  await tombol(page, /^Finish/).click();
  await dialog.getByRole("button", { name: "Selesaikan" }).click();

  // Per bagian: hanya skor bagian itu, patokan = 605 ÷ 2 dibulatkan ke 305.
  await expect(judul(page, "5–60")).toBeVisible();
  await expect(page.getByText("Perkiraan skor Reading, Set 2")).toBeVisible();
  await expect(
    page.getByRole("img", { name: /^Perkiraan skor 5–60 .*Patokan 305$/ }),
  ).toBeVisible();
  await periksa(page, "hasil Reading");
  await page.goto(HALAMAN);
  await tombol(page, /^TOEIC/).click();
  await expect(tombol(page, /^Set 2/)).toContainText("Belum");
});

test("waktu Reading habis: langsung ke hasil, tercatat sekali", async ({
  page,
}) => {
  test.setTimeout(150_000);
  await pilihTujuan(page);
  await mulaiPerBagian(page, 1, "Reading");
  await pilih(page, 101, "significantly").click();
  await tombol(page, "Review").click();
  await tombol(page, /^Finish/).click();
  await expect(page.getByRole("alertdialog")).toBeVisible();

  await expect(judul(page, "5–60")).toBeVisible({ timeout: 80_000 });
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
  const cek = async () => {
    const data = await simpanan(page, HASIL);
    expect(data.hasil).toHaveLength(1);
    expect(data.hasil[0].jawaban).toEqual({ reading: { 101: 1 } });
    expect(data.hasil[0].selesai - data.hasil[0].mulai).toBe(60_000);
    expect(await simpanan(page, UJIAN)).toBeNull();
  };
  await cek();
  await page.reload();
  await expect(banner(page)).toHaveCount(0);
  await cek();
});

/** Melewati tiap soal di pembahasan "Semua" sambil memeriksanya. */
const jelajahi = async (
  page: Page,
  daftar: [no: number, part: number, cek: () => Promise<void>][],
) => {
  for (const [i, [no, part, cek]] of daftar.entries()) {
    await expect(
      page.getByRole("status").filter({ hasText: `Part ${part} · Soal ${no}` }),
    ).toBeVisible();
    await cek();
    await periksa(page, `pembahasan soal ${no}`);
    if (i + 1 < daftar.length) await tombol(page, "Berikutnya").click();
  }
  await expect(tombol(page, "Berikutnya")).toBeDisabled();
};

const bisaDiputar = async (page: Page) => {
  await tombol(page, "Dengarkan lagi").click();
  await audioBerjalan(page);
  await expect(page.getByText(/gagal diputar/)).toHaveCount(0);
};

test("per bagian Listening: hasil dan pembahasan Part 1–4", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await rekamAudio(page);
  await pilihTujuan(page);
  await mulaiPerBagian(page, 1, "Listening");
  await mulaiListening(page);
  await pilih(page, 1, "A").click({ timeout: 30_000 }); // salah
  await mundurkan(page, 110_000, UJIAN);
  await page.goto(HALAMAN);

  await expect(judul(page, "5–60")).toBeVisible();
  await expect(page.getByText("Perkiraan skor Listening, Set 1")).toBeVisible();
  await expect(
    page.getByRole("img", { name: /^Perkiraan skor 5–60 .*Patokan 305$/ }),
  ).toBeVisible();
  await expect(judul(page, "Per part")).toBeAttached();
  await expect(page.getByRole("listitem")).toHaveCount(4);
  await periksa(page, "hasil Listening");

  await tombol(page, "Lihat pembahasan").click();
  await expect(tombol(page, "Yang salah, 8")).toBeVisible();
  await tombol(page, "Semua, 8").click();

  const foto = page.getByRole("img", { name: "A man in front of a building" });
  const grafik = page.getByRole("cell", { name: "Cedar" });
  const tulisan = (t: string | RegExp) => async () => {
    await expect(page.getByText(t).first()).toBeVisible();
  };
  await jelajahi(page, [
    [
      1,
      1,
      async () => {
        await expect(foto).toBeVisible();
        expect(
          await foto.evaluate((i: HTMLImageElement) => i.naturalWidth),
        ).toBeGreaterThan(0);
        await expect(tombol(page, /opening a window/)).toContainText(
          "✕ Pilihanmu",
        );
        await expect(tombol(page, /carrying a box/)).toContainText("✓ Benar");
        await bisaDiputar(page);
      },
    ],
    [
      2,
      2,
      async () => {
        await tulisan("Where should I leave the package?")();
        await expect(tombol(page, /On the front desk/)).toContainText(
          "✓ Benar",
        );
        await bisaDiputar(page);
      },
    ],
    [
      3,
      3,
      async () => {
        await expect(grafik).toBeVisible();
        await tulisan(/I need a room for twelve people/)();
        await bisaDiputar(page);
      },
    ],
    [4, 3, async () => expect(grafik).toBeVisible()],
    [5, 3, async () => expect(grafik).toBeVisible()],
    [
      6,
      4,
      async () => {
        await tulisan(/This is the repair shop/)();
        await bisaDiputar(page);
      },
    ],
    [7, 4, tulisan("What item is mentioned?")],
    [8, 4, tulisan("What is the listener asked to do?")],
  ]);
});

test("per bagian Reading: pembahasan Part 5–7 dengan teksnya", async ({
  page,
}) => {
  test.setTimeout(150_000);
  await pilihTujuan(page);
  await mulaiPerBagian(page, 1, "Reading");
  await tombol(page, "Review").click();
  await tombol(page, /^Finish/).click();
  await page
    .getByRole("alertdialog")
    .getByRole("button", { name: "Selesaikan" })
    .click();
  await tombol(page, "Lihat pembahasan").click();
  await tombol(page, "Semua, 13").click();

  const tulisan = (t: string | RegExp) => async () => {
    await expect(page.getByText(t).first()).toBeVisible();
  };
  const p6 = tulisan(/The pool will be closed/);
  await jelajahi(page, [
    [101, 5, tulisan(/The new software has/)],
    [102, 5, tulisan(/All forms must be returned/)],
    [103, 6, p6],
    [104, 6, p6],
    [105, 6, p6],
    [106, 6, p6],
    [107, 7, tulisan("The projector in Room 4 isn't working.")],
    [108, 7, tulisan(/what does Mr. Reyes most likely mean/)],
    [109, 7, tulisan("Staff Workshop")],
    [110, 7, tulisan("Registration Form")],
    [111, 7, tulisan("Harbor Boat Tours")],
    [112, 7, tulisan("Heron")],
    [113, 7, tulisan(/We are a group of twelve/)],
  ]);
});

// Set rilis, di menu Simulasi yang asli.

const bukaAsli = async (page: Page, no: number, bagian: string) => {
  await openApp(page, "/simulasi");
  await expect(tombol(page, /^TOEFL ITP/)).toBeVisible();
  await tombol(page, /^TOEIC/).click();
  await tombol(page, /^Latihan saja/).click();
  await tombol(page, /^Pakai tujuan ini/).click();
  await mulaiPerBagian(page, no, bagian);
};

for (const [no, muat] of [
  [1, () => import("../lib/simulasi/set/toeic-1")],
  [2, () => import("../lib/simulasi/set/toeic-2")],
  [3, () => import("../lib/simulasi/set/toeic-3")],
] as const) {
  test(`Set ${no}: semua soal Reading, dan Part 5 yang salah masuk buku sekali`, async ({
    page,
    api,
  }) => {
    test.setTimeout(240_000);
    const { set } = await muat();
    await bukaAsli(page, no, "Reading");
    const soal = set.part5[0];
    const salah = soal.pilihan[(soal.kunci + 1) % 4];
    await pilih(page, 101, salah).click();
    for (let n = 102; n <= 200; n++) {
      await next(page);
      await expect(
        page
          .getByText(`Question ${n} of 200`)
          .or(page.getByText(`${n}`, { exact: true }))
          .filter({ visible: true })
          .first(),
      ).toBeVisible();
      await tanpaGeser(page, `soal ${n}`);
    }
    await next(page);
    await page
      .getByRole("alertdialog")
      .getByRole("button", { name: "Selesaikan" })
      .click();
    await expect(judul(page, "5–60")).toBeVisible();
    // Di aplikasi asli buku ini tersimpan di server.
    const buku = () =>
      (
        (api.lastPut("mistakes") as { items?: Record<string, unknown>[] })
          ?.items ?? []
      ).map((m) => [m.refId, m.count, m.source]);
    const sekali = [[`${set.id}:part5:101`, 1, "Simulasi"]];
    await expect.poll(buku).toEqual(sekali);
    await page.goto("/simulasi");
    await expect(tombol(page, /^TOEIC/)).toBeVisible();
    expect(buku()).toEqual(sekali);
  });

  test(`Set ${no}: foto, naskah, dan grafik Listening di pembahasan`, async ({
    page,
  }) => {
    test.setTimeout(240_000);
    await rekamAudio(page);
    await bukaAsli(page, no, "Listening");
    await mulaiListening(page);
    const kunci = await page.evaluate(() =>
      Object.keys(localStorage).find((k) =>
        k.startsWith("ge-simulasi-ujian-v1:"),
      )!,
    );
    await audioBerjalan(page);
    await mundurkan(page, 48 * 60_000, kunci);
    await page.goto("/simulasi");
    await expect(judul(page, "5–60")).toBeVisible();
    await tombol(page, "Lihat pembahasan").click();
    await tombol(page, "Semua, 100").click();
    for (let n = 1; n <= 100; n++) {
      await expect(
        page.getByRole("status").filter({ hasText: `Soal ${n}` }),
      ).toBeVisible();
      await tanpaGeser(page, `pembahasan soal ${n}`);
      if (n <= 6)
        await expect
          .poll(() =>
            page
              .locator(`img[src*="foto-${n}"]`)
              .evaluate((i: HTMLImageElement) => i.naturalWidth),
          )
          .toBeGreaterThan(0);
      if (n < 100) await tombol(page, "Berikutnya").click();
    }
    await bisaDiputar(page);
  });
}
