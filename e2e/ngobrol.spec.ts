import type { Page } from "@playwright/test";

import { acceptConfirm, openApp } from "./support/app";
import { expect, test } from "./support/fixtures";
import {
  bersuara,
  IZIN_TULIS,
  pasangGoogle,
  pasangMik,
} from "./support/google-palsu";
import { API, ngobrolSession } from "./support/mock-api";

// Ngobrol Live dari awal sampai catatannya, dengan Google, server, dan
// mikrofon tiruan. Mutu percakapan dan teksnya tidak dites di sini.

test.use({
  mock: {
    session: ngobrolSession,
    progress: { level: "pre" },
    // Buku kesalahanku tetap terisi setelah halamannya dimuat ulang.
    versionedProgress: true,
  },
  launchOptions: { args: ["--autoplay-policy=no-user-gesture-required"] },
});

const SAPA = "Hi! What do you do in the morning?";
const UCAPAN = "I am wake up at six.";
const NOTES = {
  summary: "Kamu menceritakan pagimu.",
  corrections: [
    {
      id: 0,
      original: UCAPAN,
      corrected: "I wake up at six.",
      explanation: "Tidak perlu “am”.",
      category: "am-is-are",
      times: 1,
    },
  ],
  natural: null,
};
type Baris = { role: string; text: string };

/** Server tiruan. `usedSec` 65: cukup lama untuk dicatat. */
const pasangServer = async (page: Page, words: typeof IZIN_TULIS | null) => {
  const s = {
    dipanggil: [] as string[],
    transkrip: [] as Baris[],
    selesai: false,
    diambil: false,
  };
  await page.route(`**${API}/ngobrol/sessions**`, async (route) => {
    const req = route.request();
    const aksi = new URL(req.url()).pathname.split("/sessions")[1];
    const jawab = (data: unknown) =>
      route.fulfill({
        contentType: "application/json",
        body: JSON.stringify({ data }),
      });
    const izin = {
      id: "s1",
      token: "auth/x",
      model: "gemini-4-live",
      words,
      remainingSec: 300,
    };
    if (req.method() === "GET")
      return jawab(
        s.selesai
          ? [
              {
                id: "s1",
                topic: "rutinitas",
                level: "pre",
                startedAt: new Date().toISOString(),
                usedSec: 65,
                turns: 1,
                corrections: 1,
                fresh: !s.diambil,
              },
            ]
          : [],
      );
    if (req.method() === "DELETE") {
      s.selesai = false;
      return route.fulfill({ status: 204 });
    }
    s.dipanggil.push(aksi.replace("/s1", "") || "mulai");
    if (!aksi || aksi.endsWith("/resume")) return jawab(izin);
    if (aksi.endsWith("/transcribe"))
      return jawab({ text: UCAPAN, final: true, sure: true });
    if (aksi.endsWith("/pause") || aksi.endsWith("/end")) {
      s.transkrip = req.postDataJSON().transcript;
      s.selesai ||= aksi.endsWith("/end");
      return jawab({ usedSec: 65, remainingSec: 235, resumesLeft: 5 });
    }
    if (aksi.endsWith("/notes"))
      return jawab({ notes: NOTES, transcript: s.transkrip, removed: [] });
    if (aksi.endsWith("/mistakes")) {
      const pertama = !s.diambil;
      s.diambil = true;
      return jawab(pertama ? NOTES.corrections : []);
    }
    return route.fulfill({ status: 404, body: "{}" });
  });
  return s;
};

const status = (page: Page, teks: string) =>
  expect(
    page.locator("[data-ngobrol] [role=status]", { hasText: teks }),
  ).toBeVisible({ timeout: 15_000 });
const tekan = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true }).last().click();

/** Sampai AI menyapa dan giliran pelajar. */
const mulai = async (
  page: Page,
  sapaan: string[],
  words: typeof IZIN_TULIS | null = IZIN_TULIS,
) => {
  await pasangMik(page);
  const google = await pasangGoogle(page, sapaan, UCAPAN);
  const server = await pasangServer(page, words);
  await openApp(page, "/ngobrol");
  await page.getByRole("button", { name: "Mulai ngobrol" }).last().click();
  await tekan(page, "Izinkan mikrofon");
  await status(page, "Giliranmu");
  await expect(page.getByText(SAPA)).toBeVisible();
  return { google, server };
};
const jawab = async (page: Page) => {
  await bersuara(page, 700);
  await expect(page.getByText(UCAPAN)).toBeVisible();
};

test("ngobrol, dijeda, dilanjutkan, diakhiri, lalu catatan dan riwayatnya", async ({
  page,
}) => {
  const { google, server } = await mulai(page, [SAPA, "Let’s go on!"]);
  await jawab(page);
  google.bicara("You wake up at six! That is early.");
  await expect(page.getByText("That is early.")).toBeVisible();
  await status(page, "Giliranmu");

  expect(server.dipanggil).not.toContain("/transcribe");

  await tekan(page, "Jeda");
  await status(page, "Dijeda");
  expect(server.transkrip).toEqual([
    { role: "ai", text: SAPA },
    { role: "user", text: UCAPAN },
    { role: "ai", text: "You wake up at six! That is early." },
  ]);
  await tekan(page, "Lanjut ngobrol");
  await expect(page.getByText("Let’s go on!")).toBeVisible();
  // Sesi baru: isi obrolannya ikut dikirim ke AI.
  expect(google.isyarat.at(-1)).toContain(`Learner: ${UCAPAN}`);

  await tekan(page, "Akhiri");
  await page
    .getByRole("alertdialog")
    .getByRole("button", { name: "Akhiri" })
    .click();
  await expect(page.getByText(NOTES.summary)).toBeVisible();
  await expect(page.getByText("I wake up at six.")).toBeVisible();

  await page
    .getByRole("button", { name: /^(Selesai|Ngobrol Live|Kembali)$/ })
    .last()
    .click();
  await page.getByRole("button", { name: /^Riwayat ngobrol/ }).click();
  await page.getByRole("button", { name: /1 koreksi/ }).click();
  await tekan(page, "Lihat transkrip (4 baris)");
  await expect(page.getByText(SAPA)).toBeVisible();

  // Koreksinya satu kali masuk Buku kesalahanku.
  await page.goto("/errors?bagian=punyaku");
  await expect(page.getByText("I wake up at six.")).toHaveCount(1);

  // Obrolannya dihapus, koreksinya tetap di buku.
  await page.goto("/ngobrol");
  await page.getByRole("button", { name: /^Riwayat ngobrol/ }).click();
  await page.getByRole("button", { name: /^Hapus obrolan/ }).click();
  await acceptConfirm(page, "Hapus");
  await expect(page.getByText("Belum ada obrolan.")).toBeVisible();
  await page.goto("/errors?bagian=punyaku");
  await expect(page.getByText("I wake up at six.")).toHaveCount(1);
  expect(server.dipanggil.filter((x) => x === "/end").length).toBeGreaterThan(
    0,
  );
});

test("sambungan putus: menyambung sendiri, obrolannya tidak hilang", async ({
  page,
}) => {
  const { google, server } = await mulai(page, [SAPA, "I am back!"]);
  await jawab(page);
  await google.putus();
  await expect(page.getByText("I am back!")).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText(UCAPAN)).toBeVisible();
  expect(google.sambungan()).toBe(2);
  expect(server.dipanggil).toContain("/resume");
  expect(google.isyarat.at(-1)).toContain("The connection dropped");
});

test("tanpa teks langsung, lalu halaman ditinggal: teksnya tetap sampai ke server", async ({
  page,
}) => {
  const { server } = await mulai(page, [SAPA], null);
  await jawab(page);
  expect(server.dipanggil).toContain("/transcribe");
  // Halamannya tidak benar-benar ditutup: page.route tidak melihat permintaan
  // `keepalive` dari halaman yang sudah pergi.
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await expect.poll(() => server.selesai).toBe(true);
  expect(server.transkrip.map((b) => b.text)).toEqual([SAPA, UCAPAN]);
});

test("obrolan panjang: yang bergulir teksnya, bukan halamannya", async ({
  page,
}) => {
  const { google } = await mulai(page, [SAPA]);
  const tinggi = () =>
    page.evaluate(() => document.documentElement.scrollHeight);
  const awal = await tinggi();
  for (let i = 1; i <= 12; i++) {
    google.bicara(`This is line number ${i}, and it tells you a little more.`);
    await expect(page.getByText(`line number ${i},`)).toBeVisible();
    await status(page, "Giliranmu");
  }
  expect(await tinggi()).toBe(awal);
});
