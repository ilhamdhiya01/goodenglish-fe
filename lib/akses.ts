import type { MenuId, RoleId } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";

// Cookie `akses` dari BE (auth.controller.ts): apa yang boleh dibuka token ini.
// Dibaca proxy.ts supaya halaman yang tidak boleh dibuka tidak sempat tampil.
// Bukan pengaman data: BE tetap memeriksa databasenya di tiap permintaan.
export interface Akses {
  role: RoleId;
  menus: MenuId[];
  /** Akhir masa coba gratis; `null` = bukan token coba. */
  trialEnd: string | null;
}

/** Menu yang punya halaman (sama dengan `NAV`, tanpa ikonnya). */
export const MENU_BERHALAMAN: readonly MenuId[] = [
  "plan",
  "review",
  "vocab",
  "reading",
  "listening",
  "grammar",
  "scenario",
  "simulasi",
  "pronunciation",
  "errors",
  "cheatsheet",
  "progress",
];

/** `null` = belum ada atau rusak; AppShell yang memeriksanya setelah dimuat. */
export const bacaAkses = (isi: string | undefined): Akses | null => {
  try {
    const a = JSON.parse(isi ?? "") as Akses;
    return Array.isArray(a.menus) ? a : null;
  } catch {
    return null;
  }
};

/** Halaman pengganti kalau `path` tidak boleh dibuka, atau `null`. */
export const alihkan = (
  akses: Akses,
  path: string,
  kini: number,
): string | null => {
  const bagian = path.split("/")[1];
  if (path === ROUTES.ACCESS) return null;
  if (akses.trialEnd && Date.parse(akses.trialEnd) <= kini)
    return bagian === "coba" ? null : ROUTES.COBA;

  const awal = akses.menus.find((m) => MENU_BERHALAMAN.includes(m));
  const beranda = awal ? `/${awal}` : ROUTES.PLAN;
  if (path === ROUTES.ROOT) return beranda;
  if (bagian === "admin") return akses.role === "admin" ? null : beranda;
  const terkunci =
    MENU_BERHALAMAN.includes(bagian as MenuId) &&
    !akses.menus.includes(bagian as MenuId);
  // Tanpa satu pun halaman tidak ada tujuan lain.
  return terkunci && awal ? beranda : null;
};
