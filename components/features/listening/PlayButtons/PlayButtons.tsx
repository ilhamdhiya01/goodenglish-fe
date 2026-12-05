"use client";

import classNames from "classnames";
import React, { useId } from "react";
import { LuPause, LuPlay, LuSnail } from "react-icons/lu";

import Button from "@/components/ui/button";
import { stopSpeaking } from "@/lib/helpers/speech.helper";
import { useVoicePhase } from "@/lib/hooks/useSpeaking";

// The PlayToggle pressed last: only that one shows what the voice is doing
// (a speaker elsewhere on the page must not turn these into "Jeda").
let owner = "";

interface PlayToggleProps {
  /** Starts the sound. */
  onPlay: () => void;
  /** "Putar", "Putar lagi", "Pelan". */
  label: string;
  /** The slow button: a snail instead of the play triangle. */
  slow?: boolean;
  variant?: React.ComponentProps<typeof Button>["variant"];
  disabled?: boolean;
  className?: string;
}

/** A labelled play button. While the sound it started plays it is "Jeda"
 * (pause icon) and pressing it stops; while that sound is prepared it keeps
 * its label and only its icon fades and blinks (the text stays readable). */
export const PlayToggle = ({
  onPlay,
  label,
  slow,
  variant,
  disabled,
  className,
}: PlayToggleProps) => {
  const id = useId();
  const phase = useVoicePhase();
  const mine = owner === id ? phase : null;
  const playing = mine === "playing";
  const Icon = playing ? LuPause : slow ? LuSnail : LuPlay;
  return (
    <Button
      variant={variant}
      disabled={disabled}
      aria-busy={mine === "preparing" || undefined}
      onClick={() => {
        if (playing) return stopSpeaking();
        owner = id;
        onPlay();
      }}
      className={className}
    >
      {/* Only the icon fades: the label keeps its contrast. */}
      <Icon
        aria-hidden
        size={16}
        className={classNames(
          mine === "preparing" &&
            "animate-[speak-prep_1s_ease-in-out_infinite]",
        )}
      />
      {playing ? "Jeda" : label}
    </Button>
  );
};

interface PlayButtonsProps {
  onPlay: () => void;
  onSlow: () => void;
  /** Plays so far (0 = not played yet). */
  plays: number;
  disabled?: boolean;
}

// "Putar" (and "Putar lagi" after the first time) plus "Pelan".
const PlayButtons = ({ onPlay, onSlow, plays, disabled }: PlayButtonsProps) => (
  <div className="flex flex-wrap items-center gap-2">
    <PlayToggle
      variant="green"
      disabled={disabled}
      onPlay={onPlay}
      label={plays ? "Putar lagi" : "Putar"}
    />
    <PlayToggle
      slow
      disabled={disabled || !plays}
      onPlay={onSlow}
      label="Pelan"
    />
    {plays > 1 && (
      <span className="text-[13px] font-semibold text-ink-3 tabular-nums">
        diputar ulang {plays - 1}×
      </span>
    )}
  </div>
);

export default PlayButtons;
