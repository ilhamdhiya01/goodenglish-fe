import type { Page } from "@playwright/test";

import type { KelompokBaca } from "@/lib/simulasi/ibt.types";
import { set as ibt1 } from "@/lib/simulasi/set/ibt-1";
import { set as ibt2 } from "@/lib/simulasi/set/ibt-2";
import { set as ibt3 } from "@/lib/simulasi/set/ibt-3";
import { kataBerlubang, pecahKata } from "@/lib/simulasi/soal-ibt";

import { openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import {
  audioBerjalan,
  banner,
  judul,
  keluarAplikasi,
  mulaiPerBagian,
  pilih,
  rekamAudio,
  simpanan,
  sisa,
  tanpaGeser,
  tanpaPelanggaran,
  tombol,
} from "./support/simulasi";

// Simulasi TOEFL iBT (docs/simulasi-tes/RENCANA.md bagian 2.4 dan 4, Tahap 4a
// dan 4b) lewat /dev/simulasi?tes=ibt dengan set contoh, penilai AI tiruan, dan
// mikrofon tiruan Chromium. HP diuji di lebar 360 px.
//
// Set 1: Reading modul 1 120 detik (soal 1–14; 13–14 tanpa skor), modul 2 60
// detik (15–26). Jalur sulit mulai 8 dari 12 benar di Reading dan 5 dari 7 di
// Listening (soal 2 tanpa skor). Writing 90, 60, dan 60 detik. Jawaban
// Listening 10 detik per soal. Jadwal Listening modul 1 tanpa Next, dalam
// detik: audio 0–2, soal 1 2–12, audio 12–14, soal 2 14–24, percakapan 24–27,
// soal 3–4 27–47, pengumuman 47–52, soal 5–6 52–72, kuliah 72–78, soal 7–8
// 78–98.

const HALAMAN = "/dev/simulasi?tes=ibt";
const HASIL = "ge-simulasi-v1:dev";
const UJIAN = "ge-simulasi-ujian-v1:dev-ibt";

/** Paruh akhir tiap kata berlubang; yang ganjil kehilangan bagian lebih besar. */
const KACA = "ve all at ine uries he ass ot nd dly".split(" ");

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

/** Layar ujiannya, bukan halaman di belakangnya. */
const layarUjian = (page: Page) => page.locator("body > [data-simulasi]");

const pilihTujuan = async (page: Page, alamat = HALAMAN) => {
  await page.goto(alamat);
  await tombol(page, /^TOEFL iBT/).click();
  await tombol(page, /^S2 luar negeri/).click();
  await tombol(page, "Pakai tujuan ini").click();
  await expect(judul(page, "Pilih set")).toBeVisible();
};

type Bagian = "Reading" | "Listening" | "Writing" | "Speaking";

const mulaiBagian = async (
  page: Page,
  bagian: Bagian,
  alamat: string = HALAMAN,
) => {
  await pilihTujuan(page, alamat);
  await mulaiPerBagian(page, 1, bagian);
};

const mulaiListening = async (page: Page) => {
  await expect(judul(page, "Cek suara dulu")).toBeVisible();
  await expect(page.getByText("Audio sudah tersimpan")).toBeVisible();
  await tombol(page, "Mulai Listening").click();
};

const lanjutkan = async (page: Page) => {
  await page.reload();
  await tombol(page, "Lanjutkan").click();
};

/** Ujian yang berjalan dimundurkan `ms`, seperti selama itu ditinggal. Beda
 * dengan `mundurkan` di support: jam modul dan jam tugas Writing ikut. */
const majukan = async (page: Page, ms: number) => {
  await keluarAplikasi(page);
  await page.evaluate(
    ([k, n]) => {
      const u = JSON.parse(localStorage.getItem(k as string)!);
      type O = Record<string, number | null>;
      const geser = (o: O | undefined, f: string[]) =>
        f.forEach((x) => {
          if (o && o[x] !== null && o[x] !== undefined)
            o[x] = o[x]! - (n as number);
        });
      for (const c of Object.values<Record<string, unknown>>(u.bagian)) {
        if (c.ditutup !== null) continue;
        geser(c as O, ["mulai", "selesai", "terlihat"]);
        const modul = c.modul as { dua?: O } | undefined;
        geser(modul as O | undefined, ["tutup1"]);
        geser(modul?.dua, ["mulai"]);
        geser(c.tulis as O | undefined, ["mulai"]);
      }
      localStorage.setItem(k as string, JSON.stringify(u));
    },
    [UJIAN, ms],
  );
  await page.goto(HALAMAN);
};

/** Waktu yang sedang berjalan (modul atau tugas) tinggal `detik`. */
const hampirHabis = async (page: Page, bagian: string, detik = 8) => {
  const u = await simpanan(page, UJIAN);
  await majukan(page, u.bagian[bagian].selesai - Date.now() - detik * 1000);
  await tombol(page, "Lanjutkan").click();
};

/** Listening: lompat ke detik ke-`detik` di jadwalnya. */
const keDetik = async (page: Page, detik: number) => {
  const u = await simpanan(page, UJIAN);
  await majukan(page, detik * 1000 - (Date.now() - u.bagian.listening.mulai));
};

const dialog = (page: Page) => page.getByRole("alertdialog");

const selesaikanDialog = (page: Page) =>
  dialog(page).getByRole("button", { name: "Selesaikan" }).click();

const catatanUjian = async (page: Page, bagian: string) =>
  (await simpanan(page, UJIAN)).bagian[bagian];

const baris = (page: Page, nama: string) =>
  page.getByRole("listitem").filter({ has: judul(page, nama) });

// ── Reading ──────────────────────────────────────────────────────────────────

const lubang = (page: Page, no: number) =>
  page.getByRole("textbox", { name: new RegExp(`^Question ${no}, `) });

const isiKata = async (page: Page, kata: string[], awal = 1) => {
  for (const [i, k] of kata.entries()) await lubang(page, awal + i).fill(k);
};

const pilihBaca = (page: Page, no: number, teks: string) =>
  page
    .getByRole("region", { name: `Question ${no}`, exact: true })
    .getByRole("button", { name: teks, exact: true });

const next = (page: Page) => tombol(page, "Next").click();

const diSoal = (page: Page, no: number | string, timeout?: number) =>
  expect(
    layarUjian(page)
      .getByRole("status")
      .filter({ hasText: new RegExp(`Questions? ${no} of`) }),
  ).toBeAttached({ timeout });

/** Jalur modul 2 tidak disebut selama ujian. */
const tanpaSebutJalur = async (page: Page, layar: string) => {
  expect(
    await layarUjian(page).innerText(),
    `jalur disebut di ${layar}`,
  ).not.toMatch(/\b(jalur|mudah|sulit|easier|harder)\b/i);
};

// ── Listening ────────────────────────────────────────────────────────────────

const grup = (page: Page, no: number) =>
  page.getByRole("group", { name: `Question ${no}`, exact: true });

/** Menunggu jam soal ini berjalan, menjawab (kalau ada), lalu Next. */
const dengar = async (page: Page, no: number, teks?: string) => {
  await expect(grup(page, no)).toBeVisible({ timeout: 20_000 });
  await expect(tombol(page, "Next")).toBeEnabled({ timeout: 20_000 });
  if (teks) await pilih(page, no, teks).click();
  await next(page);
};

const audioNyala = (page: Page) =>
  page.evaluate(() =>
    (window as unknown as { __audio: HTMLMediaElement[] }).__audio
      .filter((a) => !a.paused)
      .map((a) => a.currentTime),
  );

// ── Writing ──────────────────────────────────────────────────────────────────

const pilihanKata = (page: Page, teks: string) =>
  page
    .getByRole("group", { name: "Word choices" })
    .getByRole("button", { name: teks, exact: true });

const kalimatku = (page: Page) =>
  page.getByRole("group", { name: "Your sentence" }).getByRole("button");

/** Urutan benar tiap soal Build a Sentence. */
const SUSUN = [
  ["I", "bought", "it", "at the market", "near my office"],
  ["it", "depends on", "whether", "the weather", "gets better"],
  ["do you", "remember", "which row", "you", "were sitting in"],
  ["the teacher", "showed us", "how to", "make", "fresh pasta"],
  ["they are", "replacing", "the old", "carpet", "on every floor"],
  ["did they", "tell you", "how long", "you", "had to wait"],
  ["she", "asked me", "to check", "the last", "two slides"],
  ["the coffee", "was good", "but", "the music", "was too loud"],
  ["have you", "tried", "turning it off", "and", "on again"],
  ["my neighbor", "said that", "she would", "be happy", "to do it"],
];

const susun = async (page: Page, kata: string[]) => {
  for (const k of kata) await pilihanKata(page, k).click();
};

const tulisan = (page: Page, nama: "Your email" | "Your post") =>
  page.getByRole("textbox", { name: nama });

const tulis = async (
  page: Page,
  nama: "Your email" | "Your post",
  teks: string,
) => {
  if (diHp(page)) await page.getByRole("tab", { name: "Your answer" }).click();
  await tulisan(page, nama).fill(teks);
};

const EMAIL = "The battery cover is missing.";
const DISKUSI = "Buses would work much better.";

/** Dari soal 1 Build a Sentence ke Email tanpa menyusun apa pun. */
const keEmail = async (page: Page) => {
  for (let no = 1; no <= 10; no++) {
    await diSoal(page, no);
    await next(page);
  }
  await selesaikanDialog(page);
  await diSoal(page, 11);
};

// ── Speaking ─────────────────────────────────────────────────────────────────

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

const cobaMikrofon = async (page: Page) => {
  await tombol(page, "Rekam").click();
  await page.waitForTimeout(1200);
  await tombol(page, "Berhenti").click();
  await tombol(page, "Putar").click();
};

const cekMikrofon = async (page: Page, axe = false) => {
  await expect(judul(page, "Cek mikrofon dulu")).toBeVisible();
  await cobaMikrofon(page);
  await expect(tombol(page, "Mulai Speaking")).toBeEnabled();
  if (axe) await periksa(page, "cek mikrofon");
  await tombol(page, "Mulai Speaking").click();
};

/** Pertanyaan `dari`–`sampai` (1–7 kalimat, 8–11 wawancara). Tidak ada yang
 * ditekan: rekamannya mulai dan berhenti sendiri. */
const jawabSpeaking = async (
  page: Page,
  dari = 1,
  sampai = 11,
  axe = false,
) => {
  for (let no = dari; no <= sampai; no++) {
    const ulang = no <= 7;
    const posisi = ulang ? `Sentence ${no} of 7` : `Question ${no - 7} of 4`;
    await expect(page.getByText(posisi, { exact: true })).toBeVisible({
      timeout: 30_000,
    });
    if (axe && (no === 1 || no === 8)) {
      await expect(
        judul(
          page,
          ulang ? "Listen to the sentence" : "The interviewer is speaking",
        ),
      ).toBeVisible();
      await periksa(page, `Speaking ${no}, audio`);
    }
    await expect(
      judul(page, ulang ? "Repeat the sentence" : "Speak now"),
    ).toBeVisible({ timeout: 20_000 });
    // Hanya ✕: tidak ada tombol rekam, berhenti, atau putar ulang.
    await expect(layarUjian(page).getByRole("button")).toHaveCount(1);
    await expect(
      page.getByText(/Welcome to the museum|how do you usually get/),
    ).toHaveCount(0);
    if (axe && (no === 1 || no === 8))
      await periksa(page, `Speaking ${no}, merekam`);
    await expect(page.getByText(posisi, { exact: true })).toHaveCount(0, {
      timeout: 30_000,
    });
  }
};

// ── Pembahasan ───────────────────────────────────────────────────────────────

/** "Semua" tetap membuka soal yang sedang dibaca, jadi mundur dulu. */
const keSoalPertama = async (page: Page) => {
  const sebelumnya = tombol(page, "Sebelumnya");
  while (await sebelumnya.isEnabled()) await sebelumnya.click();
};

// ── Band ─────────────────────────────────────────────────────────────────────

/** Yang tidak boleh ada di layar mana pun selama penilainya belum teruji. */
const ANGKA_AI =
  /\/5\b|dari 5\b|skala lama|0–120|Perkiraan band (Writing|Speaking)|Perkiraan nilai/;

const tanpaAngkaAi = async (page: Page, layar: string) => {
  const main = page.locator("main").first();
  expect(await main.innerText(), `angka AI di ${layar}`).not.toMatch(ANGKA_AI);
};

const RENTANG_BAND = /\d(,5)?–\d/;

// ── 1. Ujian penuh, 8 dan 10 ─────────────────────────────────────────────────

test("ujian penuh: halaman depan sampai hasil, catatan AI, tanpa dan dengan band", async ({
  page,
}) => {
  test.setTimeout(900_000);
  await page.goto(HALAMAN);
  await expect(judul(page, "Simulasi tes")).toBeVisible();
  await expect(page.getByRole("listitem")).toHaveCount(4);
  await expect(tombol(page, /^TOEFL iBT/)).toBeVisible();
  await periksa(page, "halaman depan");

  await tombol(page, /^TOEFL iBT/).click();
  await expect(judul(page, "TOEFL iBT untuk apa?")).toBeVisible();
  await expect(page.getByText(/skala 1 sampai 6/)).toBeVisible();
  await expect(page.getByText(/TOEFL iBT Australia/)).toBeVisible();
  await tombol(page, /^S2 luar negeri/).click();
  await periksa(page, "tujuan");
  await tombol(page, "Pakai tujuan ini").click();

  await expect(judul(page, "Pilih set")).toBeVisible();
  await expect(page.getByText("Target 4,5 · S2 luar negeri")).toBeVisible();
  await expect(tombol(page, /^Set 1/)).toHaveAttribute("aria-pressed", "true");
  await periksa(page, "pilih set");
  await tombol(page, "Mulai Set 1").click();

  // Reading modul 1: semua benar.
  await diSoal(page, "1–10");
  await isiKata(page, KACA);
  await periksa(page, "Complete the Words");
  await next(page);
  await pilihBaca(page, 11, "A pipe is being replaced").click();
  await periksa(page, "Daily Life");
  await next(page);
  await pilihBaca(page, 12, "Run the water for a short time").click();
  await next(page);
  await periksa(page, "Academic Passage");
  await next(page);
  await next(page);
  await expect(dialog(page)).toContainText("2 soal belum dijawab");
  await periksa(page, "dialog selesaikan modul 1");
  await selesaikanDialog(page);

  await expect(judul(page, "Modul 1 selesai")).toBeVisible();
  await tanpaSebutJalur(page, "antar modul Reading");
  await periksa(page, "antar modul Reading");
  await tombol(page, "Mulai modul 2").click();
  await diSoal(page, "15–24");
  await tanpaSebutJalur(page, "Reading modul 2");
  await lubang(page, 15).fill("ow");
  await periksa(page, "Reading modul 2");
  await next(page);
  await next(page);
  await next(page);
  await selesaikanDialog(page);

  await expect(judul(page, "Reading selesai")).toBeVisible();
  await periksa(page, "antar bagian setelah Reading");
  await tombol(page, "Mulai Listening").click();
  await expect(judul(page, "Cek suara dulu")).toBeVisible();
  await expect(page.getByText("Audio sudah tersimpan")).toBeVisible();
  await periksa(page, "cek suara");
  await tombol(page, "Mulai Listening").click();

  // Listening modul 1: hanya soal 1 benar, jadi modul 2 mudah.
  await dengar(page, 1, "Yes, I left it on your desk.");
  for (let no = 2; no <= 8; no++) await dengar(page, no);
  await expect(judul(page, "Modul 1 selesai")).toBeVisible();
  await tanpaSebutJalur(page, "antar modul Listening");
  await periksa(page, "antar modul Listening");
  await tombol(page, "Mulai modul 2").click();
  for (let no = 9; no <= 13; no++) await dengar(page, no);

  await expect(judul(page, "Listening selesai")).toBeVisible({
    timeout: 20_000,
  });
  await periksa(page, "antar bagian setelah Listening");
  await tombol(page, "Mulai Writing").click();

  // Writing: sembilan kalimat benar, soal 2 salah urutan.
  await diSoal(page, 1);
  await susun(page, SUSUN[0]);
  await periksa(page, "Build a Sentence");
  await next(page);
  for (let no = 2; no <= 10; no++) {
    await diSoal(page, no);
    await susun(
      page,
      no === 2 ? [...SUSUN[1]].reverse() : (SUSUN[no - 1] as string[]),
    );
    await next(page);
  }
  await expect(dialog(page)).toContainText("Semua kalimat sudah lengkap");
  await periksa(page, "dialog selesaikan Build a Sentence");
  await selesaikanDialog(page);

  await diSoal(page, 11);
  await periksa(page, "Email, soal");
  await tulis(page, "Your email", EMAIL);
  await periksa(page, "Email, jawaban");
  await next(page);
  await selesaikanDialog(page);
  await diSoal(page, 12);
  await periksa(page, "Discussion, soal");
  await tulis(page, "Your post", DISKUSI);
  await periksa(page, "Discussion, jawaban");
  await next(page);
  await selesaikanDialog(page);

  await expect(judul(page, "Writing selesai")).toBeVisible();
  await periksa(page, "antar bagian setelah Writing");
  await tombol(page, "Mulai Speaking").click();
  await cekMikrofon(page, true);
  await jawabSpeaking(page, 1, 11, true);

  // ── Hasil, band belum teruji ──
  await expect(judul(page, "Skor total belum tersedia")).toBeVisible({
    timeout: 20_000,
  });
  await expect(tombol(page, "Lihat catatan AI Writing")).toBeVisible({
    timeout: 20_000,
  });
  await expect(tombol(page, "Lihat catatan AI Speaking")).toBeVisible({
    timeout: 20_000,
  });
  // 12 berskor di modul 1 + "ow"; jalur sulit, band 3,5–4 (RENCANA 2.4).
  await expect(baris(page, "Reading")).toContainText("13 dari 24, jalur sulit");
  await expect(baris(page, "Reading")).toContainText("3,5–4");
  await expect(baris(page, "Listening")).toContainText(
    "1 dari 12, jalur mudah",
  );
  await expect(baris(page, "Listening")).toContainText("1–1,5");
  await expect(baris(page, "Writing")).toContainText("Build a Sentence 9/10");
  await expect(baris(page, "Writing")).not.toContainText(RENTANG_BAND);
  await expect(baris(page, "Speaking")).not.toContainText(RENTANG_BAND);
  await tanpaAngkaAi(page, "hasil ujian penuh");
  await periksa(page, "hasil ujian penuh");

  await expect.poll(() => kunciRekaman(page)).toEqual([]);
  const data = await simpanan(page, HASIL);
  expect(data.hasil).toHaveLength(1);
  expect(data.hasil[0].jalur).toEqual({ reading: "sulit", listening: "mudah" });
  // Waktu rekam mengikuti panjang kalimat: 8, 10, atau 12 detik; wawancara
  // set contoh 10 detik. Semuanya berhenti sendiri di batasnya.
  expect(Object.values(data.hasil[0].jawaban.speaking)).toEqual([
    8, 8, 8, 10, 12, 12, 12, 10, 10, 10, 10,
  ]);
  expect(await simpanan(page, UJIAN)).toBeNull();

  // ── Catatan AI tanpa angka ──
  const contoh = judul(page, "Contoh perbaikan");
  await tombol(page, "Lihat catatan AI Writing").click();
  await expect(judul(page, "Write an Email")).toBeVisible();
  await expect(judul(page, "Isi dan rincian")).toBeVisible();
  await expect(contoh).toBeVisible();
  await expect(page.getByText(EMAIL, { exact: true })).toBeVisible();
  await tanpaAngkaAi(page, "catatan Email");
  await periksa(page, "catatan AI Email");
  await page.getByRole("tab", { name: "Discussion" }).click();
  await expect(judul(page, "Sumbangan ke diskusi")).toBeVisible();
  await expect(page.getByText(DISKUSI, { exact: true })).toBeVisible();
  await tanpaAngkaAi(page, "catatan Discussion");
  await periksa(page, "catatan AI Discussion");
  await page.goBack();
  await tombol(page, "Lihat catatan AI Speaking").click();
  await expect(judul(page, "Ketepatan mengulang")).toBeVisible();
  await tanpaAngkaAi(page, "catatan Speaking");
  await periksa(page, "catatan AI Speaking");

  // ── Pembahasan: modul 1, jalur yang dikerjakan, dan Build a Sentence ──
  await page.goBack();
  await tombol(page, "Lihat pembahasan").click();
  await expect(judul(page, "Pembahasan Set 1")).toBeVisible();
  // Reading 14 + 12, Listening 8 + 5, Build a Sentence 10.
  await tombol(page, "Semua, 49").click();
  await keSoalPertama(page);
  const letak = page.getByRole("status").filter({ hasText: /Soal \d+/ });
  const axeDi = new Set([1, 11, 13, 15, 27, 29, 34, 49]);
  for (let i = 1; i <= 49; i++) {
    await tanpaGeser(page, `pembahasan ${i}`);
    await tanpaAngkaAi(page, `pembahasan ${i}`);
    if (axeDi.has(i)) await tanpaPelanggaran(page, `pembahasan ${i}`);
    if (i < 49) {
      const lama = await letak.innerText();
      await tombol(page, "Berikutnya").click();
      await expect(letak).not.toHaveText(lama);
    }
  }
  await expect(letak).toContainText("Writing");

  // ── Halaman depan dan halaman set, tanpa band ──
  await page.goto(HALAMAN);
  await expect(tombol(page, /^TOEFL iBT/)).toContainText("1 dari 3 set");
  await expect(tombol(page, /^TOEFL iBT/)).not.toContainText("Skor");
  await periksa(page, "halaman depan setelah selesai");
  await tombol(page, /^TOEFL iBT/).click();
  await expect(tombol(page, /^Set 1/)).not.toContainText("Skor");
  await expect(tombol(page, /^Set 1/)).not.toContainText(RENTANG_BAND);
  await periksa(page, "pilih set setelah selesai");

  // ── Dengan &band=1 angkanya ada ──
  // Writing 9 + 4 + 3 = 16/20 → 4,5–5. Speaking 7×4 + 4×3 = 40/55 → 4–4,5.
  // Total (3,5–4, 1–1,5, 4,5–5, 4–4,5) → 3,5–4, skala lama 58–85.
  await page.goto(`${HALAMAN}&band=1`);
  await expect(tombol(page, /^TOEFL iBT/)).toContainText("Skor 3,5–4");
  await tombol(page, /^TOEFL iBT/).click();
  await expect(tombol(page, /^Set 1/)).toContainText("3,5–4");
  await tombol(page, /^Set 1/).click();
  await tombol(page, /^Lihat hasil/).click();
  await expect(judul(page, "3,5–4")).toBeVisible();
  await expect(
    page.getByText("Setara 58–85 di skala lama 0–120"),
  ).toBeVisible();
  await expect(baris(page, "Writing")).toContainText("4,5–5");
  await expect(baris(page, "Writing")).toContainText("Email 4/5");
  await expect(baris(page, "Writing")).toContainText("Discussion 3/5");
  await expect(baris(page, "Speaking")).toContainText("4–4,5");
  await expect(baris(page, "Speaking")).toContainText("/5");
  await periksa(page, "hasil dengan band");
  await tombol(page, "Lihat catatan AI Writing").click();
  await expect(page.getByText(/Perkiraan nilai 4 dari 5\./)).toBeVisible();
  await periksa(page, "catatan AI dengan nilai");
  await page.getByRole("tab", { name: "Discussion" }).click();
  await expect(page.getByText(/Perkiraan nilai 3 dari 5\./)).toBeVisible();
  await page.goBack();
  await tombol(page, "Lihat catatan AI Speaking").click();
  await expect(
    page.getByText(/Listen and Repeat 4(,0)? dan Interview 3(,0)? dari 5/),
  ).toBeVisible();
});

// ── 2. Dua jalur ─────────────────────────────────────────────────────────────

// Tepat di batas set contoh: satu jawaban menentukan jalurnya, dan soal tanpa
// skor yang benar tidak ikut dihitung.
for (const jalur of ["sulit", "mudah"] as const) {
  const sulit = jalur === "sulit";

  test(`Reading: modul 1 ${sulit ? "8 dari 12" : "7 dari 12"} benar → jalur ${jalur}, tetap setelah reload`, async ({
    page,
  }) => {
    test.setTimeout(180_000);
    await mulaiBagian(page, "Reading");
    await diSoal(page, "1–10");
    // Sulit: 6 kata + 2 soal Daily Life. Mudah: 5 kata + 2 Daily Life + 2 soal
    // Academic yang tanpa skor.
    await isiKata(page, KACA.slice(0, sulit ? 6 : 5));
    await next(page);
    await pilihBaca(page, 11, "A pipe is being replaced").click();
    await next(page);
    await pilihBaca(page, 12, "Run the water for a short time").click();
    await next(page);
    if (!sulit)
      await pilihBaca(page, 13, "To show how the effect feeds itself").click();
    await next(page);
    if (!sulit) await pilihBaca(page, 14, "Dirt on the surface").click();
    await next(page);
    await selesaikanDialog(page);
    await expect(judul(page, "Modul 1 selesai")).toBeVisible();

    // Reload di antara modul: tetap di sana, modul 1 tidak terbuka lagi.
    await lanjutkan(page);
    await expect(judul(page, "Modul 1 selesai")).toBeVisible();
    await expect(page.getByRole("textbox")).toHaveCount(0);
    await tanpaSebutJalur(page, "antar modul setelah reload");
    const modul1 = (await catatanUjian(page, "reading")).jawaban;
    await tombol(page, "Mulai modul 2").click();

    const paragraf = sulit
      ? /Wetlands were once regarded/
      : /Our town has a market/;
    for (const reload of [false, true]) {
      if (reload) await lanjutkan(page);
      await diSoal(page, "15–24");
      await expect(page.getByText(paragraf)).toBeVisible();
      await expect(tombol(page, "Back")).toBeDisabled();
      await expect(lubang(page, 1)).toHaveCount(0);
      await tanpaSebutJalur(page, "Reading modul 2");
      const c = await catatanUjian(page, "reading");
      expect(c.modul.dua.jalur).toBe(jalur);
      expect(c.jawaban).toEqual(modul1);
    }
  });

  test(`Listening: modul 1 ${sulit ? "5 dari 7" : "4 dari 7"} benar → jalur ${jalur}, tetap setelah reload`, async ({
    page,
  }) => {
    test.setTimeout(240_000);
    await mulaiBagian(page, "Listening");
    await mulaiListening(page);
    await dengar(page, 1, "Yes, I left it on your desk.");
    // Soal 2 tanpa skor: selalu dijawab benar.
    await dengar(page, 2, "No, go ahead.");
    await dengar(page, 3, "A part is missing");
    await dengar(page, 4, "Search a classroom");
    await dengar(page, 5, "For a meeting");
    await dengar(page, 6, sulit ? "Reserve a room" : "Renew a book");
    await dengar(page, 7);
    await dengar(page, 8);
    await expect(judul(page, "Modul 1 selesai")).toBeVisible();

    await lanjutkan(page);
    await expect(judul(page, "Modul 1 selesai")).toBeVisible();
    await tanpaSebutJalur(page, "antar modul setelah reload");
    await tombol(page, "Mulai modul 2").click();

    // Soal 9 jalur sulit: respons tentang laporan; mudah: tentang kursi.
    const pilihan = sulit ? "Yes, I left it on your desk." : "No, go ahead.";
    await expect(pilih(page, 9, pilihan)).toBeVisible();
    await tanpaSebutJalur(page, "Listening modul 2");
    await expect(tombol(page, "Back")).toHaveCount(0);
    expect((await catatanUjian(page, "listening")).modul.dua.jalur).toBe(jalur);
    await lanjutkan(page);
    await tombol(page, /^Lanjut ke soal/).click();
    await expect(grup(page, 1)).toHaveCount(0);
    await tanpaSebutJalur(page, "Listening modul 2 setelah reload");
    expect((await catatanUjian(page, "listening")).modul.dua.jalur).toBe(jalur);
  });
}

// ── 3. Complete the Words ────────────────────────────────────────────────────

test("Complete the Words: pindah kolom, Backspace, huruf besar, salah eja, reload, pembahasan", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await mulaiBagian(page, "Reading");
  await diSoal(page, "1–10");

  await lubang(page, 1).click();
  await page.keyboard.type("V");
  await expect(lubang(page, 1)).toBeFocused();
  await page.keyboard.type("E");
  // Penuh: pindah sendiri.
  await expect(lubang(page, 2)).toBeFocused();
  // Backspace di kolom kosong kembali ke sebelumnya.
  await page.keyboard.press("Backspace");
  await expect(lubang(page, 1)).toBeFocused();
  await expect(lubang(page, 1)).toHaveValue("VE");
  await page.keyboard.press("Backspace");
  await expect(lubang(page, 1)).toHaveValue("V");
  await page.keyboard.type("E");
  await expect(lubang(page, 2)).toBeFocused();
  await page.keyboard.type("aLl"); // benar walau hurufnya campur
  await expect(lubang(page, 3)).toBeFocused();
  await page.keyboard.type("ta"); // salah eja: "at"
  await expect(lubang(page, 4)).toBeFocused();
  await page.keyboard.type("in"); // belum lengkap

  await lanjutkan(page);
  await diSoal(page, "1–10");
  for (const [no, isi] of [
    [1, "VE"],
    [2, "aLl"],
    [3, "ta"],
    [4, "in"],
    [5, ""],
  ] as const)
    await expect(lubang(page, no)).toHaveValue(isi);

  for (let i = 0; i < 4; i++) await next(page);
  await next(page);
  // 14 soal, 4 lubang terisi.
  await expect(dialog(page)).toContainText("10 soal belum dijawab");
  await selesaikanDialog(page);
  await tombol(page, "Mulai modul 2").click();
  for (let i = 0; i < 3; i++) await next(page);
  await selesaikanDialog(page);

  await expect(tombol(page, "Lihat pembahasan")).toBeVisible();
  await expect(baris(page, "Complete the Words")).toContainText("2 dari 20");
  await tombol(page, "Lihat pembahasan").click();
  await tombol(page, /^Semua, /).click();
  await keSoalPertama(page);
  const main = page.locator("main").first();
  for (const [no, benar, punya] of [
    [1, "have", null],
    [2, "small", null],
    [3, "that", "thta"],
    [4, "shine", "shin"],
  ] as const) {
    await expect(
      page.getByRole("status").filter({ hasText: `Soal ${no}` }),
    ).toBeVisible();
    await expect(judul(page, `Kenapa “${benar}”`)).toBeVisible();
    if (punya) await expect(main).toContainText(`Jawabanmu`);
    else await expect(main).not.toContainText(`Jawabanmu`);
    if (punya) await expect(main).toContainText(punya);
    await tombol(page, "Berikutnya").click();
  }
  await expect(
    page.getByRole("status").filter({ hasText: "Soal 5" }),
  ).toContainText("Tidak dijawab");
});

// ── 4. Reading ───────────────────────────────────────────────────────────────

test("Reading: maju mundur, waktu habis di modul 1 dan 2, tercatat sekali", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await mulaiBagian(page, "Reading");
  await diSoal(page, "1–10");
  await lubang(page, 1).fill("ve");
  await next(page);
  await pilihBaca(page, 11, "The bill was not paid").click();
  await tombol(page, "Back").click();
  await expect(lubang(page, 1)).toHaveValue("ve");
  await next(page);
  await expect(pilihBaca(page, 11, "The bill was not paid")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  for (let i = 0; i < 3; i++) await next(page);
  await diSoal(page, 14);

  // Konfirmasinya masih terbuka saat waktunya habis.
  await hampirHabis(page, "reading");
  for (let i = 0; i < 4; i++) {
    if (await page.getByRole("status").getByText("14 of").count()) break;
    await next(page);
  }
  await next(page);
  await expect(dialog(page)).toContainText("12 soal belum dijawab");
  await expect(judul(page, "Waktu modul 1 habis")).toBeVisible({
    timeout: 30_000,
  });
  await expect(dialog(page)).toHaveCount(0);
  await expect(page.getByText("2 dari 14")).toBeVisible();
  await periksa(page, "waktu modul 1 habis");
  await tombol(page, "Mulai modul 2").click();
  await diSoal(page, "15–24");
  // Jam modul 2 penuh (set contoh 60 detik), baru berjalan setelah ditekan.
  expect(await sisa(page)).toBeGreaterThan(45);
  await lubang(page, 15).fill("ing");

  await hampirHabis(page, "reading");
  await expect(tombol(page, "Lihat pembahasan")).toBeVisible({
    timeout: 30_000,
  });
  await expect(page.getByRole("textbox")).toHaveCount(0);
  const cek = async () => {
    const data = await simpanan(page, HASIL);
    expect(data.hasil).toHaveLength(1);
    expect(data.hasil[0].jawaban).toEqual({
      reading: { 1: "ve", 11: 0, 15: "ing" },
    });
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

// ── 5. Listening ─────────────────────────────────────────────────────────────

test("Listening: layar audio dan soal, Next mati selama audio, tanpa Back", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await mulaiBagian(page, "Listening");
  await mulaiListening(page);
  await expect(tombol(page, "Next")).toBeAttached();
  const { mulai } = await catatanUjian(page, "listening");
  const RESPONS = "Choose the best response";
  // Mock IbtKuliah: desktop menulis "Choose the best response" juga di soal
  // rekaman; HP menulis rekamannya sudah selesai.
  const selesai = (apa: string) =>
    diHp(page) ? `The ${apa} has ended` : RESPONS;
  for (const [detik, layar, audio, kepala] of [
    [1, "respons, audio", true, RESPONS],
    [7, "respons, soal", false, RESPONS],
    [25.5, "percakapan, audio", true, "Listen to a conversation"],
    [30, "percakapan, soal", false, selesai("conversation")],
    [49, "pengumuman, audio", true, "Listen to an announcement"],
    [75, "kuliah, audio", true, "Listen to an academic talk"],
    [80, "kuliah, soal", false, selesai("talk")],
  ] as const) {
    await page.clock.setFixedTime(mulai + detik * 1000);
    await expect(judul(page, kepala)).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Next", exact: true, disabled: false }),
    ).toHaveCount(audio ? 0 : 1);
    await expect(page.getByRole("timer")).toHaveCount(audio ? 0 : 1);
    await expect(tombol(page, /^Back$|putar|ulang|play|pause/i)).toHaveCount(0);
    await periksa(page, `Listening ${layar}`);
  }
  await tombol(page, "Keluar dari simulasi").click();
  await expect(dialog(page)).toContainText("Waktu tetap berjalan");
  await periksa(page, "dialog keluar");
});

test("Listening: jam soal habis pindah sendiri; reload tidak menambah waktu atau mengulang audio", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await rekamAudio(page);
  await mulaiBagian(page, "Listening");
  await mulaiListening(page);

  // Tidak disentuh: soal 1 habis 10 detik, lalu soal 2 dengan audionya.
  await expect(grup(page, 1)).toBeVisible();
  await expect(grup(page, 2)).toBeVisible({ timeout: 30_000 });
  const lewat = async () =>
    (Date.now() - (await catatanUjian(page, "listening")).mulai) / 1000;
  expect(await lewat()).toBeGreaterThan(11.5);
  await expect(grup(page, 1)).toHaveCount(0);

  // Di tengah audio kuliah (detik 72–78).
  await keDetik(page, 72.2);
  await tombol(page, "Lanjutkan").click();
  await expect(judul(page, "Audio terus berjalan")).toBeVisible();
  await periksa(page, "Audio terus berjalan");
  await tombol(page, "Lanjut ke soal 7").click();
  await expect(judul(page, "Listen to an academic talk")).toBeVisible();
  await expect.poll(async () => (await audioNyala(page)).length).toBe(1);
  const beda = (await lewat()) - 72 - (await audioNyala(page))[0];
  expect(Math.abs(beda), "selisih audio dan jadwal, detik").toBeLessThan(1.5);

  // Saat jam soal 7 berjalan.
  await expect(tombol(page, "Next")).toBeEnabled({ timeout: 20_000 });
  const sebelum = await sisa(page);
  const t0 = Date.now();
  const selesai = (await catatanUjian(page, "listening")).selesai;
  await lanjutkan(page);
  await tombol(page, "Lanjut ke soal 7").click();
  await expect(grup(page, 7)).toBeVisible();
  const jalan = Math.floor((Date.now() - t0) / 1000);
  expect(await sisa(page)).toBeLessThanOrEqual(sebelum - jalan + 1);
  expect((await catatanUjian(page, "listening")).selesai).toBe(selesai);
  await page.waitForTimeout(1000);
  expect(await audioNyala(page), "audio diulang").toEqual([]);

  // Next berlaku juga setelah reload: soal 7 tidak kembali.
  await next(page);
  await expect(grup(page, 8)).toBeVisible();
  await lanjutkan(page);
  await tombol(page, "Lanjut ke soal 8").click();
  await expect(grup(page, 8)).toBeVisible();
  await expect(grup(page, 7)).toHaveCount(0);
});

// ── 6. Writing ───────────────────────────────────────────────────────────────

test("Writing: susun dengan ketuk dan keyboard, maju saja, tiga jam, hitungan kata, reload", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await mulaiBagian(page, "Writing");
  await diSoal(page, 1);
  const awal = await sisa(page);
  expect(awal).toBeGreaterThan(70);
  expect(awal).toBeLessThanOrEqual(90);

  // Ketuk: taruh, kembalikan lewat kalimatnya, kembalikan lewat daftarnya.
  await susun(page, ["bought", "I"]);
  await expect(kalimatku(page)).toHaveText(["bought", "I"]);
  await tombol(page, "bought, remove").click();
  await pilihanKata(page, "I").click();
  await expect(kalimatku(page)).toHaveCount(0);
  await susun(page, SUSUN[0]);
  await expect(kalimatku(page)).toHaveText(SUSUN[0]);
  await expect(tombol(page, "Back")).toHaveCount(0);
  // Klik ganda hanya maju satu soal.
  await tombol(page, "Next").dblclick();
  await diSoal(page, 2);

  // Keyboard saja.
  for (const k of SUSUN[1]) {
    await pilihanKata(page, k).focus();
    await page.keyboard.press(k === "it" ? "Space" : "Enter");
  }
  await expect(kalimatku(page)).toHaveText(SUSUN[1]);
  await tombol(page, "gets better, remove").focus();
  await page.keyboard.press("Enter");
  // Fokusnya kembali ke potongan asalnya, jadi bisa langsung ditaruh lagi.
  await expect(pilihanKata(page, "gets better")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(kalimatku(page)).toHaveText(SUSUN[1]);

  const sebelum = await sisa(page);
  await lanjutkan(page);
  await diSoal(page, 2);
  await expect(kalimatku(page)).toHaveText(SUSUN[1]);
  expect(await sisa(page)).toBeLessThanOrEqual(sebelum);
  await tombol(page, "Next").focus();
  await page.keyboard.press("Enter");
  for (let no = 3; no <= 10; no++) {
    await diSoal(page, no);
    await next(page);
  }
  await expect(dialog(page)).toContainText("8 kalimat belum lengkap");
  await selesaikanDialog(page);

  // Email: jamnya sendiri (60 detik), bukan sisa 90 detik tadi.
  await diSoal(page, 11);
  expect(await sisa(page)).toBeGreaterThan(45);
  expect(await sisa(page)).toBeLessThanOrEqual(60);
  await tulis(page, "Your email", EMAIL);
  await expect(tulisan(page, "Your email")).toHaveAccessibleDescription(
    /^5 words/,
  );
  await lanjutkan(page);
  await expect(tulisan(page, "Your email")).toHaveValue(EMAIL);
  await next(page);
  await expect(dialog(page)).toContainText("Kamu menulis 5 kata");
  await dialog(page).getByRole("button", { name: "Periksa lagi" }).click();
  await expect(tulisan(page, "Your email")).toHaveValue(EMAIL);
  await next(page);
  await selesaikanDialog(page);

  await diSoal(page, 12);
  expect(await sisa(page)).toBeGreaterThan(45);
  await tulis(page, "Your post", DISKUSI);
  await expect(tulisan(page, "Your post")).toHaveAccessibleDescription(
    /^5 words/,
  );
  await next(page);
  await expect(dialog(page)).toContainText("5 dari minimal 100 kata");
  await dialog(page).getByRole("button", { name: "Periksa lagi" }).click();
  await lanjutkan(page);
  await expect(tulisan(page, "Your post")).toHaveValue(DISKUSI);
  await next(page);
  await selesaikanDialog(page);

  await expect(judul(page, "Band Writing belum tersedia")).toBeVisible();
  const { jawaban } = (await simpanan(page, HASIL)).hasil[0];
  expect(jawaban.writing).toEqual({
    1: "01234",
    2: "01234",
    11: EMAIL,
    12: DISKUSI,
  });
});

test("Writing: waktu habis di tiap tugas menyimpan tulisan terakhir", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await mulaiBagian(page, "Writing");
  await diSoal(page, 1);
  await susun(page, ["I", "bought"]);

  await hampirHabis(page, "writing");
  await diSoal(page, 11, 30_000);
  expect(await sisa(page)).toBeGreaterThan(45);
  await tulis(page, "Your email", EMAIL);

  await hampirHabis(page, "writing");
  await diSoal(page, 11);
  await next(page);
  await expect(dialog(page)).toBeVisible();
  await diSoal(page, 12, 30_000);
  await expect(dialog(page)).toHaveCount(0);
  await tulis(page, "Your post", DISKUSI);
  await hampirHabis(page, "writing");
  await tulis(page, "Your post", `${DISKUSI} Fees are slow.`);

  await expect(judul(page, "Band Writing belum tersedia")).toBeVisible({
    timeout: 30_000,
  });
  await expect(page.getByRole("textbox")).toHaveCount(0);
  await page.reload();
  await expect(judul(page, "Simulasi tes")).toBeVisible();
  await expect(banner(page)).toHaveCount(0);
  const data = await simpanan(page, HASIL);
  expect(data.hasil).toHaveLength(1);
  expect(data.hasil[0].jawaban.writing).toEqual({
    1: "01",
    11: EMAIL,
    12: `${DISKUSI} Fees are slow.`,
  });
});

// ── 8 dan 9. Penilaian gagal, habis, dan masih berjalan ──────────────────────

/** Membuka lagi hasil per bagian Set 1. */
const bukaHasil = async (page: Page, bagian: Bagian, tambahan = "") => {
  await page.goto(`${HALAMAN}${tambahan}`);
  await tombol(page, /^TOEFL iBT/).click();
  await tombol(page, /^Set 1/).click();
  await tombol(page, /^Per bagian/).click();
  await page
    .getByRole("group", { name: "Bagian yang dikerjakan" })
    .getByRole("button", { name: new RegExp(bagian) })
    .click();
  await tombol(page, /^Lihat hasil/).click();
};

const GAGAL = /Belum berhasil dinilai\. AI sedang tidak bisa menjawab/;
const HABIS = /Jatah AI hari ini sudah habis, jadi belum dinilai/;
const JALAN = /Sedang dinilai AI/;

test("penilaian Writing gagal, jatah habis, dan masih berjalan: tulisan tetap bisa dibuka", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await mulaiBagian(page, "Writing", `${HALAMAN}&ai=gagal`);
  await keEmail(page);
  await tulis(page, "Your email", EMAIL);
  await next(page);
  await selesaikanDialog(page);
  await tulis(page, "Your post", DISKUSI);
  await next(page);
  await selesaikanDialog(page);

  const bukaTulisan = async (pesan: RegExp, layar: string) => {
    await expect(page.getByText(pesan).first()).toBeVisible({
      timeout: 15_000,
    });
    await tanpaAngkaAi(page, `hasil Writing, ${layar}`);
    await periksa(page, `hasil Writing, ${layar}`);
    await tombol(page, "Lihat jawabanmu Write an Email").click();
    await expect(page.getByText(pesan)).toBeVisible();
    await expect(page.getByText(EMAIL, { exact: true })).toBeVisible();
    await tanpaAngkaAi(page, `tulisan Email, ${layar}`);
    await page.getByRole("tab", { name: "Discussion" }).click();
    await expect(page.getByText(DISKUSI, { exact: true })).toBeVisible();
    await periksa(page, `tulisan, ${layar}`);
  };

  await bukaTulisan(GAGAL, "gagal");
  await expect(tombol(page, /^Coba lagi/).first()).toBeVisible();
  await bukaHasil(page, "Writing", "&ai=habis");
  await bukaTulisan(HABIS, "jatah habis");
  await bukaHasil(page, "Writing", "&ai=lama");
  await bukaTulisan(JALAN, "masih dinilai");

  await bukaHasil(page, "Writing");
  await expect(tombol(page, "Lihat catatan AI Write an Email")).toBeVisible({
    timeout: 15_000,
  });
  await expect(
    tombol(page, "Lihat catatan AI Academic Discussion"),
  ).toBeVisible({ timeout: 15_000 });
  await tanpaAngkaAi(page, "hasil Writing, dinilai");
  await periksa(page, "hasil Writing, dinilai");
  expect((await simpanan(page, HASIL)).hasil).toHaveLength(1);

  await bukaHasil(page, "Writing", "&band=1");
  await expect(baris(page, "Write an Email")).toContainText("4/5");
  await expect(baris(page, "Academic Discussion")).toContainText("3/5");
  // 0 + 4 + 3 = 7/20 → 2,5–3 (RENCANA 2.4).
  await expect(judul(page, "2,5–3")).toBeVisible();
});

// ── 7. Speaking ──────────────────────────────────────────────────────────────

test("Speaking: reload di tengah, gagal dan habis, rekaman dihapus setelah dinilai", async ({
  page,
}) => {
  test.setTimeout(600_000);
  await mulaiBagian(page, "Speaking", `${HALAMAN}&ai=gagal`);
  await cekMikrofon(page);
  await jawabSpeaking(page, 1, 3);
  await expect(judul(page, "Repeat the sentence")).toBeVisible({
    timeout: 20_000,
  });

  // Sedang merekam kalimat 4: diulang dari situ.
  await lanjutkan(page);
  await expect(judul(page, "Lanjutkan Speaking")).toBeVisible();
  await expect(
    page.getByText("Lanjut dari Listen and Repeat, kalimat 4."),
  ).toBeVisible();
  await periksa(page, "Lanjutkan Speaking");
  expect(await kunciRekaman(page)).toHaveLength(3);
  await cobaMikrofon(page);
  await tombol(page, "Lanjutkan Speaking").click();
  await jawabSpeaking(page, 4, 11);

  await expect(page.getByText(GAGAL)).toBeVisible({ timeout: 15_000 });
  await expect(tombol(page, /^Coba lagi/)).toBeVisible();
  await tanpaAngkaAi(page, "hasil Speaking, gagal");
  await periksa(page, "hasil Speaking, gagal");
  expect(await kunciRekaman(page)).toHaveLength(11);

  await bukaHasil(page, "Speaking", "&ai=habis");
  await expect(page.getByText(HABIS)).toBeVisible({ timeout: 15_000 });
  await periksa(page, "hasil Speaking, jatah habis");
  expect(await kunciRekaman(page)).toHaveLength(11);

  await bukaHasil(page, "Speaking", "&ai=lama");
  await expect(page.getByText(JALAN)).toBeVisible();
  await periksa(page, "hasil Speaking, masih dinilai");
  expect(await kunciRekaman(page)).toHaveLength(11);

  await bukaHasil(page, "Speaking");
  await expect(tombol(page, "Lihat catatan AI Speaking").first()).toBeVisible({
    timeout: 15_000,
  });
  await expect.poll(() => kunciRekaman(page)).toEqual([]);
  await tanpaAngkaAi(page, "hasil Speaking, dinilai");
  await periksa(page, "hasil Speaking, dinilai");
  expect((await simpanan(page, HASIL)).hasil).toHaveLength(1);
});

const tolakMikrofon = (page: Page) =>
  page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = () =>
      Promise.reject(new DOMException("", "NotAllowedError"));
  });

test("ujian penuh dengan waktu habis, Speaking dilewati karena mikrofon ditolak", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await tolakMikrofon(page);
  await pilihTujuan(page);
  await tombol(page, "Mulai Set 1").click();
  await diSoal(page, "1–10");
  await majukan(page, 200_000);
  await tombol(page, "Lanjutkan").click();
  await tombol(page, "Mulai modul 2").click();
  await diSoal(page, "15–24");
  await hampirHabis(page, "reading");
  await expect(judul(page, "Waktu Reading habis")).toBeVisible({
    timeout: 30_000,
  });
  await periksa(page, "waktu Reading habis");
  await tombol(page, "Mulai Listening").click();
  await mulaiListening(page);
  await majukan(page, 200_000);
  await tombol(page, "Lanjutkan").click();
  await tombol(page, "Mulai modul 2").click();
  await expect(grup(page, 9)).toBeVisible({ timeout: 20_000 });
  await majukan(page, 200_000);
  await tombol(page, "Lanjutkan").click();
  await tombol(page, "Mulai Writing").click();
  await diSoal(page, 1);
  // Lebih lama daripada ketiga tugasnya sekaligus.
  await majukan(page, 300_000);
  await tombol(page, "Lanjutkan").click();
  await expect(judul(page, "Waktu Writing habis")).toBeVisible();
  await periksa(page, "waktu Writing habis");

  await tombol(page, "Mulai Speaking").click();
  await expect(judul(page, "Cek mikrofon dulu")).toBeVisible();
  await tombol(page, "Rekam").click();
  await expect(page.getByText("Mikrofon ditolak")).toBeVisible();
  await expect(tombol(page, "Mulai Speaking")).toBeDisabled();
  await periksa(page, "mikrofon ditolak");
  await tombol(page, "Lewati Speaking").click();
  await periksa(page, "dialog Lewati Speaking");
  await dialog(page).getByRole("button", { name: "Lewati Speaking" }).click();

  await expect(judul(page, "Skor total belum tersedia")).toBeVisible();
  await expect(baris(page, "Speaking")).toContainText(
    "Tidak dijawab, jadi tidak ada catatan AI.",
  );
  await expect(tombol(page, "Lihat catatan AI Speaking")).toHaveCount(0);
  await tanpaAngkaAi(page, "hasil, Speaking tidak dijawab");
  await periksa(page, "hasil, Speaking tidak dijawab");
  expect((await simpanan(page, HASIL)).hasil).toHaveLength(1);

  await page.goto(`${HALAMAN}&band=1`);
  await tombol(page, /^TOEFL iBT/).click();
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

test("Speaking per bagian: mikrofon ditolak punya jalan keluar", async ({
  page,
}) => {
  await tolakMikrofon(page);
  await mulaiBagian(page, "Speaking");
  await tombol(page, "Rekam").click();
  await expect(page.getByText("Mikrofon ditolak")).toBeVisible();
  await expect(tombol(page, "Mulai Speaking")).toBeDisabled();
  await periksa(page, "mikrofon ditolak, per bagian");
  await tombol(page, "Kembali").click();
  await expect(judul(page, "Simulasi tes")).toBeVisible();
  // Belum dimulai, jadi tidak ada ujian yang tertinggal.
  await expect(banner(page)).toHaveCount(0);
  expect(await simpanan(page, UJIAN)).toBeNull();
});

// ── Set rilis, di menu Simulasi yang asli ────────────────────────────────────

/** Ukuran penuh: 35 + 15 soal Reading, 32 + 15 soal Listening. */
const SET_RILIS = [ibt1, ibt2, ibt3];

const mulaiAsli = async (page: Page, no: number, bagian: Bagian) => {
  await page.goto("/simulasi");
  await tombol(page, /^TOEFL iBT/).click();
  // API tiruan bisa mengembalikan data tanpa tujuan.
  const tujuan = tombol(page, /^Latihan saja/);
  await expect(tujuan.or(judul(page, "Pilih set"))).toBeVisible();
  if (await tujuan.isVisible()) {
    await tujuan.click();
    await tombol(page, "Pakai tujuan ini").click();
  }
  await mulaiPerBagian(page, no, bagian);
};

/** Ujian asli yang berjalan dimundurkan 40 menit; `jawaban` ditambahkan. */
const lewatiModul = async (page: Page, jawaban: Record<number, number>) => {
  await keluarAplikasi(page);
  await page.evaluate(
    ([tambah, ms]) => {
      const k = Object.keys(localStorage).find((x) =>
        x.startsWith("ge-simulasi-ujian-v1:"),
      )!;
      const u = JSON.parse(localStorage.getItem(k)!);
      const c = u.bagian.listening;
      Object.assign(c.jawaban, tambah);
      for (const f of ["mulai", "selesai", "terlihat"]) c[f] -= ms as number;
      if (c.modul.tutup1) c.modul.tutup1 -= ms as number;
      if (c.modul.dua) c.modul.dua.mulai -= ms as number;
      localStorage.setItem(k, JSON.stringify(u));
    },
    [jawaban, 40 * 60_000] as const,
  );
  await page.goto("/simulasi");
};

const jelajahiPembahasan = async (page: Page, jumlah: number) => {
  await tombol(page, "Lihat pembahasan").click();
  await tombol(page, `Semua, ${jumlah}`).click();
  await keSoalPertama(page);
  for (let no = 1; no <= jumlah; no++) {
    await expect(
      page
        .getByRole("status")
        .filter({ hasText: new RegExp(`Soal ${no}(?!\\d)`) }),
    ).toBeVisible();
    await expect(page.getByText("Contoh pembahasan.")).toHaveCount(0);
    await tanpaGeser(page, `pembahasan soal ${no}`);
    if (no < jumlah) await tombol(page, "Berikutnya").click();
  }
};

for (const [i, set] of SET_RILIS.entries()) {
  const no = i + 1;

  for (const jalur of ["sulit", "mudah"] as const)
    test(`Set ${no}: semua soal Reading, jalur ${jalur}`, async ({ page }) => {
      test.setTimeout(300_000);
      await openApp(page, "/simulasi");
      await mulaiAsli(page, no, "Reading");
      const kerjakan = async (kelompok: KelompokBaca[], benar: boolean) => {
        for (const k of kelompok) {
          if (k.tugas === "kata") {
            const awal = k.soal[0].no;
            await expect(lubang(page, awal)).toBeVisible();
            await tanpaGeser(page, `soal ${awal}`);
            if (benar)
              await isiKata(
                page,
                kataBerlubang(k).map((kata) => pecahKata(kata).hilang),
                awal,
              );
            await next(page);
            continue;
          }
          for (const q of k.soal) {
            await expect(
              pilihBaca(page, q.no, q.pilihan[q.kunci]),
            ).toBeVisible();
            await tanpaGeser(page, `soal ${q.no}`);
            if (benar) await pilihBaca(page, q.no, q.pilihan[q.kunci]).click();
            await next(page);
          }
        }
      };
      expect(await sisa(page)).toBeGreaterThan(20 * 60);
      await kerjakan(set.reading.modul1, jalur === "sulit");
      await selesaikanDialog(page);
      await tombol(page, "Mulai modul 2").click();
      await expect(lubang(page, 36)).toBeVisible();
      expect(await sisa(page)).toBeGreaterThan(8 * 60);
      await kerjakan(set.reading[jalur], false);
      await expect(dialog(page)).toContainText("15 soal belum dijawab");
      await selesaikanDialog(page);
      await jelajahiPembahasan(page, 50);
    });

  test(`Set ${no}: Listening di kedua jalur, dengan pembahasannya`, async ({
    page,
  }) => {
    test.setTimeout(300_000);
    await rekamAudio(page);
    await openApp(page, "/simulasi");
    for (const jalur of ["sulit", "mudah"] as const) {
      await mulaiAsli(page, no, "Listening");
      await mulaiListening(page);
      await audioBerjalan(page);
      await periksa(page, "Listening soal 1");
      const kunci = Object.fromEntries(
        set.listening.modul1.flatMap((k) =>
          k.soal.map((q) => [q.no, q.kunci] as const),
        ),
      );
      await lewatiModul(page, jalur === "sulit" ? kunci : {});
      await tombol(page, "Lanjutkan").click();
      await tombol(page, "Mulai modul 2").click();
      await audioBerjalan(page);
      await diSoal(page, 33);
      await lewatiModul(page, {});
      await jelajahiPembahasan(page, 47);
      await expect(
        page.getByText(set.listening[jalur].at(-1)!.soal.at(-1)!.pilihan[0]),
      ).toBeVisible();
      await tombol(page, "Dengarkan lagi").click();
      await audioBerjalan(page);
    }
  });

  test(`Set ${no}: semua soal Writing, dan awal Speaking`, async ({ page }) => {
    test.setTimeout(180_000);
    await rekamAudio(page);
    await openApp(page, "/simulasi");
    await mulaiAsli(page, no, "Speaking");
    await cekMikrofon(page);
    await audioBerjalan(page);
    await expect(judul(page, "Repeat the sentence")).toBeVisible({
      timeout: 30_000,
    });
    await tombol(page, "Keluar dari simulasi").click();
    await dialog(page)
      .getByRole("button", { name: /^Keluar/ })
      .click();
    await keluarAplikasi(page);
    await page.evaluate(() => {
      for (const k of Object.keys(localStorage))
        if (k.startsWith("ge-simulasi-ujian-v1:")) localStorage.removeItem(k);
    });

    await mulaiAsli(page, no, "Writing");
    for (const q of set.writing.susun) {
      await expect(page.getByText(q.tanya, { exact: true })).toBeVisible();
      await susun(page, q.potongan);
      await tanpaGeser(page, `Writing soal ${q.no}`);
      await next(page);
    }
    await selesaikanDialog(page);
    await diSoal(page, 11);
    await expect(page.getByText(set.writing.email.poin[2])).toBeVisible();
    await periksa(page, "Write an Email");
    await next(page);
    await selesaikanDialog(page);
    await diSoal(page, 12);
    await expect(page.getByText(set.writing.diskusi.dosen.teks)).toBeVisible();
    await periksa(page, "Academic Discussion");
  });
}
