"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { LuX } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import Button from "@/components/ui/button";
import Sheet from "@/components/ui/sheet";
import { type Sapaan as SapaanData, sapaan } from "@/lib/helpers/sapaan.helper";
import { currentTimeZone } from "@/lib/helpers/storage.helper";
import { useShellData } from "@/lib/hooks/useShellData";
import { ROUTES } from "@/routes";
import { usePlanStore } from "@/stores/usePlanStore";

// The day Gegi's word was closed: nothing more until tomorrow (this device).
const KEY = "ge-sapaan-tutup";
const closedOn = () => {
  try {
    return Number(localStorage.getItem(KEY)) || null;
  } catch {
    return null;
  }
};
const jamSekarang = () =>
  Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: currentTimeZone(),
      hour: "numeric",
      hourCycle: "h23",
    }).format(Date.now()),
  );

/** What Gegi says on Rencana today (null: nothing, or closed today). Waits
 * for the activity log, so a stale day never greets wrongly. */
export const useSapaan = ({
  T,
  dimuat,
  selesai,
  jumlah,
}: {
  T: number;
  dimuat: boolean;
  selesai: number;
  jumlah: number;
}) => {
  const days = usePlanStore((s) => s.plan.days);
  const [tutup, setTutup] = useState(closedOn);
  const s =
    dimuat && tutup !== T
      ? sapaan({ days, today: T, jam: jamSekarang(), selesai, jumlah })
      : null;
  const close = () => {
    try {
      localStorage.setItem(KEY, String(T));
    } catch {
      /* private mode: closed for this visit only */
    }
    setTutup(T);
  };
  return { sapa: s, close };
};

// Gegi's word above the orbit (the orbit's Gegi wears its mood), or, back
// after a long time, a sheet that points to Ulang. × closes it until
// tomorrow.
const Sapaan = ({ s, onClose }: { s: SapaanData; onClose: () => void }) => {
  const router = useRouter();
  const due = useShellData().dueKeys.length;
  if (s.jenis === "balik")
    return (
      <Sheet label="Lama nggak ketemu!" onClose={onClose}>
        <div className="flex flex-col items-center gap-3 px-5 pb-2 text-center">
          <Gegi mood="sedih" size={96} />
          <p className="m-0 text-[15px] leading-[22px] text-ink">
            Sudah {s.hari} hari kamu nggak mampir.
            {due > 0 && ` Ada ${due} kartu yang menunggu di Ulang.`}
          </p>
          <div className="flex w-full flex-col gap-2">
            <Button
              variant="accent"
              size="lg"
              onClick={() => {
                onClose();
                router.push(ROUTES.REVIEW);
              }}
            >
              Mulai Ulang
            </Button>
            <Button size="lg" onClick={onClose}>
              Lihat rencana dulu
            </Button>
          </div>
        </div>
      </Sheet>
    );
  return (
    <div
      role="status"
      className="relative mx-auto flex max-w-[460px] animate-[gegi-in_200ms_var(--ease-lompat)] items-start gap-2 rounded-[14px] border border-line bg-surface py-3 pr-2 pl-4 text-[15px] leading-[22px] text-ink"
    >
      <p className="m-0 flex-1">{s.teks}</p>
      <button
        type="button"
        aria-label="Tutup sampai besok"
        title="Tutup sampai besok"
        onClick={onClose}
        className="hit-44 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-2 focus-ring hover:bg-sunken"
      >
        <LuX aria-hidden size={16} />
      </button>
      {/* The tail points down at the orbit's Gegi. */}
      <span
        aria-hidden
        className="absolute -bottom-[7px] left-1/2 size-3 -translate-x-1/2 rotate-45 border-r border-b border-line bg-surface"
      />
    </div>
  );
};

export default Sapaan;
