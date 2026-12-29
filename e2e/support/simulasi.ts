import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

import { expect } from "./fixtures";

// Dipakai bersama e2e/simulasi.spec.ts (ITP) dan e2e/simulasi-toeic.spec.ts.

export const simpanan = (page: Page, kunci: string) =>
  page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), kunci);

export const tombol = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name, exact: true });

export const judul = (page: Page, name: string | RegExp) =>
  page.getByRole("heading", { name, exact: true });

export const banner = (page: Page) =>
  page.getByRole("region", { name: "Ujian yang belum selesai" });

export const pilih = (page: Page, no: number, teks: string) =>
  page
    .getByRole("group", { name: `Question ${no}`, exact: true })
    .getByRole("button", { name: teks, exact: true });

export const next = (page: Page) => tombol(page, "Next").click();

/** Sisa waktu di layar ujian, dalam detik. */
export const sisa = async (page: Page) => {
  const [m, s] = (
    await page.getByRole("timer", { name: "Time left" }).innerText()
  )
    .trim()
    .split(":")
    .map(Number);
  return m * 60 + s;
};

/** Tidak ada yang bisa (atau terpotong karena) digeser menyamping. Daftar
 * nomor di desktop dan kotak tabel memang digulir, jadi dikecualikan. */
export const tanpaGeser = async (page: Page, layar: string) => {
  const lebar = await page.evaluate(() => {
    const salah: string[] = [];
    const d = document.documentElement;
    if (d.scrollWidth > window.innerWidth)
      salah.push(`halaman ${d.scrollWidth} > ${window.innerWidth}`);
    for (const el of document.querySelectorAll<HTMLElement>("body *")) {
      if (
        el.clientWidth <= 1 ||
        el.getAttribute("role") === "toolbar" ||
        el.querySelector(":scope > table")
      )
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

export const tanpaPelanggaran = async (page: Page, layar: string) => {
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

export const mulaiPerBagian = async (
  page: Page,
  set: number,
  bagian: string,
) => {
  await tombol(page, new RegExp(`^Set ${set}`)).click();
  await tombol(page, /^Per bagian/).click();
  await page
    .getByRole("group", { name: "Bagian yang dikerjakan" })
    .getByRole("button", { name: new RegExp(`^${bagian}`) })
    .click();
  const nama = bagian.split(" ")[0];
  await tombol(page, new RegExp(`^(Mulai|Ulangi) ${nama}$`)).click();
};

/** Pindah ke halaman tanpa aplikasi, supaya ujian di browser bisa diubah.
 * Salinan ujian yang belum terkirim dibuang: isinya masih yang lama, dan akan
 * mengembalikan yang diubah. */
export const keluarAplikasi = async (page: Page) => {
  await page.goto("/dev/ui");
  await page.evaluate(() => {
    const k = "ge-progress-outbox-v1";
    const antre = JSON.parse(localStorage.getItem(k) ?? "null");
    if (!antre) return;
    delete antre.items.simulasi_ujian;
    localStorage.setItem(k, JSON.stringify(antre));
  });
};

/** Ubah penyimpanan dari halaman lain di asal yang sama, saat menu Simulasi
 * tidak berjalan: ujian dimundurkan `ms`, seperti selama itu ditinggal. */
export const mundurkan = async (page: Page, ms: number, kunci: string) => {
  await keluarAplikasi(page);
  await page.evaluate(
    ([k, n]) => {
      const u = JSON.parse(localStorage.getItem(k as string)!);
      for (const c of Object.values<Record<string, number | null>>(u.bagian))
        if (c.ditutup === null)
          for (const f of ["mulai", "selesai", "terlihat"])
            c[f] = c[f]! - (n as number);
      localStorage.setItem(k as string, JSON.stringify(u));
    },
    [kunci, ms],
  );
};

export const rekamAudio = (page: Page) =>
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
export const audioBerjalan = (page: Page) =>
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
