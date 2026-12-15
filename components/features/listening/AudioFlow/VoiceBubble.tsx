import classNames from "classnames";
import React from "react";

import type { Speaker } from "@/lib/helpers/audio-flow.helper";

import VoiceFace from "../VoiceFace";

// Heights of the waveform ticks of a closed message (mock), cut to its length.
const TICKS = [3, 3, 9, 3, 13, 17, 3, 9, 3, 3, 13, 3, 9, 17, 3, 3];

interface VoiceBubbleProps {
  n: number;
  speaker: Speaker;
  text: string;
  /** Text shown; otherwise a waveform. */
  open: boolean;
  /** Being read aloud now. */
  playing: boolean;
  /** The message this step is about ("Sedang dikerjakan"). */
  focus: boolean;
  /** Another message is the step's one: faded (face, waveform, text tone). */
  dim: boolean;
  /** Phones show only the messages around the step's one. */
  hideOnPhone: boolean;
  onPlay: () => void;
}

// One message of the audio as a voice message (mock "Menyimak satu audio"):
// the face inside a soft bubble, the first speaker on the left, the second
// on the right. The whole bubble plays the message.
const VoiceBubble = ({
  n,
  speaker,
  text,
  open,
  playing,
  focus,
  dim,
  hideOnPhone,
  onPlay,
}: VoiceBubbleProps) => {
  const a = speaker.side === "a";
  // Faded: the face and waveform only, so the name stays readable.
  const faded = dim && !playing;
  const ticks = TICKS.slice(
    0,
    Math.max(8, Math.min(16, Math.round(text.length / 3.2))),
  );
  return (
    <div
      className={classNames(
        "flex transition-opacity",
        a ? "justify-start" : "justify-end",
        hideOnPhone && "max-md:hidden",
      )}
    >
      <button
        type="button"
        onClick={onPlay}
        data-playing={playing || undefined}
        className={classNames(
          "flex max-w-[84%] cursor-pointer items-center gap-3 rounded-[22px] border-2 py-[5px] text-ink focus-ring lg:min-h-16 lg:py-2",
          "min-h-12",
          a
            ? "flex-row bg-bubble-a pr-4 pl-2 lg:pr-[18px] lg:pl-2.5"
            : "flex-row-reverse bg-bubble-b pr-2 pl-4 lg:pr-2.5 lg:pl-[18px]",
          focus || playing ? "border-accent" : "border-transparent",
        )}
      >
        <VoiceFace
          face={speaker.face}
          className={classNames("size-8 lg:size-11", faded && "opacity-50")}
        />
        <span
          className={classNames(
            "flex min-w-0 flex-col gap-[3px]",
            a ? "items-start text-left" : "items-end text-right",
            faded && "text-ink-2",
          )}
        >
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-extrabold">
              <span className="sr-only">Putar pesan {n} dari </span>
              {speaker.name}
            </span>
            {focus && (
              <span className="rounded-[6px] bg-surface px-2 py-0.5 text-[11px] font-bold text-accent-edge">
                Sedang dikerjakan
              </span>
            )}
          </span>
          {open ? (
            <span className="text-[15px] leading-[1.45]">{text}</span>
          ) : (
            <span
              aria-hidden
              className={classNames(
                "flex h-[18px] items-center gap-1",
                faded && "opacity-50",
              )}
            >
              {ticks.map((h, k) => (
                <span
                  key={k}
                  className={classNames(
                    "w-[3px] rounded-[2px]",
                    a ? "bg-wave-a" : "bg-wave-b",
                    playing && "animate-[wave-tick_0.7s_ease-in-out_infinite]",
                  )}
                  style={{
                    height: h,
                    animationDelay: playing ? `${(k % 5) * 0.1}s` : undefined,
                  }}
                />
              ))}
            </span>
          )}
        </span>
      </button>
    </div>
  );
};

export default VoiceBubble;
