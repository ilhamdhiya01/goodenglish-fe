"use client";

import classNames from "classnames";
import React, { forwardRef } from "react";
import { LuSnail } from "react-icons/lu";

import { speak } from "@/lib/helpers/speech.helper";
import { usePreparing, useSpeaking } from "@/lib/hooks/useSpeaking";

import SpeakerIcon from "../speaker-icon";

/** sm: example rows and lists; md: the default; lg: next to a headword;
 * xl: the main play button of a listening exercise (desktop); inline:
 * inside a line of text (Tanya AI's answers). */
export type SpeakSize = "sm" | "md" | "lg" | "xl" | "inline";

// [circle, icon] in px. The sizes are the component's, not the caller's, so
// every speaker in the app is one of these four.
const SIZES: Record<SpeakSize, [number, number]> = {
  inline: [20, 11],
  sm: [28, 13],
  md: [36, 16],
  lg: [44, 20],
  xl: [64, 28],
};

interface SpeakButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "size"
> {
  size?: SpeakSize;
  /** When set, clicking speaks this text directly. */
  text?: string;
  /** With `onClick` (a speed, a second voice, joined forms): the text that
   * click speaks, so the button still shows it being prepared and played. */
  speaks?: string;
  /** On a phone the circle is the large one (a thumb-sized target). */
  phoneLg?: boolean;
  /** A snail instead of the speaker: the slow replay. */
  slow?: boolean;
  /** What the voice is doing for this button, when the caller knows better
   * than the text (the same sentence has a normal and a slow button). */
  state?: "idle" | "preparing" | "playing";
  /** Inside another <button>: render a <span role="button"> instead (nested
   * buttons are invalid HTML) and keep the click from reaching the parent. */
  nested?: boolean;
}

// Round speaker, the same in every theme and on every screen. Pressed: it
// shrinks for a moment. Its sound being prepared: a little faded, blinking
// slowly. Playing: filled, with its sound waves pulsing in turn. The touch
// area is at least 44px even when the visible circle is smaller.
const BASE =
  "hit-44 focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,color,scale] active:scale-90";
const IDLE =
  "bg-speak text-on-speak hover:bg-speak-hover [border:var(--speak-border)_solid_var(--color-ink)]";
const PLAYING = "bg-accent text-on-accent";
const PREPARING = "animate-[speak-prep_1s_ease-in-out_infinite]";
const DISABLED = "disabled:cursor-not-allowed disabled:opacity-40";

const SpeakButton = forwardRef<HTMLButtonElement, SpeakButtonProps>(
  (
    {
      size = "md",
      text,
      speaks,
      phoneLg,
      slow,
      state,
      nested,
      title = "Dengarkan",
      className,
      onClick,
      type = "button",
      ...rest
    },
    ref,
  ) => {
    const spoken = text ?? speaks;
    const speaking = useSpeaking(spoken);
    // The AI voice takes a moment for a new sentence.
    const making = usePreparing(spoken);
    const playing = state ? state === "playing" : speaking;
    const preparing = state ? state === "preparing" : making;
    const [box, icon] = SIZES[size];
    const cls = classNames(
      BASE,
      playing ? PLAYING : IDLE,
      preparing && PREPARING,
      DISABLED,
      phoneLg && "max-md:size-11!",
      className,
    );
    const glyph = slow ? (
      <LuSnail
        aria-hidden
        size={icon}
        className={classNames(
          playing && "animate-[speak-crawl_1.2s_ease-in-out_infinite]",
        )}
      />
    ) : (
      <SpeakerIcon size={icon} playing={playing} />
    );
    const shared = {
      title,
      "aria-busy": preparing || undefined,
      "data-state": playing ? "playing" : preparing ? "preparing" : "idle",
      className: cls,
      style: { width: box, height: box },
    };
    if (nested) {
      const play = (e: React.SyntheticEvent) => {
        e.stopPropagation();
        if (text) speak(text);
      };
      return (
        <span
          role="button"
          tabIndex={0}
          aria-label={rest["aria-label"] ?? title}
          onClick={play}
          onKeyDown={(e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            e.preventDefault();
            play(e);
          }}
          {...shared}
        >
          {glyph}
        </span>
      );
    }
    return (
      <button
        ref={ref}
        type={type}
        aria-label={title}
        onClick={onClick || (text ? () => speak(text) : undefined)}
        {...shared}
        {...rest}
      >
        {glyph}
      </button>
    );
  },
);

SpeakButton.displayName = "SpeakButton";

export default SpeakButton;
