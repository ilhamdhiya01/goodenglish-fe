import { useState } from "react";

import { useInstallOffer } from "@/lib/hooks/useInstallOffer";
import {
  bisaPush,
  daftarPengingat,
  lepasPengingat,
} from "@/lib/pengingat/pengingat";
import { toast } from "@/lib/toast";
import { useAccessStore } from "@/stores/useAccessStore";
import { usePengingatStore } from "@/stores/usePengingatStore";

/** none: not possible here; install: iPhone / iPad, only once installed;
 * blocked: the learner refused notifications in the browser. */
export type PengingatStatus = "none" | "install" | "blocked" | "ready";

/** "Pengingat belajar" on this device: its hour (null = off) and the change
 * (true when it was saved). */
export const usePengingat = () => {
  const pushKey = useAccessStore((s) => s.session?.pushKey);
  const tokenId = useAccessStore((s) => s.session?.tokenId);
  const { way } = useInstallOffer();
  const saved = usePengingatStore((s) => s.saved);
  const [busy, setBusy] = useState(false);

  let status: PengingatStatus = "none";
  if (pushKey && tokenId) {
    if (bisaPush())
      status = Notification.permission === "denied" ? "blocked" : "ready";
    else if (way === "ios") status = "install";
  }
  const jam =
    status === "ready" &&
    Notification.permission === "granted" &&
    saved.tokenId === tokenId
      ? (saved.jam ?? null)
      : null;

  const pilih = async (next: number | null): Promise<boolean> => {
    setBusy(true);
    try {
      if (next === null) await lepasPengingat();
      else {
        // First, right after the tap: Safari only asks then.
        if ((await Notification.requestPermission()) !== "granted")
          return false;
        await daftarPengingat(pushKey!, next);
      }
      const { saved: now, simpan } = usePengingatStore.getState();
      simpan({ ...now, tokenId, jam: next ?? undefined });
      return true;
    } catch {
      toast.error("Pengingat belum bisa diatur. Coba lagi.");
      return false;
    } finally {
      setBusy(false);
    }
  };

  return { status, jam, busy, pilih };
};
