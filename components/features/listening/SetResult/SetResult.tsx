import classNames from "classnames";
import React from "react";

import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import FocusHeader from "@/components/ui/focus-header";
import { PASS_RATE } from "@/lib/helpers/listening.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

import ListenDeck from "../ListenDeck";

interface SetResultProps {
  /** Accuracy units: words right (Dikte) or answers right. */
  score: number;
  total: number;
  /** e.g. "8 dari 10 kalimat sempurna". */
  detail?: string;
  stage: number;
  /** The next stage was just opened by this set. */
  unlocked: boolean;
  onAgain: () => void;
  onNext?: () => void;
  /** Phone: the screen's back (to the stages). */
  onBack: () => void;
  /** Phone header; "Hasil set · tahap n" by default. */
  title?: string;
  children?: React.ReactNode;
}

// End of a set. Phones: a focus screen of its own (unchanged); wider
// screens: the practice panel.
const SetResult = ({
  score,
  total,
  detail,
  stage,
  unlocked,
  onAgain,
  onNext,
  onBack,
  title,
  children,
}: SetResultProps) => {
  const rate = total ? score / total : 0;
  const pct = Math.round(rate * 100);
  const phone = useMediaQuery("(width < 43.75rem)");
  const note = unlocked
    ? `Tahap ${stage + 1} sekarang terbuka. Lanjut kalau sudah siap.`
    : rate >= PASS_RATE
      ? "Bagus, telingamu sudah menangkap sebagian besar."
      : "Belum 80%. Ulangi satu set lagi; soalnya akan berbeda.";

  if (phone)
    return (
      <div data-listen-running className="flex flex-col gap-4">
        <FocusHeader
          title={title ?? `Hasil set · tahap ${stage}`}
          onBack={onBack}
          className="max-md:mb-0.5"
        />
        <div
          role="status"
          className="flex flex-col items-center gap-0.5 py-3 text-center"
        >
          <span className="text-[28px] leading-9 font-extrabold text-ink tabular-nums">
            Akurasi {pct}%
          </span>
          {detail && <span className="font-bold text-ink-2">{detail}</span>}
        </div>
        {unlocked ? (
          <div className="flex flex-col gap-0.5 rounded-lg bg-ok-bg px-3.5 py-3">
            <span className="font-extrabold text-ok">
              Tahap {stage + 1} terbuka
            </span>
            <span className="text-sm leading-5 text-ink">
              Akurasimu ≥ 80% di tahap ini. Lanjut kalau sudah siap.
            </span>
          </div>
        ) : (
          <span className="text-sm leading-5 text-ink-2">{note}</span>
        )}
        {children}
        <ActionBar>
          {onNext ? (
            <div className="flex gap-2">
              <Button size="lg" className="flex-1" onClick={onAgain}>
                Set baru
              </Button>
              <Button
                variant="green"
                size="lg"
                className="flex-1"
                onClick={onNext}
              >
                Lanjut ke tahap {stage + 1}
              </Button>
            </div>
          ) : (
            <Button variant="green" size="lg" onClick={onAgain}>
              Set baru
            </Button>
          )}
        </ActionBar>
      </div>
    );

  // Wider screens (mock Menyimak): the score on the left with the buttons
  // under it, what was played on the right.
  return (
    <ListenDeck
      label={title ?? `Hasil set · tahap ${stage}`}
      count="Selesai"
      onChangeStage={onBack}
      stage={
        <div
          role="status"
          className="flex flex-col items-center gap-2 text-center"
        >
          {/* Nothing listed on the right (Dengar & jawab): the tag goes on
              top and the result stands alone in the middle. */}
          {unlocked && !children && <OpenedTag stage={stage} />}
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
          {/* When a stage opens, the tag on the right says it (as on phones). */}
          {!unlocked && (
            <span className="max-w-[320px] text-sm leading-5 text-ink-2">
              {note}
            </span>
          )}
          <div className="mt-2 flex flex-wrap justify-center gap-2.5">
            <Button variant={onNext ? "outline" : "green"} onClick={onAgain}>
              Set baru
            </Button>
            {onNext && (
              <Button variant="green" onClick={onNext}>
                Lanjut ke tahap {stage + 1}
              </Button>
            )}
          </div>
        </div>
      }
      sheet={
        children ? (
          <>
            {unlocked && <OpenedTag stage={stage} className="self-start" />}
            {children}
          </>
        ) : undefined
      }
    />
  );
};

const OpenedTag = ({
  stage,
  className,
}: {
  stage: number;
  className?: string;
}) => (
  <span
    className={classNames(
      "rounded-full bg-ok-bg px-3 py-1 text-[13px] font-extrabold text-ok",
      className,
    )}
  >
    Tahap {stage + 1} terbuka
  </span>
);

export default SetResult;
