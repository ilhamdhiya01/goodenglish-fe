import {
  BELUM_DIBUKA,
  LEVEL_OPTIONS,
  MENU_OPTIONS,
  NON_TAB_MENUS,
} from "@/const/access.constant";
import { JATAH, type PAKET } from "@/const/kontak.constant";
import type { TokenFormValues } from "@/lib/types/admin.types";
import type { MenuId } from "@/lib/types/session.types";

/** What a paid package opens on a token: everything, for good. Basic leaves
 * out the AI menus (Tanya AI and Main peran). A menu that only the admin hands
 * out (`BELUM_DIBUKA`) is in no package, and stays when it is in `punya`. */
export const isiPaket = (
  jenis: keyof typeof PAKET,
  punya: readonly MenuId[] = [],
) =>
  ({
    menus: MENU_OPTIONS.map((m) => m.id).filter(
      (id) =>
        (!BELUM_DIBUKA.includes(id) || punya.includes(id)) &&
        (jenis === "premium" || !NON_TAB_MENUS.includes(id)),
    ),
    levels: LEVEL_OPTIONS.map((l) => l.id),
    expiresAt: null,
    ...(jenis === "premium" && {
      aiDailyLimit: JATAH.tanya,
      roleplayDailyLimit: JATAH.sesi,
    }),
  }) satisfies Partial<TokenFormValues>;

const sama = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((x) => b.includes(x));

/** The form now holds exactly what this package fills in. */
export const cocokPaket = (jenis: keyof typeof PAKET, v: TokenFormValues) => {
  const { menus, levels, ...lain } = isiPaket(jenis, v.menus);
  return (
    sama(menus, v.menus) &&
    sama(levels, v.levels) &&
    Object.entries(lain).every(([k, x]) => v[k as keyof typeof lain] === x)
  );
};
