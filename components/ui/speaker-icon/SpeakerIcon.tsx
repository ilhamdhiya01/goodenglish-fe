import React, { forwardRef } from "react";

interface SpeakerIconProps {
  size?: number;
  /** Its sound is playing: a second wave appears and both pulse in turn. */
  playing?: boolean;
}

const WAVE = "animate-[speak-wave_1s_ease-in-out_infinite]";

const SpeakerIcon = forwardRef<SVGSVGElement, SpeakerIconProps>(
  ({ size = 13, playing }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      {playing ? (
        <>
          <path data-wave className={WAVE} d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path
            data-wave
            className={`${WAVE} [animation-delay:250ms]`}
            d="M18.5 5.5a9 9 0 0 1 0 13"
          />
        </>
      ) : (
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      )}
    </svg>
  ),
);

SpeakerIcon.displayName = "SpeakerIcon";

export default SpeakerIcon;
