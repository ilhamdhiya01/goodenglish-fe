import type { Page } from "@playwright/test";

import { openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import {
  audioBerjalan,
  banner,
  judul,
  keluarAplikasi,
  mundurkan,
  pilih,
  rekamAudio,
  simpanan,
  tanpaGeser,
  tanpaPelanggaran,
  tombol,
} from "./support/simulasi";

// Simulasi IELTS (docs/simulasi-tes/RENCANA.md, Tahap 3a dan 3b) lewat
// /dev/simulasi?tes=ielts dengan set contoh, penilai AI tiruan, dan mikrofon
// tiruan Chromium. Set 1 kecil: Reading dan Writing 180 detik, Listening 115
// detik berjalan sungguhan. HP diuji di lebar 360 px.
//
// Jadwal Listening set 1, dalam detik: Part 1 0–28 (soal 1–7), Part 2 28–55
// (8–13), Part 3 55–82 (14–16; rekaman 62–67), Part 4 82–95 (17–18), lalu 95–115
// memeriksa.

const HALAMAN = "/dev/simulasi?tes=ielts";
const HASIL = "ge-simulasi-v1:dev";
const UJIAN = "ge-simulasi-ujian-v1:dev-ielts";

test.use({
  permissions: ["microphone"],
  launchOptions: {
    args: [
      "--use-fake-ui-for-media-stream",
      "--use-fake-device-for-media-stream",
    ],
  },
});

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

const pilihTujuan = async (
  page: Page,
  tujuan = /^S2 dalam negeri/,
  alamat = HALAMAN,
) => {
  await page.goto(alamat);
  await tombol(page, /^IELTS/).click();
  await tombol(page, tujuan).click();
  await tombol(page, "Pakai tujuan ini").click();
  await expect(judul(page, "Pilih set")).toBeVisible();
};

type Bagian = "Listening" | "Reading" | "Writing" | "Speaking";

/** Dari halaman set, pilih satu bagian (tanpa menekan Mulai). */
const pilihBagian = async (page: Page, bagian: Bagian, set = 1) => {
  await tombol(page, new RegExp(`^Set ${set}`)).click();
  await tombol(page, /^Per bagian/).click();
  await page
    .getByRole("group", { name: "Bagian yang dikerjakan" })
    .getByRole("button", { name: new RegExp(bagian) })
    .click();
};

const mulaiBagian = async (page: Page, bagian: Bagian) => {
  await pilihBagian(page, bagian);
  await tombol(page, new RegExp(`^(Mulai|Ulangi) ${bagian}$`)).click();
};

const mulaiListening = async (page: Page) => {
  await expect(judul(page, "Cek suara dulu")).toBeVisible();
  await expect(page.getByText("Audio sudah tersimpan")).toBeVisible();
  await tombol(page, "Mulai Listening").click();
};

const kolom = (page: Page, no: number) =>
  page.getByRole("textbox", { name: `Answer ${no}`, exact: true });

const daftarPilih = (page: Page, no: number) =>
  page.getByRole("combobox", { name: `Answer ${no}`, exact: true });

/** Pilihan pertama di daftarnya kosong. */
const pilihDaftar = (page: Page, no: number, kunci: number) =>
  daftarPilih(page, no).selectOption({ index: kunci + 1 });

const nomorNav = (page: Page, no: number) =>
  page
    .getByRole("toolbar", { name: "Question list" })
    .getByRole("button", { name: new RegExp(`^Question ${no}(, answered)?$`) });

const partNav = (page: Page, part: number) =>
  page
    .getByRole("navigation", { name: "Parts" })
    .getByRole("button", { name: new RegExp(`^Part ${part}\\b`) });

const buka = async (page: Page, part: number, no: number) => {
  await partNav(page, part).click();
  await nomorNav(page, no).click();
};

const diSoal = (page: Page, no: number) =>
  expect(nomorNav(page, no)).toHaveAttribute("aria-current", "true");

const dialog = (page: Page) => page.getByRole("alertdialog");

const selesaikanDialog = (page: Page) =>
  dialog(page).getByRole("button", { name: "Selesaikan" }).click();

const jawabanUjian = async (page: Page, bagian: string) =>
  (await simpanan(page, UJIAN)).bagian[bagian].jawaban;

const lewatDetik = async (page: Page, bagian = "listening") =>
  (Date.now() - (await simpanan(page, UJIAN)).bagian[bagian].mulai) / 1000;

const baris = (page: Page, nama: string) =>
  page.getByRole("listitem").filter({ has: judul(page, nama) });

/** Tidak ada angka band di baris Writing dan Speaking (atau Part 1 dan 2). */
const tanpaBandBaris = async (page: Page, nama: string[]) => {
  for (const n of nama) {
    const teks = await baris(page, n).innerText();
    expect(
      teks.replace(/\d+ (tugas|bagian|kata)|Part \d/g, ""),
      `baris ${n}`,
    ).not.toMatch(/\d/);
  }
};

const kunciRekaman = (page: Page) =>
  page.evaluate(
    () =>
      new Promise<string[]>((ok, gagal) => {
        const r = indexedDB.open("simulasi-rekaman", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("rekaman");
        r.onerror = () => gagal(r.error);
        r.onsuccess = () => {
          const k = r.result
            .transaction("rekaman")
            .objectStore("rekaman")
            .getAllKeys();
          k.onerror = () => gagal(k.error);
          k.onsuccess = () => {
            r.result.close();
            ok(k.result.map(String));
          };
        };
      }),
  );

const cekMikrofon = async (page: Page, axe = false) => {
  await expect(judul(page, "Cek mikrofon dulu")).toBeVisible();
  await tombol(page, "Rekam").click();
  await page.waitForTimeout(1200);
  await tombol(page, "Berhenti").click();
  await tombol(page, "Putar").click();
  await expect(tombol(page, "Mulai Speaking")).toBeEnabled();
  if (axe) await periksa(page, "cek mikrofon");
  await tombol(page, "Mulai Speaking").click();
};

/** Pertanyaan `dari`–`sampai` (1–14): Part 1 = 1–9, Part 2 = 10, Part 3 = 11–14. */
const jawabSpeaking = async (
  page: Page,
  dari = 1,
  sampai = 14,
  axe = false,
) => {
  for (let no = dari; no <= sampai; no++) {
    if (no === 10) {
      await expect(
        page.getByRole("timer", { name: "Time to prepare" }),
      ).toBeVisible({ timeout: 20_000 });
      await page.getByRole("textbox", { name: "Your notes" }).fill("harbour");
      if (axe) await periksa(page, "Speaking Part 2, persiapan");
      await tombol(page, "Start speaking").click();
      await expect(tombol(page, "Finish speaking")).toBeEnabled();
      await expect(page.getByText("harbour")).toBeVisible();
      if (axe) await periksa(page, "Speaking Part 2, bicara");
      await page.waitForTimeout(1100);
      await tombol(page, "Finish speaking").click();
      continue;
    }
    const [ke, dariN] = no < 10 ? [no, 9] : [no - 10, 4];
    if (axe && no === 1) {
      await expect(judul(page, "The examiner is speaking")).toBeVisible();
      await periksa(page, "Speaking, penguji bicara");
    }
    await expect(page.getByText(`Question ${ke} of ${dariN}`)).toBeVisible({
      timeout: 20_000,
    });
    await expect(judul(page, "Answer now")).toBeVisible({ timeout: 20_000 });
    const lanjut = tombol(
      page,
      no === 14 ? "Finish Speaking" : "Next question",
    );
    await expect(lanjut).toBeEnabled();
    if (axe && (no === 1 || no === 11))
      await periksa(page, `Speaking, pertanyaan ${no}`);
    await page.waitForTimeout(1100);
    await lanjut.click();
  }
};

const TUGAS_1 = "Train use rose while bus use fell between 1995 and 2025.";
const TUGAS_2 = "I disagree because libraries still help many people.";

const jawabanTulis = (page: Page, part: 1 | 2) =>
  page.getByRole("textbox", { name: `Your answer, Part ${part}` });

const tulis = async (page: Page, part: 1 | 2, teks: string) => {
  await partNav(page, part).click();
  if (diHp(page)) await page.getByRole("tab", { name: "Your answer" }).click();
  await jawabanTulis(page, part).fill(teks);
};

const selesaikanWriting = async (page: Page) => {
  await tombol(page, /^Finish/).click();
  await selesaikanDialog(page);
};

const RENTANG = /^\d(,5)?–\d(,5)?$/;

// ── 1. Ujian penuh ───────────────────────────────────────────────────────────

test("ujian penuh: halaman depan sampai hasil dan catatan AI, lalu band", async ({
  page,
}) => {
  test.setTimeout(600_000);
  await rekamAudio(page);
  await page.goto(HALAMAN);

  await expect(judul(page, "Simulasi tes")).toBeVisible();
  await expect(page.getByRole("listitem")).toHaveCount(3);
  await periksa(page, "halaman depan");
  await tombol(page, /^IELTS/).click();

  await expect(judul(page, "IELTS untuk apa?")).toBeVisible();
  await tombol(page, /^Pindah ke Kanada/).click();
  await expect(tombol(page, "Academic")).toBeDisabled();
  await expect(tombol(page, "General Training")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await tombol(page, /^S2 dalam negeri/).click();
  await expect(tombol(page, "General Training")).toBeDisabled();
  await expect(tombol(page, "Academic")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await periksa(page, "tujuan");
  await tombol(page, "Pakai tujuan ini").click();

  await expect(judul(page, "Pilih set")).toBeVisible();
  await expect(page.getByText("Target 6,0 · S2 dalam negeri")).toBeVisible();
  await expect(tombol(page, /^Set 1/)).toHaveAttribute("aria-pressed", "true");
  await periksa(page, "pilih set");
  await tombol(page, "Mulai Set 1").click();

  await expect(judul(page, "Cek suara dulu")).toBeVisible();
  await expect(page.getByText("Audio sudah tersimpan")).toBeVisible();
  await periksa(page, "cek suara");
  await tombol(page, "Mulai Listening").click();

  // Berjalan sendiri menurut jadwal: tidak ada yang ditekan untuk pindah part.
  await expect(judul(page, "Listening, Part 1")).toBeAttached();
  await audioBerjalan(page);
  await expect(tombol(page, /putar|ulang|play|pause|replay/i)).toHaveCount(0);
  await kolom(page, 1).fill("Garden");
  await periksa(page, "Listening Part 1");
  await expect(judul(page, "Listening, Part 2")).toBeAttached({
    timeout: 40_000,
  });
  expect(await lewatDetik(page)).toBeGreaterThan(27.5);
  await expect(judul(page, "Listening, Part 3")).toBeAttached({
    timeout: 40_000,
  });
  expect(await lewatDetik(page)).toBeGreaterThan(54.5);
  await expect(judul(page, "Listening, Part 4")).toBeAttached({
    timeout: 40_000,
  });
  expect(await lewatDetik(page)).toBeGreaterThan(81.5);
  await expect(judul(page, "Check your answers")).toBeVisible({
    timeout: 30_000,
  });
  await periksa(page, "Listening, memeriksa");

  // Waktu periksa habis sendiri.
  await expect(judul(page, "Listening selesai")).toBeVisible({
    timeout: 40_000,
  });
  await periksa(page, "antar bagian setelah Listening");
  await tombol(page, "Mulai Reading").click();

  await expect(judul(page, "Academic Reading, Part 1")).toBeAttached();
  await pilihDaftar(page, 1, 0);
  await periksa(page, "Reading");
  await tombol(page, "Review").click();
  await periksa(page, "Review Reading");
  await tombol(page, /^Finish/).click();
  await expect(dialog(page)).toContainText("33 soal belum dijawab");
  await periksa(page, "dialog Finish Reading");
  await selesaikanDialog(page);

  await expect(judul(page, "Reading selesai")).toBeVisible();
  await periksa(page, "antar bagian setelah Reading");
  await tombol(page, "Mulai Writing").click();

  await expect(judul(page, "Academic Writing, Part 1")).toBeAttached();
  await periksa(page, "Writing, soal");
  await tulis(page, 1, TUGAS_1);
  await periksa(page, "Writing Part 1");
  await tulis(page, 2, TUGAS_2);
  await periksa(page, "Writing Part 2");
  await tombol(page, /^Finish/).click();
  await expect(dialog(page)).toContainText("Part 1: 11 dari minimal 150 kata");
  await expect(dialog(page)).toContainText("Part 2: 8 dari minimal 250 kata");
  await periksa(page, "dialog Finish Writing");
  await selesaikanDialog(page);

  await expect(judul(page, "Writing selesai")).toBeVisible();
  await periksa(page, "antar bagian setelah Writing");
  await tombol(page, "Mulai Speaking").click();
  await cekMikrofon(page, true);
  await jawabSpeaking(page, 1, 14, true);

  // ── Hasil, band belum teruji ──
  await expect(judul(page, "Skor total belum tersedia")).toBeVisible();
  await expect(tombol(page, "Lihat catatan AI Writing")).toBeVisible({
    timeout: 20_000,
  });
  await expect(tombol(page, "Lihat catatan AI Speaking")).toBeVisible({
    timeout: 20_000,
  });
  await expect(baris(page, "Listening")).toContainText("1 dari 18 benar");
  await expect(baris(page, "Reading")).toContainText("1 dari 34 benar");
  await tanpaBandBaris(page, ["Writing", "Speaking"]);
  await periksa(page, "hasil ujian penuh");
  await expect.poll(() => kunciRekaman(page)).toEqual([]);
  const data = await simpanan(page, HASIL);
  expect(data.hasil).toHaveLength(1);
  expect(data.hasil[0].versi).toBe("academic");
  expect(Object.keys(data.hasil[0].jawaban.speaking)).toHaveLength(14);
  expect(await simpanan(page, UJIAN)).toBeNull();

  const kriteria = page.getByRole("list", { name: "Kriteria" });
  await tombol(page, "Lihat catatan AI Writing").click();
  await expect(judul(page, "Writing Part 1")).toBeVisible();
  await expect(judul(page, "Task Achievement")).toBeVisible();
  await expect(judul(page, "Contoh perbaikan")).toBeVisible();
  await expect(page.getByText(TUGAS_1, { exact: true })).toBeVisible();
  await expect(kriteria.getByText(/Band\s*\d/)).toHaveCount(0);
  await expect(page.getByText(/Perkiraan band/)).toHaveCount(0);
  await periksa(page, "catatan AI Writing Part 1");
  await page.getByRole("tab", { name: "Part 2" }).click();
  await expect(judul(page, "Task Response")).toBeVisible();
  await expect(page.getByText(TUGAS_2, { exact: true })).toBeVisible();
  await expect(kriteria.getByText(/Band\s*\d/)).toHaveCount(0);
  await expect(page.getByText(/Perkiraan band/)).toHaveCount(0);
  await periksa(page, "catatan AI Writing Part 2");

  await page.goBack();
  await tombol(page, "Lihat catatan AI Speaking").click();
  await expect(judul(page, "Fluency and Coherence")).toBeVisible();
  await expect(judul(page, "Contoh perbaikan")).toBeVisible();
  await expect(kriteria.getByText(/Band\s*\d/)).toHaveCount(0);
  await expect(page.getByText(/Perkiraan band/)).toHaveCount(0);
  await periksa(page, "catatan AI Speaking");

  // Pembahasan dibuka dari hasil.
  await page.goBack();
  await tombol(page, "Lihat pembahasan").click();
  await expect(judul(page, "Pembahasan Set 1")).toBeVisible();
  await periksa(page, "pembahasan");

  // ── Halaman depan dan halaman set, tanpa band ──
  await page.goto(HALAMAN);
  await expect(tombol(page, /^IELTS/)).toContainText("1 dari 3 set selesai");
  await expect(tombol(page, /^IELTS/)).not.toContainText("Skor");
  await periksa(page, "halaman depan setelah selesai");
  await tombol(page, /^IELTS/).click();
  await expect(tombol(page, /^Set 1/)).not.toContainText("Skor");
  await expect(tombol(page, /^Set 1/)).not.toContainText("–");
  await periksa(page, "pilih set setelah selesai");

  // ── Dengan &band=1 angkanya ada ──
  await page.goto(`${HALAMAN}&band=1`);
  await expect(tombol(page, /^IELTS/)).toContainText(/Skor \d/);
  await tombol(page, /^IELTS/).click();
  await tombol(page, /^Set 1/).click();
  await tombol(page, /^Lihat hasil/).click();
  await expect(judul(page, RENTANG)).toBeVisible();
  await expect(baris(page, "Writing")).toContainText(/\d(,5)?–\d/);
  await expect(baris(page, "Speaking")).toContainText(/\d(,5)?–\d/);
  await periksa(page, "hasil dengan band");
  await tombol(page, "Lihat catatan AI Writing").click();
  await expect(page.getByText(/Perkiraan band \d/)).toBeVisible();
  await expect(kriteria.getByText(/Band\s*\d/)).toHaveCount(4);
  await periksa(page, "catatan AI dengan band");
});

// ── 2. Listening ─────────────────────────────────────────────────────────────

test("Listening: semua bentuk soal, reload satu ketukan, waktu periksa", async ({
  page,
}) => {
  test.setTimeout(300_000);
  await rekamAudio(page);
  await pilihTujuan(page);
  await mulaiBagian(page, "Listening");
  await mulaiListening(page);

  // Isian ketik dan pilihan ganda.
  await kolom(page, 1).fill("Garden");
  await kolom(page, 2).fill("14 June");
  await kolom(page, 3).fill("45");
  await kolom(page, 4).fill("microphone");
  await kolom(page, 5).fill("1,200");
  await pilih(page, 6, "by card").click();
  await pilih(page, 7, "behind the centre").click();
  await expect(pilih(page, 7, "behind the centre")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await periksa(page, "isian dan pilihan ganda");

  // Part 2 terbuka sendiri: denah dan pilih dua.
  await expect(judul(page, "Listening, Part 2")).toBeAttached({
    timeout: 40_000,
  });
  await expect(page.getByRole("img", { name: /^Map of a park/ })).toBeVisible();
  for (const [no, kunci] of [
    [8, 2],
    [9, 5],
    [10, 1],
    [11, 4],
  ])
    await pilihDaftar(page, no, kunci);
  const dua = page.getByRole("group", { name: "Questions 12–13", exact: true });
  const opsi = (teks: string) =>
    dua.getByRole("button", { name: teks, exact: true });
  await opsi("guided walks").click();
  await opsi("drawing").click();
  await expect(opsi("fishing")).toBeDisabled();
  await opsi("drawing").click();
  await expect(opsi("fishing")).toBeEnabled();
  await opsi("drawing").click();
  await periksa(page, "denah dan pilih dua");

  const sebelum = {
    1: "Garden",
    2: "14 June",
    3: "45",
    4: "microphone",
    5: "1,200",
    6: 0,
    7: 1,
    8: 2,
    9: 5,
    10: 1,
    11: 4,
    12: 0,
    13: 3,
  };
  expect(await jawabanUjian(page, "listening")).toEqual(sebelum);

  // Reload, lalu dimajukan ke detik 57 (waktu membaca soal 14–15).
  await page.reload();
  await expect(judul(page, "Listening masih berjalan")).toBeVisible();
  await periksa(page, "halaman depan dengan banner");
  await mundurkan(page, 57_000 - (await lewatDetik(page)) * 1000, UJIAN);
  await page.goto(HALAMAN);
  await tombol(page, "Lanjutkan").click();
  await expect(judul(page, "Audio terus berjalan")).toBeVisible();
  await periksa(page, "Audio terus berjalan");
  await tombol(page, "Lanjut ke soal 14").click();
  await expect(judul(page, "Listening, Part 3")).toBeAttached();

  // Rekaman soal 14–15 mulai di detik 62: posisinya mengikuti jadwal.
  await expect
    .poll(() => lewatDetik(page), { timeout: 20_000, intervals: [200] })
    .toBeGreaterThan(63.5);
  await audioBerjalan(page);
  const mulai = (await simpanan(page, UJIAN)).bagian.listening.mulai;
  const beda = await page.evaluate((m) => {
    const a = (
      window as unknown as { __audio: HTMLMediaElement[] }
    ).__audio.find((x) => !x.paused)!;
    return (Date.now() - m - 62_000) / 1000 - a.currentTime;
  }, mulai);
  expect(Math.abs(beda), "selisih audio dan jadwal, detik").toBeLessThan(1.5);
  expect(await jawabanUjian(page, "listening")).toEqual(sebelum);

  // Mencocokkan dan pilihan ganda Part 3.
  await pilihDaftar(page, 14, 1);
  await pilihDaftar(page, 15, 2);
  await pilih(page, 16, "write the plan").click();
  await periksa(page, "mencocokkan");

  // Selama audio belum habis, Review tidak punya Finish.
  await tombol(page, "Review").click();
  await expect(judul(page, "Review your answers")).toBeVisible();
  await expect(tombol(page, /^Finish/)).toHaveCount(0);
  await periksa(page, "Review Listening");
  await tombol(page, /^Question 1, answered$/).click();
  await expect(kolom(page, 1)).toHaveValue("Garden");

  await expect(judul(page, "Listening, Part 4")).toBeAttached({
    timeout: 40_000,
  });
  await kolom(page, 17).fill("clocks");
  await periksa(page, "Part 4");

  // Setelah audio terakhir: Check your answers.
  await expect(judul(page, "Check your answers")).toBeVisible({
    timeout: 30_000,
  });
  await expect(tombol(page, /^Finish/)).toBeVisible();
  await tombol(page, "Question 18").click();
  await kolom(page, 18).fill("fog");
  await tombol(page, "Review").click();
  await tombol(page, /^Finish/).click();
  await expect(dialog(page)).toContainText("Semua soal sudah dijawab");
  await selesaikanDialog(page);

  await expect(judul(page, /^Hasil Listening, Set 1$|^\d/)).toBeVisible();
  const data = await simpanan(page, HASIL);
  expect(data.hasil).toHaveLength(1);
  expect(data.hasil[0].benar).toEqual({ listening: 18 });
  await periksa(page, "hasil Listening");
});

// ── 4. Isian ─────────────────────────────────────────────────────────────────

test("isian: huruf besar kecil, salah eja, kelebihan kata, dan pembahasannya", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await rekamAudio(page);
  await pilihTujuan(page);
  await mulaiBagian(page, "Listening");
  await mulaiListening(page);
  await kolom(page, 1).fill("gARDEN");
  await kolom(page, 2).fill("14th june");
  await kolom(page, 3).fill("fourty-five");
  await kolom(page, 4).fill("a microphone");
  await kolom(page, 5).fill("1200");
  await mundurkan(page, 200_000, UJIAN);
  await page.goto(HALAMAN);

  await expect(tombol(page, "Lihat pembahasan")).toBeVisible();
  const data = await simpanan(page, HASIL);
  expect(data.hasil).toHaveLength(1);
  expect(data.hasil[0].benar).toEqual({ listening: 3 });
  await periksa(page, "hasil isian");

  await tombol(page, "Lihat pembahasan").click();
  await expect(tombol(page, "Yang salah, 15")).toBeVisible();
  await tombol(page, "Semua, 18").click();
  // Soal yang sedang dibaca tetap terbuka, jadi mundur dulu ke soal pertama.
  while (await tombol(page, "Sebelumnya").isEnabled())
    await tombol(page, "Sebelumnya").click();
  const letak = (no: number) =>
    page.getByRole("status").filter({ hasText: `Soal ${no}` });
  const soal = async (no: number, ada: (string | RegExp)[], salah: boolean) => {
    await expect(letak(no)).toBeVisible();
    for (const t of ada)
      await expect(page.getByRole("main").getByText(t).first()).toBeVisible();
    await expect(page.getByText("Jawabanmu", { exact: true })).toHaveCount(
      salah ? 1 : 0,
    );
    await periksa(page, `pembahasan isian soal ${no}`);
    await tombol(page, "Berikutnya").click();
  };
  await soal(1, ["Kamu menulis:", "gARDEN", "Garden"], false);
  await soal(2, ["14th june", "14 June"], false);
  await soal(3, ["fourty-five", "Juga diterima:"], true);
  await soal(4, ["a microphone", "microphone"], true);
  await soal(5, ["£ 1,200"], false);
});

// ── 3. Reading ───────────────────────────────────────────────────────────────

/** Klik dua kali di satu kata teks bacaan. */
const pilihKata = async (page: Page, kata: string) => {
  const titik = await page
    .getByRole("article", { name: "Passage" })
    .evaluate((el, k) => {
      const jalan = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = jalan.nextNode(); n; n = jalan.nextNode()) {
        const i = n.textContent!.indexOf(k);
        if (i < 0) continue;
        const r = document.createRange();
        r.setStart(n, i);
        r.setEnd(n, i + k.length);
        const b = r.getBoundingClientRect();
        return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
      }
      return null;
    }, kata);
  await page.mouse.dblclick(titik!.x, titik!.y);
};

const sorotan = (page: Page, kata: string) =>
  page
    .getByRole("article", { name: "Passage" })
    .getByRole("button", { name: new RegExp(`^${kata}\\s*$`) });

test("Reading Academic: maju mundur, sorotan, catatan, Review, reload, Finish", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await pilihTujuan(page);
  await mulaiBagian(page, "Reading");
  await expect(judul(page, "Academic Reading, Part 1")).toBeAttached();
  await periksa(page, "Reading Academic Part 1");

  // Teks disorot dan diberi catatan.
  await tombol(page, "Keluar dari simulasi").click();
  await expect(dialog(page)).toContainText("Waktu tetap berjalan");
  await periksa(page, "dialog keluar");
  await dialog(page)
    .getByRole("button", { name: "Lanjut mengerjakan" })
    .click();
  await pilihKata(page, "sailor");
  await expect(tombol(page, "Highlight")).toBeVisible();
  await periksa(page, "menu sorotan");
  await tombol(page, "Highlight").click();
  await expect(sorotan(page, "sailor")).toBeVisible();
  await pilihKata(page, "century");
  await tombol(page, "Add note").click();
  await page.getByRole("textbox", { name: "Your note" }).fill("abad ke-19");
  await periksa(page, "lembar catatan");
  await tombol(page, "Save note").click();
  await expect(sorotan(page, "century")).toBeVisible();
  await periksa(page, "Reading dengan sorotan");

  await pilihDaftar(page, 1, 0);
  await buka(page, 1, 4);
  await pilih(page, 4, "Not given").click();
  await buka(page, 1, 8);
  await pilih(page, 8, "B").click();
  await buka(page, 1, 11);
  await kolom(page, 11).fill("BLACK");
  await kolom(page, 12).fill("sond");
  await buka(page, 1, 13);
  await kolom(page, 13).fill("a mast");
  await periksa(page, "isian Reading");

  // Maju mundur bebas.
  await buka(page, 2, 34);
  await expect(judul(page, "Academic Reading, Part 2")).toBeAttached();
  await kolom(page, 34).fill("Radio Signals");
  await buka(page, 2, 17);
  const dua = page.getByRole("group", { name: "Questions 17–18", exact: true });
  await dua.getByRole("button", { name: "fog", exact: true }).click();
  await dua.getByRole("button", { name: "strong wind", exact: true }).click();
  await periksa(page, "pilih dua Reading");
  await buka(page, 2, 19);
  await pilihDaftar(page, 19, 0);
  if (!diHp(page)) {
    await nomorNav(page, 19).click();
    await tombol(page, "Previous question").click();
    await diSoal(page, 18);
    await tombol(page, "Next question").click();
    await diSoal(page, 19);
  }
  await buka(page, 1, 4);
  await expect(pilih(page, 4, "Not given")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  // Sorotan tetap ada setelah pindah part.
  await expect(sorotan(page, "sailor")).toBeVisible();
  await expect(sorotan(page, "century")).toBeVisible();

  // Review, lalu buka soal dari sana.
  await tombol(page, "Review").click();
  await expect(judul(page, "Review your answers")).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Part 1", exact: true }),
  ).toContainText("6 of 15 answered");
  await expect(
    page.getByRole("region", { name: "Part 2", exact: true }),
  ).toContainText("4 of 19 answered");
  await periksa(page, "Review Reading");
  await tombol(page, "Question 12, answered").click();
  await diSoal(page, 12);
  await expect(kolom(page, 12)).toHaveValue("sond");
  await expect(kolom(page, 12)).toBeInViewport();

  const isi = {
    1: 0,
    4: 2,
    8: 1,
    11: "BLACK",
    12: "sond",
    13: "a mast",
    17: 0,
    18: 2,
    19: 0,
    34: "Radio Signals",
  };
  expect(await jawabanUjian(page, "reading")).toEqual(isi);

  await page.reload();
  await expect(judul(page, "Reading masih berjalan")).toBeVisible();
  await tombol(page, "Lanjutkan").click();
  await expect(judul(page, "Academic Reading, Part 1")).toBeAttached();
  expect(await jawabanUjian(page, "reading")).toEqual(isi);
  await expect(sorotan(page, "sailor")).toBeVisible();
  await expect(sorotan(page, "century")).toBeVisible();
  await buka(page, 1, 11);
  await expect(kolom(page, 11)).toHaveValue("BLACK");

  // Sorotan bisa dihapus.
  await sorotan(page, "sailor").click();
  await tombol(page, "Remove highlight").click();
  await expect(sorotan(page, "sailor")).toHaveCount(0);

  await tombol(page, "Review").click();
  await tombol(page, /^Finish/).click();
  await expect(dialog(page)).toContainText("24 soal belum dijawab");
  await periksa(page, "dialog Finish");
  await dialog(page).getByRole("button", { name: "Periksa lagi" }).click();
  await expect(judul(page, "Review your answers")).toBeVisible();
  await tombol(page, /^Finish/).click();
  await selesaikanDialog(page);

  await expect(tombol(page, "Lihat pembahasan")).toBeVisible();
  const data = await simpanan(page, HASIL);
  expect(data.hasil).toHaveLength(1);
  expect(data.hasil[0].versi).toBe("academic");
  expect(data.hasil[0].benar).toEqual({ reading: 8 });
  await periksa(page, "hasil Reading");
  await tombol(page, "Lihat pembahasan").click();
  await expect(tombol(page, "Yang salah, 26")).toBeVisible();
  await tombol(page, "Semua, 34").click();
  await periksa(page, "pembahasan Reading");
});

test("Reading General Training: teks pendek, maju mundur, Review, reload, Finish", async ({
  page,
}) => {
  test.setTimeout(150_000);
  await pilihTujuan(page, /^Pindah ke Kanada/);
  await pilihBagian(page, "Reading");
  await periksa(page, "pilih set, per bagian");
  await tombol(page, "Mulai Reading").click();
  await expect(judul(page, "General Training Reading, Part 1")).toBeAttached();
  await expect(
    page.getByRole("heading", { name: "Hartley House: notices for residents" }),
  ).toBeVisible();
  await periksa(page, "Reading GT Part 1");

  await pilih(page, 1, "B").click();
  await buka(page, 1, 2);
  await pilih(page, 2, "C").click();
  await buka(page, 1, 3);
  await pilih(page, 3, "A").click();
  await buka(page, 1, 4);
  await kolom(page, 4).fill("7.00");
  await kolom(page, 5).fill("Ticket");
  await expect(
    page.getByRole("heading", { name: "Hartley Lane bus times" }),
  ).toBeInViewport();
  await periksa(page, "Reading GT jadwal bus");

  await buka(page, 2, 6);
  await expect(judul(page, "General Training Reading, Part 2")).toBeAttached();
  await pilihDaftar(page, 6, 0);
  await buka(page, 3, 39);
  await expect(judul(page, "General Training Reading, Part 3")).toBeAttached();
  await periksa(page, "Reading GT Part 3");
  await buka(page, 1, 1);
  await expect(pilih(page, 1, "B")).toHaveAttribute("aria-pressed", "true");

  await tombol(page, "Review").click();
  await periksa(page, "Review GT");
  await tombol(page, "Question 5, answered").click();
  await diSoal(page, 5);
  await expect(kolom(page, 5)).toHaveValue("Ticket");

  const isi = { 1: 1, 2: 2, 3: 0, 4: "7.00", 5: "Ticket", 6: 0 };
  expect(await jawabanUjian(page, "reading")).toEqual(isi);
  await page.reload();
  await tombol(page, "Lanjutkan").click();
  // Kembali ke soal kosong pertama: soal 7, di Part 2.
  await expect(judul(page, "General Training Reading, Part 2")).toBeAttached();
  await diSoal(page, 7);
  expect(await jawabanUjian(page, "reading")).toEqual(isi);

  await tombol(page, "Review").click();
  await tombol(page, /^Finish/).click();
  await expect(dialog(page)).toContainText("33 soal belum dijawab");
  await selesaikanDialog(page);
  await expect(tombol(page, "Lihat pembahasan")).toBeVisible();
  const data = await simpanan(page, HASIL);
  expect(data.hasil).toHaveLength(1);
  expect(data.hasil[0].versi).toBe("umum");
  expect(data.hasil[0].benar).toEqual({ reading: 6 });
  await periksa(page, "hasil Reading GT");
});

// ── 5. Writing ───────────────────────────────────────────────────────────────

test("Writing: hitungan kata, pindah tugas, reload, tab di HP", async ({
  page,
}) => {
  test.setTimeout(150_000);
  await pilihTujuan(page);
  await mulaiBagian(page, "Writing");
  await expect(judul(page, "Academic Writing, Part 1")).toBeAttached();

  const tab = (nama: string) => page.getByRole("tab", { name: nama });
  const hitung = async (n: number, min: number) => {
    await expect(
      page.locator("p").filter({ hasText: /words · minimum/ }),
    ).toHaveText(`${n} words · minimum ${min}`);
    if (diHp(page))
      await expect(page.getByText(`${n} words`, { exact: true })).toBeVisible();
  };

  if (diHp(page)) {
    await expect(tab("Task")).toHaveAttribute("aria-selected", "true");
    await expect(jawabanTulis(page, 1)).toBeHidden();
    await tab("Your answer").click();
  }
  await hitung(0, 150);
  // Tanda baca yang berdiri sendiri bukan kata.
  await jawabanTulis(page, 1).fill("One two - three\n\n4 five-six . !");
  await hitung(5, 150);
  await periksa(page, "Writing terisi");

  // Part 2 masih kosong: di HP soalnya dibuka dulu.
  await partNav(page, 2).click();
  if (diHp(page)) {
    await expect(tab("Task")).toHaveAttribute("aria-selected", "true");
    await expect(jawabanTulis(page, 2)).toBeHidden();
    await periksa(page, "Writing Part 2 kosong");
    await tab("Your answer").click();
  }
  await hitung(0, 250);
  await jawabanTulis(page, 2).fill(TUGAS_2);
  await hitung(8, 250);

  // Part 1 sudah ditulis: tetap di jawaban.
  await partNav(page, 1).click();
  if (diHp(page))
    await expect(tab("Your answer")).toHaveAttribute("aria-selected", "true");
  await expect(jawabanTulis(page, 1)).toHaveValue(
    "One two - three\n\n4 five-six . !",
  );
  await hitung(5, 150);

  await page.reload();
  await expect(judul(page, "Writing masih berjalan")).toBeVisible();
  await tombol(page, "Lanjutkan").click();
  await expect(partNav(page, 1)).toBeVisible();
  for (const [part, teks] of [
    [1, "One two - three\n\n4 five-six . !"],
    [2, TUGAS_2],
  ] as const) {
    await partNav(page, part).click();
    if (diHp(page)) await tab("Your answer").click();
    await expect(jawabanTulis(page, part)).toHaveValue(teks);
  }
});

// ── 6. Waktu habis ───────────────────────────────────────────────────────────

/** Sisakan sekitar 8 detik, lalu buka lagi bagiannya. */
const hampirHabis = async (page: Page, bagian: string) => {
  const u = await simpanan(page, UJIAN);
  await mundurkan(page, u.bagian[bagian].selesai - Date.now() - 8_000, UJIAN);
  await page.goto(HALAMAN);
  await tombol(page, "Lanjutkan").click();
};

const tercatatSekali = async (page: Page, jawaban: object) => {
  const cek = async () => {
    const data = await simpanan(page, HASIL);
    expect(data.hasil).toHaveLength(1);
    expect(data.hasil[0].jawaban).toEqual(jawaban);
    expect(data.hasil[0].selesai - data.hasil[0].mulai).toBe(180_000);
    expect(await simpanan(page, UJIAN)).toBeNull();
  };
  await cek();
  for (let i = 0; i < 2; i++) {
    await page.reload();
    await expect(judul(page, "Simulasi tes")).toBeVisible();
    await expect(banner(page)).toHaveCount(0);
    await cek();
  }
};

test("waktu Reading habis: terkunci, hasil tercatat sekali", async ({
  page,
}) => {
  test.setTimeout(120_000);
  await pilihTujuan(page);
  await mulaiBagian(page, "Reading");
  await pilihDaftar(page, 1, 0);
  await hampirHabis(page, "reading");
  await expect(daftarPilih(page, 1)).toBeVisible();
  await tombol(page, "Review").click();
  await tombol(page, /^Finish/).click();
  await expect(dialog(page)).toBeVisible();

  await expect(tombol(page, "Lihat pembahasan")).toBeVisible({
    timeout: 30_000,
  });
  await expect(dialog(page)).toHaveCount(0);
  await expect(daftarPilih(page, 1)).toHaveCount(0);
  await tercatatSekali(page, { reading: { 1: 0 } });
});

test("waktu Writing habis: terkunci, hasil tercatat sekali", async ({
  page,
}) => {
  test.setTimeout(120_000);
  await pilihTujuan(page);
  await mulaiBagian(page, "Writing");
  await tulis(page, 1, TUGAS_1);
  await hampirHabis(page, "writing");
  await expect(partNav(page, 1)).toBeVisible();

  await expect(judul(page, "Band Writing belum tersedia")).toBeVisible({
    timeout: 30_000,
  });
  await expect(page.getByRole("textbox")).toHaveCount(0);
  await tercatatSekali(page, { writing: { 1: TUGAS_1 } });
});

// ── 8 dan 9. Penilaian gagal, habis, lama; rekaman ───────────────────────────

/** Membuka lagi hasil per bagian Set 1. */
const bukaHasil = async (page: Page, bagian: Bagian, tambahan = "") => {
  await page.goto(`${HALAMAN}${tambahan}`);
  await tombol(page, /^IELTS/).click();
  await pilihBagian(page, bagian);
  await tombol(page, /^Lihat hasil/).click();
};

const GAGAL = /Belum berhasil dinilai\. AI sedang tidak bisa menjawab/;
const HABIS = /Jatah AI hari ini sudah habis, jadi belum dinilai/;
const JALAN = /Sedang dinilai AI/;

test("penilaian Writing gagal, jatah habis, dan masih berjalan", async ({
  page,
}) => {
  test.setTimeout(120_000);
  await pilihTujuan(page, /^S2 dalam negeri/, `${HALAMAN}&ai=gagal`);
  await mulaiBagian(page, "Writing");
  await tulis(page, 1, TUGAS_1);
  await tulis(page, 2, TUGAS_2);
  await selesaikanWriting(page);

  const bukaTulisan = async (pesan: RegExp, layar: string) => {
    await expect(page.getByText(pesan).first()).toBeVisible({
      timeout: 15_000,
    });
    await tanpaBandBaris(page, ["Part 1", "Part 2"]);
    await periksa(page, `hasil Writing, ${layar}`);
    await tombol(page, "Lihat jawabanmu Part 1").click();
    await expect(page.getByText(pesan)).toBeVisible();
    await expect(page.getByText(TUGAS_1, { exact: true })).toBeVisible();
    await page.getByRole("tab", { name: "Part 2" }).click();
    await expect(page.getByText(TUGAS_2, { exact: true })).toBeVisible();
    await periksa(page, `tulisan, ${layar}`);
  };

  await bukaTulisan(GAGAL, "gagal");
  await expect(tombol(page, /^Coba lagi/).first()).toBeVisible();

  await bukaHasil(page, "Writing", "&ai=habis");
  await bukaTulisan(HABIS, "jatah habis");

  await bukaHasil(page, "Writing", "&ai=lama");
  await bukaTulisan(JALAN, "masih dinilai");

  // Setelah penilainya bisa lagi, catatannya muncul.
  await bukaHasil(page, "Writing");
  await expect(tombol(page, "Lihat catatan AI Part 1")).toBeVisible({
    timeout: 15_000,
  });
  await expect(tombol(page, "Lihat catatan AI Part 2")).toBeVisible();
  await tanpaBandBaris(page, ["Part 1", "Part 2"]);
  expect((await simpanan(page, HASIL)).hasil).toHaveLength(1);
});

test("Speaking: reload di tengah, gagal dan habis, rekaman dihapus setelah dinilai", async ({
  page,
}) => {
  test.setTimeout(400_000);
  await pilihTujuan(page, /^S2 dalam negeri/, `${HALAMAN}&ai=gagal`);
  await mulaiBagian(page, "Speaking");
  await cekMikrofon(page);
  await jawabSpeaking(page, 1, 3);
  await expect(page.getByText("Question 4 of 9")).toBeVisible();

  await page.reload();
  await tombol(page, "Lanjutkan").click();
  await expect(judul(page, "Lanjutkan Speaking")).toBeVisible();
  await expect(
    page.getByText("Lanjut dari Part 1, pertanyaan 4."),
  ).toBeVisible();
  await periksa(page, "Lanjutkan Speaking");
  await tombol(page, "Rekam").click();
  await page.waitForTimeout(1000);
  await tombol(page, "Berhenti").click();
  await tombol(page, "Lanjutkan Speaking").click();
  await jawabSpeaking(page, 4, 14);

  await expect(page.getByText(GAGAL)).toBeVisible({ timeout: 15_000 });
  await expect(tombol(page, /^Coba lagi/)).toBeVisible();
  await periksa(page, "hasil Speaking, gagal");
  // Belum dinilai: rekamannya disimpan.
  expect(await kunciRekaman(page)).toHaveLength(14);

  await bukaHasil(page, "Speaking", "&ai=habis");
  await expect(page.getByText(HABIS)).toBeVisible({ timeout: 15_000 });
  await periksa(page, "hasil Speaking, jatah habis");
  expect(await kunciRekaman(page)).toHaveLength(14);

  await bukaHasil(page, "Speaking", "&ai=lama");
  await expect(page.getByText(JALAN)).toBeVisible();
  await periksa(page, "hasil Speaking, masih dinilai");
  expect(await kunciRekaman(page)).toHaveLength(14);

  await bukaHasil(page, "Speaking");
  await expect(tombol(page, "Lihat catatan AI Speaking")).toBeVisible({
    timeout: 15_000,
  });
  await expect.poll(() => kunciRekaman(page)).toEqual([]);
  await expect(page.getByText(/Perkiraan band/)).toHaveCount(0);
  await periksa(page, "hasil Speaking, dinilai");
});

test("ujian penuh dengan waktu habis, Speaking dilewati karena mikrofon ditolak", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = () =>
      Promise.reject(new DOMException("", "NotAllowedError"));
  });
  await pilihTujuan(page);
  await tombol(page, "Mulai Set 1").click();
  await mulaiListening(page);
  await mundurkan(page, 200_000, UJIAN);
  await page.goto(HALAMAN);
  await tombol(page, "Lanjutkan").click();

  await tombol(page, "Mulai Reading").click();
  await pilihDaftar(page, 1, 0);
  await hampirHabis(page, "reading");
  await expect(judul(page, "Waktu Reading habis")).toBeVisible({
    timeout: 30_000,
  });
  await expect(daftarPilih(page, 1)).toHaveCount(0);
  await periksa(page, "waktu Reading habis");
  // Tidak bisa dibuka lagi, juga setelah reload.
  await page.reload();
  await tombol(page, "Lanjutkan").click();
  await expect(tombol(page, "Mulai Writing")).toBeVisible();
  await expect(daftarPilih(page, 1)).toHaveCount(0);

  await tombol(page, "Mulai Writing").click();
  await tulis(page, 1, TUGAS_1);
  await hampirHabis(page, "writing");
  await expect(judul(page, "Waktu Writing habis")).toBeVisible({
    timeout: 30_000,
  });
  await expect(page.getByRole("textbox")).toHaveCount(0);
  await periksa(page, "waktu Writing habis");

  await tombol(page, "Mulai Speaking").click();
  await expect(judul(page, "Cek mikrofon dulu")).toBeVisible();
  await tombol(page, "Rekam").click();
  await expect(page.getByText("Mikrofon ditolak")).toBeVisible();
  await periksa(page, "mikrofon ditolak");
  await tombol(page, "Lewati Speaking").click();
  await dialog(page).getByRole("button", { name: "Lewati Speaking" }).click();

  await expect(judul(page, "Skor total belum tersedia")).toBeVisible();
  await expect(baris(page, "Speaking")).toContainText(
    "Tidak dijawab, jadi tidak ada catatan AI.",
  );
  await expect(tombol(page, "Lihat catatan AI Speaking")).toHaveCount(0);
  await expect(tombol(page, "Lihat catatan AI Writing")).toBeVisible({
    timeout: 15_000,
  });
  await tanpaBandBaris(page, ["Writing", "Speaking"]);
  await periksa(page, "hasil, Speaking tidak dijawab");
  const data = await simpanan(page, HASIL);
  expect(data.hasil).toHaveLength(1);
  expect(data.hasil[0].jawaban.writing).toEqual({ 1: TUGAS_1 });

  await page.goto(`${HALAMAN}&band=1`);
  await tombol(page, /^IELTS/).click();
  await tombol(page, /^Set 1/).click();
  await tombol(page, /^Lihat hasil/).click();
  await expect(judul(page, "Skor total belum tersedia")).toBeVisible();
  await expect(
    page.getByText(
      "Speaking tidak dijawab, jadi skor total tidak bisa dihitung.",
    ),
  ).toBeVisible();
  await periksa(page, "hasil dengan band, Speaking tidak dijawab");
});

// ── Set rilis, di menu Simulasi yang asli ────────────────────────────────────

/** API tiruan bisa mengembalikan data tanpa tujuan, jadi tujuannya dipilih lagi
 * tiap halaman dibuka, baik yang terbuka layar tujuan maupun layar set. */
const pilihAsli = async (page: Page, versi: string) => {
  await tombol(page, /^IELTS/).click();
  const ganti = tombol(page, /^Ganti/);
  await expect(judul(page, "IELTS untuk apa?").or(ganti)).toBeVisible();
  if (await ganti.isVisible()) await ganti.click();
  await tombol(page, /^Latihan saja/).click();
  await tombol(page, versi).click();
  await tombol(page, "Pakai tujuan ini").click();
};

const mulaiAsli = async (page: Page, no: number, bagian: Bagian) => {
  await pilihBagian(page, bagian, no);
  await tombol(page, new RegExp(`^(Mulai|Ulangi) ${bagian}$`)).click();
};

/** Semua 40 soal di pembahasan. */
const jelajahiPembahasan = async (page: Page) => {
  await tombol(page, "Lihat pembahasan").click();
  await tombol(page, "Semua, 40").click();
  // Soal "pilih dua" satu halaman dengan dua nomor.
  const letak = page.getByRole("status").filter({ hasText: /Soal \d+/ });
  const lanjut = tombol(page, "Berikutnya");
  let akhir = "";
  for (let i = 0; i < 40; i++) {
    await expect(letak).not.toHaveText(akhir);
    akhir = await letak.innerText();
    await expect(page.getByText("Contoh pembahasan.")).toHaveCount(0);
    await tanpaGeser(page, `pembahasan ${akhir}`);
    if (/\b40\b/.test(akhir)) return;
    await lanjut.click();
  }
  expect(akhir, "soal terakhir di pembahasan").toMatch(/\b40\b/);
};

for (const no of [1, 2, 3]) {
  test(`Set ${no}: semua soal Reading dan Writing, kedua versi`, async ({
    page,
  }) => {
    test.setTimeout(300_000);
    await openApp(page, "/simulasi");
    for (const versi of ["Academic", "General Training"]) {
      await page.goto("/simulasi");
      await pilihAsli(page, versi);
      await mulaiAsli(page, no, "Reading");
      for (const part of [1, 2, 3]) {
        await partNav(page, part).click();
        await periksa(page, `${versi} Reading Part ${part}`);
        const nomor = await page
          .getByRole("toolbar", { name: "Question list" })
          .getByRole("button")
          .evaluateAll((b) =>
            b
              .map((x) =>
                x.getAttribute("aria-label")?.match(/^Question (\d+)/),
              )
              .flatMap((m) => (m ? [Number(m[1])] : [])),
          );
        expect(nomor.length).toBeGreaterThan(11);
        for (const n of nomor) {
          await nomorNav(page, n).click();
          await diSoal(page, n);
          await tanpaGeser(page, `${versi} soal ${n}`);
        }
      }
      await tombol(page, "Review").click();
      await tombol(page, /^Finish/).click();
      await expect(dialog(page)).toContainText("40 soal belum dijawab");
      await selesaikanDialog(page);
      await jelajahiPembahasan(page);

      await page.goto("/simulasi");
      await pilihAsli(page, versi);
      await mulaiAsli(page, no, "Writing");
      for (const part of [1, 2] as const) {
        await partNav(page, part).click();
        await periksa(page, `${versi} Writing Part ${part}`);
      }
      await tombol(page, "Keluar dari simulasi").click();
      await dialog(page)
        .getByRole("button", { name: /^Keluar/ })
        .click();
      // Ujian Writing dibuang, supaya versi berikutnya bisa dimulai.
      await keluarAplikasi(page);
      await page.evaluate(() => {
        for (const k of Object.keys(localStorage))
          if (k.startsWith("ge-simulasi-ujian-v1:")) localStorage.removeItem(k);
      });
    }
  });

  test(`Set ${no}: audio Listening dan Speaking, dan pembahasan Listening`, async ({
    page,
  }) => {
    test.setTimeout(240_000);
    await rekamAudio(page);
    await openApp(page, "/simulasi");
    await pilihAsli(page, "Academic");
    await mulaiAsli(page, no, "Listening");
    await mulaiListening(page);
    await audioBerjalan(page);
    await periksa(page, "Listening Part 1");
    const kunci = await page.evaluate(() =>
      Object.keys(localStorage).find((k) =>
        k.startsWith("ge-simulasi-ujian-v1:"),
      )!,
    );
    await mundurkan(page, 40 * 60_000, kunci);
    await page.goto("/simulasi");
    await jelajahiPembahasan(page);
    await tombol(page, "Dengarkan lagi").click();
    await audioBerjalan(page);

    await page.goto("/simulasi");
    await pilihAsli(page, "Academic");
    await mulaiAsli(page, no, "Speaking");
    await cekMikrofon(page);
    await audioBerjalan(page);
    await expect(judul(page, "Answer now")).toBeVisible({ timeout: 30_000 });
    await expect(page.getByText("Question 1 of 9")).toBeVisible();
  });
}
