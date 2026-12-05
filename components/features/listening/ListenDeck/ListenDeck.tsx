import classNames from "classnames";
import React from "react";

import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import PlayPulse from "@/components/ui/play-pulse";
import SectionLabel from "@/components/ui/section-label";

interface ListenDeckProps {
  /** "Tahap 1 · kalimat 3/10". */
  label: React.ReactNode;
  /** Right of the label ("Selesai"). */
  count?: React.ReactNode;
  /** "Ganti tahap": back to the stages. */
  onChangeStage?: () => void;
  /** Left: the voice ball and its buttons (or the score). */
  stage: React.ReactNode;
  /** Right: where the answer goes. None: the left part alone, centered. */
  sheet?: React.ReactNode;
  sheetClassName?: string;
  /** Under both. */
  foot?: React.ReactNode;
}

// A running set on wider screens (mock Menyimak): one panel, the voice on
// the left and the answer sheet on the right; stacked on tablets.
const ListenDeck = ({
  label,
  count,
  onChangeStage,
  stage,
  sheet,
  sheetClassName,
  foot,
}: ListenDeckProps) => (
  <Card data-listen-running pad="lg" className="gap-4 rounded-[26px]">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <SectionLabel tone="green">{label}</SectionLabel>
      <span className="flex items-center gap-3">
        {count && (
          <span className="text-[13px] font-bold text-ink-2 tabular-nums">
            {count}
          </span>
        )}
        {onChangeStage && (
          <Button size="sm" onClick={onChangeStage}>
            Ganti tahap
          </Button>
        )}
      </span>
    </div>
    <div
      className={classNames("grid gap-5", sheet != null && "lg:grid-cols-2")}
    >
      <div
        className={classNames(
          "flex flex-col items-center justify-center gap-2",
          sheet != null ? "min-h-[260px] py-4 lg:min-h-[340px]" : "py-8",
        )}
      >
        {stage}
      </div>
      {sheet != null && (
        <div
          className={classNames(
            "flex flex-col gap-3.5 rounded-[18px] bg-sunken p-[18px] lg:min-h-[340px]",
            sheetClassName,
          )}
        >
          {sheet}
        </div>
      )}
    </div>
    {foot && <div className="flex flex-col gap-3">{foot}</div>}
  </Card>
);

interface VoiceStageProps {
  playing: boolean;
  preparing?: boolean;
  /** The ball's name ("Putar", "Putar lagi"). */
  label: string;
  onPlay: () => void;
  /** Line under the ball when nothing plays. */
  status: React.ReactNode;
  /** The buttons under it. */
  children: React.ReactNode;
}

/** Left of the panel: the voice ball, what it is doing, and its buttons. */
export const VoiceStage = ({
  playing,
  preparing,
  label,
  onPlay,
  status,
  children,
}: VoiceStageProps) => (
  <>
    <span className="flex size-[140px] items-center justify-center">
      <PlayPulse
        playing={playing}
        preparing={preparing}
        label={label}
        onClick={onPlay}
        size={96}
      />
    </span>
    <span className="min-h-5 text-center text-[13px] font-bold text-ink-2">
      {playing ? "Sedang diputar" : preparing ? "Menyiapkan suara" : status}
    </span>
    <div className="mt-2 flex flex-wrap justify-center gap-2.5">{children}</div>
  </>
);

export default ListenDeck;
