import {
  BELUM_DIBUKA,
  LEVEL_OPTIONS,
  MENU_OPTIONS,
  NON_TAB_MENUS,
} from "@/const/access.constant";
import { JATAH, type PAKET } from "@/const/kontak.constant";
import type { TokenFormValues } from "@/lib/types/admin.types";

/** What a paid package opens on a token: everything, for good. Basic leaves
 * out the AI menus (Tanya AI and Main peran). */
export const isiPaket = (jenis: keyof typeof PAKET) =>
  ({
    menus: MENU_OPTIONS.map((m) => m.id).filter(
      (id) =>
        !BELUM_DIBUKA.includes(id) &&
        (jenis === "premium" || !NON_TAB_MENUS.includes(id)),
    ),
    levels: LEVEL_OPTIONS.map((l) => l.id),
    expiresAt: null,
    ...(jenis === "premium" && {
      aiDailyLimit: JATAH.tanya,
      roleplayDailyLimit: JATAH.sesi,
    }),
  }) satisfies Partial<TokenFormValues>;
