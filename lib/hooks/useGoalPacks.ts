import { useEffect, useSyncExternalStore } from "react";

import {
  goalPacksVersion,
  loadGoalPacks,
  onGoalPacksLoaded,
} from "@/lib/content";

// Paket kata tujuan belajar ada di chunk terpisah per level × tujuan. Hook ini
// memuat paket tujuan yang diminta (bila ada) dan mengembalikan nomor versi
// yang naik tiap kali paket datang: pakai sebagai dependensi memo level data.
export const useGoalPacks = (tujuan?: string): number => {
  useEffect(() => {
    if (tujuan) loadGoalPacks(tujuan).catch(() => {});
  }, [tujuan]);
  return useSyncExternalStore(
    onGoalPacksLoaded,
    goalPacksVersion,
    goalPacksVersion,
  );
};
