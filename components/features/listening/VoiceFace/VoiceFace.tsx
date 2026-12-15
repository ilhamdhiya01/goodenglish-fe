import classNames from "classnames";
import React, { useId } from "react";

import type { Speaker } from "@/lib/helpers/audio-flow.helper";

// A drawn face for a voice message (mock "Menyimak satu audio"): a woman
// with long hair, a man with glasses, or a loudspeaker for an announcement.
// Decorative: the speaker's name is always written next to it.
const ART: Record<Speaker["face"], React.ReactNode> = {
  f: (
    <>
      <circle cx="20" cy="20" r="20" fill="#f3c9b4" />
      <path
        d="M8 34c-3-9-3-22 12-24 15 2 15 15 12 24-2-3-3-7-3-11-4 1-10-1-13-5-2 3-3 5-3 8 0 3-2 6-5 8z"
        fill="#2b2623"
      />
      <ellipse cx="20" cy="22" rx="7.5" ry="8.5" fill="#f6dccd" />
      <path
        d="M12 19c3-1 6-3 8-6 2 3 5 5 8 6-1-7-4-9-8-9s-7 2-8 9z"
        fill="#2b2623"
      />
      <path
        d="M17 25.5c1.8 1.4 4.2 1.4 6 0"
        fill="none"
        stroke="#9a4426"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M8 40c1-6 6-9 12-9s11 3 12 9z" fill="#c9603a" />
    </>
  ),
  m: (
    <>
      <circle cx="20" cy="20" r="20" fill="#d9e4ec" />
      <ellipse cx="20" cy="21" rx="8" ry="9" fill="#f1d3bf" />
      <path
        d="M11.5 19c-1-8 3-11 8.5-11s9.5 3 8.5 11c-1.5-3-3-4.5-4.5-5-3 1.5-7 1.5-10 .5-1 1-2 2.5-2.5 4.5z"
        fill="#3a2f2a"
      />
      <circle
        cx="16.5"
        cy="21"
        r="2.6"
        fill="none"
        stroke="#2b2623"
        strokeWidth="1.1"
      />
      <circle
        cx="23.5"
        cy="21"
        r="2.6"
        fill="none"
        stroke="#2b2623"
        strokeWidth="1.1"
      />
      <path d="M19.1 21h1.8" stroke="#2b2623" strokeWidth="1.1" />
      <path
        d="M17 26c1.8 1.3 4.2 1.3 6 0"
        fill="none"
        stroke="#7c351d"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M8 40c1-6 6-9 12-9s11 3 12 9z" fill="#8c98a3" />
    </>
  ),
  ann: (
    <>
      <circle cx="20" cy="20" r="20" fill="#f7e8e0" />
      <path d="M12 17h4l6-5v16l-6-5h-4z" fill="#b5532f" />
      <path
        d="M25.5 15.5c2.5 2.5 2.5 6.5 0 9M28.5 12.5c4.2 4.2 4.2 10.8 0 15"
        fill="none"
        stroke="#b5532f"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </>
  ),
};

/** Its size comes from `className` (size-8 lg:size-11). */
const VoiceFace = ({
  face,
  className,
}: {
  face: Speaker["face"];
  className: string;
}) => {
  const clip = useId();
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 40"
      className={classNames("shrink-0 rounded-full", className)}
    >
      <clipPath id={clip}>
        <circle cx="20" cy="20" r="20" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>{ART[face]}</g>
    </svg>
  );
};

export default VoiceFace;
