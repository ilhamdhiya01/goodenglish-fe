import type { MenuId, RoleId, SessionData } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";

// Satu-satunya aturan halaman mana yang boleh dibuka token ini. Dipakai
// proxy.ts sebelum halaman dikirim, dan useJagaHalaman untuk yang berubah
// selagi aplikasi terbuka. Bukan pengaman data: BE memeriksa databasenya di
// tiap permintaan.
export interface Akses {
  role: RoleId;
  menus: MenuId[];
  /** `null` = bukan token coba gratis. */
  coba: "jalan" | "habis" | null;
}

/** Menu yang punya halaman (sama dengan `NAV`, tanpa ikonnya). */
export const MENU_BERHALAMAN: readonly MenuId[] = [
  "plan",
  "review",
  "vocab",
  "reading",
  "listening",
  "grammar",
  "ngobrol",
  "scenario",
  "simulasi",
  "pronunciation",
  "errors",
  "cheatsheet",
  "progress",
];

/** Boleh dibuka siapa saja, juga yang masa cobanya habis. */
const UNTUK_SEMUA: string[] = [ROUTES.ACCESS, ROUTES.PRIVASI, ROUTES.TES_LEVEL];

/** Isi cookie `akses` dari BE (auth.controller.ts), atau `null` kalau belum
 * ada (masuk sebelum BE mengirimnya) atau rusak. */
export const aksesDariCookie = (
  isi: string | undefined,
  kini: number,
): Akses | null => {
  try {
    const { role, menus, trialEnd } = JSON.parse(isi ?? "") as {
      role: RoleId;
      menus: MenuId[];
      trialEnd: string | null;
    };
    if (!Array.isArray(menus)) return null;
    const habis = !!trialEnd && Date.parse(trialEnd) <= kini;
    return { role, menus, coba: habis ? "habis" : trialEnd ? "jalan" : null };
  } catch {
    return null;
  }
};

export const aksesDariSesi = (s: SessionData): Akses => ({
  role: s.role,
  menus: s.menus,
  coba: s.trial ? (s.trial.ended ? "habis" : "jalan") : null,
});

/** Halaman pengganti kalau `path` tidak boleh dibuka, atau `null`. */
export const alihkan = (akses: Akses, path: string): string | null => {
  const [, menu, sub] = path.split("/");
  const punya = (m: string) => akses.menus.includes(m as MenuId);
  if (UNTUK_SEMUA.includes(path)) return null;
  if (akses.coba === "habis") return path === ROUTES.COBA ? null : ROUTES.COBA;

  const awal = akses.menus.find((m) => MENU_BERHALAMAN.includes(m));
  const beranda = awal ? `/${awal}` : ROUTES.ACCESS;
  if (path === ROUTES.ROOT) return beranda;
  if (menu === "coba") return akses.coba ? null : beranda;
  if (menu === "admin") return akses.role === "admin" ? null : beranda;
  if (MENU_BERHALAMAN.includes(menu as MenuId) && !punya(menu)) return beranda;
  // Riwayatnya tetap bisa dibaca tanpa menu Main peran.
  if (menu === "scenario" && sub === "roleplay" && !punya("roleplay"))
    return ROUTES.SCENARIO;
  return null;
};
