"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

import { useRencana } from "@/lib/rencana/useRencana";
import { useAccessStore } from "@/stores/useAccessStore";

// Hidden for the rest of the day (this device only).
const HIDDEN_KEY = "ge-today-line-hidden";

const readHidden = () => {
  try {
    return localStorage.getItem(HIDDEN_KEY);
  } catch {
    return null;
  }
};

/** Today's steps for the "Hari ini" line (TodayBar) and chip (TodayChip):
 * null on Rencana itself, without the Rencana menu, or once hidden today. */
export const useTodayLine = () => {
  const pathname = usePathname();
  const hasPlan = useAccessStore((s) => s.session?.menus.includes("plan"));
  const { T, hari } = useRencana();
  const [hiddenDay, setHiddenDay] = useState(readHidden);

  if (!hasPlan || pathname === "/plan" || hiddenDay === String(T)) return null;
  const next = hari.berikutnya;
  return {
    hari,
    next,
    // Steps done on the Rencana page itself (e.g. "Pakai" sentences).
    href: next?.tautan.startsWith("#") ? `/plan${next.tautan}` : next?.tautan,
    hide: () => {
      try {
        localStorage.setItem(HIDDEN_KEY, String(T));
      } catch {
        /* private mode — hide for this visit only */
      }
      setHiddenDay(String(T));
    },
  };
};
