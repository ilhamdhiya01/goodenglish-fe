"use client";

import { usePathname } from "next/navigation";

import { useRencana } from "@/lib/rencana/useRencana";
import { useAccessStore } from "@/stores/useAccessStore";

/** Today's steps for the phone's "Hari ini" chip (TodayChip): null on
 * Rencana itself or without the Rencana menu. */
export const useTodayLine = () => {
  const pathname = usePathname();
  const hasPlan = useAccessStore((s) => s.session?.menus.includes("plan"));
  const { hari } = useRencana();

  if (!hasPlan || pathname === "/plan") return null;
  return { hari };
};
