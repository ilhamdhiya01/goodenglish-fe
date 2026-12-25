"use client";

import classNames from "classnames";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import type { IconType } from "react-icons";
import { LuCheck, LuFlame, LuSprout, LuTrophy, LuX } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import Button from "@/components/ui/button";
import Sheet from "@/components/ui/sheet";
import { type Sapaan as SapaanData, sapaan } from "@/lib/helpers/sapaan.helper";
import { leftToday } from "@/lib/helpers/srs.helper";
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
  berikutnya,
}: {
  T: number;
  dimuat: boolean;
  selesai: number;
  jumlah: number;
  berikutnya: string | null;
}) => {
  const days = usePlanStore((s) => s.plan.days);
  const [tutup, setTutup] = useState(closedOn);
  const s =
    dimuat && tutup !== T
      ? sapaan({
          days,
          today: T,
          jam: jamSekarang(),
          selesai,
          jumlah,
          berikutnya,
        })
      : null;
  const close = () => {
    try {
      localStorage.setItem(KEY, String(T));
    } catch {
      /* private mode: closed for this visit only */
    }
    setTutup(T);
  };
  /** Closed today: nothing else speaks in its place. */
  return { sapa: s, close, ditutup: tutup === T };
};

/** A speech bubble above the orbit, its tail pointing down at the orbit's
 * Gegi. Rencana shows at most one (Sapaan, else the install nudge). */
export const Balon = ({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    {...rest}
    className={classNames(
      "relative mx-auto flex max-w-[460px] animate-[gegi-in_200ms_var(--ease-lompat)] rounded-[14px] border-2 border-line bg-surface py-3 pl-4 text-[15px] leading-[22px] text-ink shadow-raised flat:border",
      className,
    )}
  >
    {children}
    <span
      aria-hidden
      className="absolute -bottom-[8px] left-1/2 size-3.5 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-line bg-surface flat:-bottom-[7px] flat:border-r flat:border-b"
    />
  </div>
);

/** The tinted square with a bubble's icon, before its words. */
export const Ikon = ({ children }: { children: React.ReactNode }) => (
  <span
    aria-hidden
    className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-accent-tint text-accent-edge"
  >
    {children}
  </span>
);

/** A bubble's words: a bold line, then a smaller one. */
export const Isi = ({ judul, teks }: { judul: string; teks: string }) => (
  <p className="m-0 flex min-w-0 flex-1 flex-col gap-0.5">
    <span className="font-extrabold text-ink">{judul}</span>{" "}
    <span className="text-[13px] leading-[18px] text-ink-2">{teks}</span>
  </p>
);

// One icon per greeting, all in the same tint. A broken streak gets a sprout
// (start again), never a broken or empty sign.
const IKON: Record<Exclude<SapaanData["jenis"], "balik">, IconType> = {
  tonggak: LuTrophy,
  selesai: LuCheck,
  sore: LuFlame,
  putus: LuSprout,
};

/** Day done and nothing special to say: the quiet bubble. */
export const HariBeres = () => (
  <Balon role="status" className="items-start gap-3 pr-4">
    <Ikon>
      <LuCheck size={20} />
    </Ikon>
    <Isi judul="Selesai untuk hari ini." teks="Sampai besok." />
  </Balon>
);

// Gegi's word above the orbit (the orbit's Gegi wears its mood), or, back
// after a long time, a sheet that points to Ulang. × closes it until
// tomorrow.
const Sapaan = ({ s, onClose }: { s: SapaanData; onClose: () => void }) => {
  const router = useRouter();
  const { dueKeys, doneToday } = useShellData();
  const due = leftToday(dueKeys.length, doneToday);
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
  const Gambar = IKON[s.jenis];
  return (
    <Balon role="status" className="items-start gap-3 pr-2">
      <Ikon>
        <Gambar size={20} />
      </Ikon>
      <Isi judul={s.judul} teks={s.teks} />
      <button
        type="button"
        aria-label="Tutup sampai besok"
        title="Tutup sampai besok"
        onClick={onClose}
        className="hit-44 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-2 focus-ring hover:bg-sunken"
      >
        <LuX aria-hidden size={16} />
      </button>
    </Balon>
  );
};

export default Sapaan;
