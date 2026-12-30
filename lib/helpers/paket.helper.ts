import { LEVEL_OPTIONS, MENU_AI, MENU_OPTIONS } from "@/const/access.constant";
import { JATAH, type PAKET } from "@/const/kontak.constant";
import type { TokenFormValues } from "@/lib/types/admin.types";

/** What a paid package opens on a token: everything, for good. Basic leaves
 * out the AI menus (`MENU_AI`). */
export const isiPaket = (jenis: keyof typeof PAKET) =>
  ({
    menus: MENU_OPTIONS.map((m) => m.id).filter(
      (id) => jenis === "premium" || !MENU_AI.includes(id),
    ),
    levels: LEVEL_OPTIONS.map((l) => l.id),
    expiresAt: null,
    ...(jenis === "premium" && {
      aiDailyLimit: JATAH.tanya,
      roleplayDailyLimit: JATAH.sesi,
      ngobrolWeeklyLimit: JATAH.ngobrol,
    }),
  }) satisfies Partial<TokenFormValues>;

const sama = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((x) => b.includes(x));

/** The form now holds exactly what this package fills in. */
export const cocokPaket = (jenis: keyof typeof PAKET, v: TokenFormValues) => {
  const { menus, levels, ...lain } = isiPaket(jenis);
  return (
    sama(menus, v.menus) &&
    sama(levels, v.levels) &&
    Object.entries(lain).every(([k, x]) => v[k as keyof typeof lain] === x)
  );
};
