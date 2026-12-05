"use client";

import classNames from "classnames";
import React, { useId } from "react";
import { LuPause, LuPlay, LuSnail } from "react-icons/lu";

import Button from "@/components/ui/button";
import SpeakButton from "@/components/ui/speak-button";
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

/** Desktop: one round button of PlayButtons. Pressing it again replays the
 * sentence from the start (no pause: the sentences are a few seconds). */
const RoundPlay = ({
  slow,
  onPlay,
  disabled,
}: {
  slow?: boolean;
  onPlay: () => void;
  disabled?: boolean;
}) => {
  const id = useId();
  const phase = useVoicePhase();
  return (
    <SpeakButton
      size={slow ? "lg" : "xl"}
      slow={slow}
      title={slow ? "Putar pelan" : "Putar"}
      state={(owner === id && phase) || "idle"}
      disabled={disabled}
      onClick={() => {
        owner = id;
        onPlay();
      }}
    />
  );
};

/** Desktop: the large speaker and the slow one, the same round buttons as
 * every other speaker in the app. */
export const RoundPlayButtons = ({
  onPlay,
  onSlow,
  slowDisabled,
  disabled,
}: {
  onPlay: () => void;
  onSlow: () => void;
  slowDisabled?: boolean;
  disabled?: boolean;
}) => (
  <div className="flex items-center gap-4">
    <RoundPlay onPlay={onPlay} disabled={disabled} />
    <RoundPlay slow onPlay={onSlow} disabled={disabled || slowDisabled} />
  </div>
);
