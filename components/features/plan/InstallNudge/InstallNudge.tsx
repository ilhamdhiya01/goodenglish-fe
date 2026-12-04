"use client";

import classNames from "classnames";
import React, { useEffect, useState } from "react";
import { LuMonitorDown, LuSmartphone } from "react-icons/lu";

import Button from "@/components/ui/button";
import { today } from "@/lib/helpers/storage.helper";
import { useInstallOffer } from "@/lib/hooks/useInstallOffer";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import {
  nudgeDue,
  type NudgeState,
  readNudge,
  writeNudge,
} from "@/lib/install/install";

// Rencana's "Pasang GoodEnglish" card: from the second day this device opens
// Rencana, while it can still be installed; "Nanti saja" puts it off a week.
const InstallNudge = ({ className }: { className?: string }) => {
  const { way, offer } = useInstallOffer();
  const phone = useMediaQuery("(width < 43.75rem)");
  const [state, setState] = useState<NudgeState>(readNudge);
  const day = today();

  // The first day is remembered, not shown: the card waits a day.
  useEffect(() => {
    if (state.first === undefined) writeNudge({ ...state, first: day });
  }, [state, day]);

  if (!way || !nudgeDue(state, day)) return null;
  const later = () => {
    const s = { ...state, later: day };
    writeNudge(s);
    setState(s);
  };
  return (
    <div
      role="region"
      aria-label="Pasang GoodEnglish"
      className={classNames(
        "flex flex-col gap-3 rounded-[16px] border-2 border-line bg-surface p-3.5 flat:border",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-accent-tint text-accent-edge"
        >
          {phone ? <LuSmartphone size={20} /> : <LuMonitorDown size={20} />}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="font-extrabold text-ink">
            {phone
              ? "Pasang GoodEnglish di HP-mu"
              : "Pasang GoodEnglish sebagai aplikasi"}
          </span>
          <span className="text-[13px] leading-[18px] text-ink-2">
            {phone
              ? "Buka langsung dari layar utama, tanpa mengetik alamat lagi."
              : "Buka langsung dari desktop, di jendelanya sendiri."}
          </span>
        </div>
      </div>
      <div className="flex gap-2">
        <Button className="min-h-11 flex-1" onClick={later}>
          Nanti saja
        </Button>
        <button
          type="button"
          onClick={offer}
          className="min-h-11 flex-1 cursor-pointer rounded-[12px] border-2 border-accent bg-surface font-extrabold text-accent-edge focus-ring hover:bg-accent-tint"
        >
          {way === "ios" ? "Cara memasang" : "Pasang"}
        </button>
      </div>
    </div>
  );
};

export default InstallNudge;
