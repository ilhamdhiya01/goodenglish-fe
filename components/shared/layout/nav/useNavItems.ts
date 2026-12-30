import { usePathname } from "next/navigation";

import {
  BOTTOM_NAV_PINNED,
  BOTTOM_NAV_SLOTS,
  isActivePath,
  NAV,
  NAV_GROUP_LABEL,
  type NavGroup,
} from "@/const/nav.constant";
import { leftToday } from "@/lib/helpers/srs.helper";
import { useDueMistakeCount, useShellData } from "@/lib/hooks/useShellData";
import type { MenuId } from "@/lib/types/session.types";
import { useAccessStore } from "@/stores/useAccessStore";

/** These menus as entries of the navigation, `due` on "Ulang". */
export const navItemsOf = (menus: MenuId[], pathname: string, due = 0) => {
  const items = NAV.filter((n) => menus.includes(n.id)).map((n) => ({
    ...n,
    active: isActivePath(pathname, n.path),
    badge: n.id === "review" ? due : 0,
  }));
  const fitsBottom = items.length <= BOTTOM_NAV_SLOTS;
  const bottom = items.slice(0, BOTTOM_NAV_SLOTS);
  const pinned = items.find((n) => n.id === BOTTOM_NAV_PINNED);
  if (pinned && !bottom.includes(pinned)) bottom[bottom.length - 1] = pinned;
  const more = items.filter((n) => !bottom.includes(n));

  return { items, bottom, more, fitsBottom };
};

// The menus this token may open, which one is active, and the "Ulang" badge
// (word and mistake cards left for today). On a phone four go in the bottom nav
// (the first ones, Ngobrol Live in the last slot) and the rest in "Lainnya" —
// unless there are four or fewer, then all fit.
export const useNavItems = () => {
  const pathname = usePathname();
  const menus = useAccessStore((s) => s.session?.menus);
  const { dueKeys, doneToday } = useShellData();
  const dueMistakeCount = useDueMistakeCount();
  const due = leftToday(dueKeys.length + dueMistakeCount, doneToday);
  return navItemsOf(menus ?? [], pathname, due);
};

export type NavEntry = ReturnType<typeof navItemsOf>["items"][number];

/** Runs of menus in the same group, in order. A group whose menus this
 * token can't open simply doesn't appear. */
export const byGroup = <T extends { group: NavGroup }>(items: T[]) =>
  items.reduce<{ group: NavGroup; label: string | null; items: T[] }[]>(
    (runs, it) => {
      const last = runs[runs.length - 1];
      if (last?.group === it.group) last.items.push(it);
      else
        runs.push({
          group: it.group,
          label: NAV_GROUP_LABEL[it.group],
          items: [it],
        });
      return runs;
    },
    [],
  );
