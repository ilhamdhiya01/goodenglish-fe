import { useMemo, useSyncExternalStore } from "react";

import type { MenuId } from "@/lib/types/session.types";

// The menus of the last visit on this device, so the app can show them while
// it is still loading. Only for show: what may be opened is the session's.
const KEY = "ge-menu-v1";

export const saveMenus = (menus: MenuId[]) => {
  try {
    localStorage.setItem(KEY, menus.join());
  } catch {
    /* private mode */
  }
};

export const clearMenus = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* private mode */
  }
};

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};
const never = () => () => {};

/** `null` = none saved; `undefined` = not known yet (server render). */
export const useSavedMenus = () => {
  const raw = useSyncExternalStore(never, read, () => undefined);
  return useMemo(
    () => (raw === undefined ? raw : raw ? (raw.split(",") as MenuId[]) : null),
    [raw],
  );
};
