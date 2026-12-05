import classNames from "classnames";
import React from "react";

interface PulseOrbProps {
  /** Diameter of the ball. */
  size: number;
  /** Bars move and two thin rings pulse out. */
  playing?: boolean;
  /** Fades and blinks slowly while the voice is being made. */
  preparing?: boolean;
  className?: string;
}

interface PlayPulseProps {
  /** Its sound is playing now. */
  playing: boolean;
  /** Its sound is being prepared (the first play of a sentence). */
  preparing?: boolean;
  /** Accessible name ("Putar contoh", "Putar contoh lagi"). */
  label: string;
  onClick: () => void;
  /** Ball while playing. */
  size?: number;
  /** Ball while idle. */
  idleSize?: number;
}

const BARS = [0.46, 0.3, 0.38, 0.22];

/** The voice ball, for show only: pale, four dots when still, moving bars
 * and two thin rings while playing. The core look of every big play button. */
export const PulseOrb = ({
  size,
  playing,
  preparing,
  className,
}: PulseOrbProps) => {
  // Sizes as in the mock: 96px → 7px bars, 88 → 7, 56 → 5.
  const w = Math.max(5, Math.round(size / 13));
  return (
    <span
      aria-hidden
      className={classNames(
        "relative flex shrink-0 items-center justify-center",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {playing &&
        [0, 1.1].map((delay) => (
          <span
            key={delay}
            data-ring
            className="absolute inset-0 animate-[play-ring_2.2s_ease-out_infinite] rounded-full border-[1.5px] border-accent/35"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
      <span
        className={classNames(
          "pulse-orb relative flex size-full items-center justify-center rounded-full",
          preparing && "animate-[speak-prep_1s_ease-in-out_infinite]",
        )}
        style={{ gap: Math.max(4, Math.round(size / 18)) }}
      >
        {BARS.map((h, i) => (
          <span
            key={h}
            data-mark
            className={classNames(
              "rounded-full bg-accent transition-[height] duration-200",
              playing && "animate-[play-bar_0.9s_ease-in-out_infinite]",
            )}
            style={{
              width: w,
              height: playing ? Math.round(size * h) : Math.round(w * 1.7),
              animationDelay: playing ? `${i * 0.15}s` : undefined,
            }}
          />
        ))}
      </span>
    </span>
  );
};

// Big round play button: the voice ball. Reduced motion stops the movement
// (globals.css).
const PlayPulse = ({
  playing,
  preparing,
  label,
  onClick,
  size = 72,
  idleSize = size,
}: PlayPulseProps) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    data-state={playing ? "playing" : preparing ? "preparing" : "idle"}
    className="shrink-0 cursor-pointer rounded-full focus-ring transition-transform active:scale-95"
  >
    <PulseOrb
      size={playing ? size : idleSize}
      playing={playing}
      preparing={preparing && !playing}
    />
  </button>
);

export default PlayPulse;
