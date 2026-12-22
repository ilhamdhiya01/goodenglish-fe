import classNames from "classnames";
import React from "react";

import Gegi from "@/components/brand/Gegi";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import { PASS_RATE } from "@/lib/helpers/listening.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

import ListenDeck from "../ListenDeck";

interface SetResultProps {
  /** Answers right. */
  score: number;
  total: number;
  /** e.g. "12 dari 20 benar". */
  detail?: string;
  onAgain: () => void;
  title: string;
  children?: React.ReactNode;
}

// End of a set: the accuracy, what was played, and "Set baru".
const SetResult = ({
  score,
  total,
  detail,
  onAgain,
  title,
  children,
}: SetResultProps) => {
  const rate = total ? score / total : 0;
  const pct = Math.round(rate * 100);
  const phone = useMediaQuery("(width < 43.75rem)");
  const note =
    rate >= PASS_RATE
      ? "Bagus, telingamu sudah menangkap sebagian besar."
      : "Belum 80%. Ulangi satu set lagi; soalnya akan berbeda.";
  const gegi = <Gegi mood={rate >= PASS_RATE ? "bangga" : "biasa"} size={96} />;

  if (phone)
    return (
      <div data-listen-running className="flex flex-col gap-4">
        <span className="text-[13px] font-extrabold text-ink-2">{title}</span>
        <div
          role="status"
          className="flex flex-col items-center gap-0.5 py-3 text-center"
        >
          {gegi}
          <span className="text-[28px] leading-9 font-extrabold text-ink tabular-nums">
            Akurasi {pct}%
          </span>
          {detail && <span className="font-bold text-ink-2">{detail}</span>}
        </div>
        <span className="text-sm leading-5 text-ink-2">{note}</span>
        {children}
        <ActionBar>
          <Button variant="green" size="lg" onClick={onAgain}>
            Set baru
          </Button>
        </ActionBar>
      </div>
    );

  // Wider screens: the score on the left with the button under it, what was
  // played on the right.
  return (
    <ListenDeck
      label={title}
      count="Selesai"
      stage={
        <div
          role="status"
          className="flex flex-col items-center gap-2 text-center"
        >
          {gegi}
          <span className="flex flex-col items-center">
            <span className="text-[13px] font-bold text-ink-2">Akurasi </span>
            <span
              className={classNames(
                "text-[64px] leading-none font-black tracking-tight tabular-nums",
                rate >= PASS_RATE ? "text-ok" : "text-ink",
              )}
            >
              {pct}%
            </span>
          </span>
          {detail && (
            <span className="text-sm font-semibold text-ink-2">{detail}</span>
          )}
          <span className="max-w-[320px] text-sm leading-5 text-ink-2">
            {note}
          </span>
          <div className="mt-2 flex flex-wrap justify-center gap-2.5">
            <Button variant="green" onClick={onAgain}>
              Set baru
            </Button>
          </div>
        </div>
      }
      sheet={children}
    />
  );
};

export default SetResult;
