import React from "react";
import { LuPlay } from "react-icons/lu";

interface PlayPulseProps {
  /** Its sound is playing now. */
  playing: boolean;
  /** Accessible name ("Putar contoh", "Putar contoh lagi"). */
  label: string;
  onClick: () => void;
  /** Circle while playing; the rings take twice this. */
  size?: number;
  /** Circle while idle. */
  idleSize?: number;
}

const BARS = [0.46, 0.3, 0.38, 0.22];

// Big round play button. While its sound plays it turns blue with moving
// bars and two rings pulsing out, so it is clear something is playing.
// Reduced motion stops the movement (globals.css).
const PlayPulse = ({
  playing,
  label,
  onClick,
  size = 72,
  idleSize = size,
}: PlayPulseProps) => {
  if (!playing)
    return (
      <button
        type="button"
        aria-label={label}
        onClick={onClick}
        className="flex shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-line bg-surface text-ink-2 focus-ring hover:bg-sunken flat:border"
        style={{ width: idleSize, height: idleSize }}
      >
        <LuPlay aria-hidden size={Math.round(idleSize * 0.375)} />
      </button>
    );

  return (
    <span
      className="relative flex shrink-0 items-center justify-center"
      style={{ width: size * 2, height: size * 2 }}
    >
      {[0, 0.9].map((delay) => (
        <span
          key={delay}
          aria-hidden
          className="absolute animate-[play-ring_1.8s_ease-out_infinite] rounded-full border-2 border-accent"
          style={{ width: size, height: size, animationDelay: `${delay}s` }}
        />
      ))}
      <button
        type="button"
        aria-label={label}
        onClick={onClick}
        className="relative flex cursor-pointer items-center justify-center rounded-full bg-accent focus-ring"
        style={{ width: size, height: size, gap: Math.max(3, size / 18) }}
      >
        {BARS.map((h, i) => (
          <span
            key={h}
            aria-hidden
            className="animate-[play-bar_0.9s_ease-in-out_infinite] rounded-full bg-on-accent"
            style={{
              width: Math.max(4, Math.round(size / 14)),
              height: size * h,
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </button>
    </span>
  );
};

export default PlayPulse;
