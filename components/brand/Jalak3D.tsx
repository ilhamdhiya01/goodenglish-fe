import React, { useId } from "react";

// Jalak's face drawn with depth (from the Rencana mock): a shaded head with a
// highlight, glossy blue eye patches, a gradient beak, soft drop shadows.
// Decoration (the orbit's core); the logo files stay the flat mark. Ids are
// made unique per copy so two on one page don't share gradients.
// "Hi!" of the speech bubble, as outlines (from jalak-bicara.svg).
const HI =
  "M36.92 40.85Q36.65 40.85 36.51 40.71Q36.37 40.56 36.37 40.29L36.37 37.08Q36.37 36.80 36.51 36.66Q36.65 36.52 36.92 36.52Q37.19 36.52 37.33 36.66Q37.47 36.80 37.47 37.08L37.47 38.20L39.22 38.20L39.22 37.08Q39.22 36.80 39.36 36.66Q39.50 36.52 39.77 36.52Q40.03 36.52 40.17 36.66Q40.31 36.80 40.31 37.08L40.31 40.29Q40.31 40.56 40.17 40.71Q40.03 40.85 39.77 40.85Q39.50 40.85 39.36 40.71Q39.22 40.56 39.22 40.29L39.22 39.11L37.47 39.11L37.47 40.29Q37.47 40.56 37.33 40.71Q37.20 40.85 36.92 40.85M41.54 40.85Q41.29 40.85 41.15 40.70Q41.01 40.55 41.01 40.27L41.01 38.38Q41.01 38.09 41.15 37.94Q41.29 37.79 41.54 37.79Q41.80 37.79 41.94 37.94Q42.08 38.09 42.08 38.38L42.08 40.27Q42.08 40.55 41.94 40.70Q41.80 40.85 41.54 40.85M41.54 37.37Q41.26 37.37 41.10 37.24Q40.95 37.10 40.95 36.85Q40.95 36.61 41.10 36.47Q41.26 36.34 41.54 36.34Q41.83 36.34 41.98 36.47Q42.13 36.61 42.13 36.85Q42.13 37.10 41.98 37.24Q41.83 37.37 41.54 37.37M43.20 39.41Q43.04 39.41 42.95 39.31Q42.86 39.21 42.84 39.03L42.63 37.22Q42.58 36.91 42.74 36.71Q42.89 36.52 43.20 36.52Q43.51 36.52 43.66 36.71Q43.81 36.91 43.77 37.22L43.57 39.03Q43.54 39.21 43.45 39.31Q43.36 39.41 43.20 39.41M43.20 40.84Q42.93 40.84 42.77 40.67Q42.61 40.51 42.61 40.25Q42.61 39.99 42.77 39.83Q42.93 39.67 43.20 39.67Q43.48 39.67 43.64 39.83Q43.79 39.99 43.79 40.25Q43.79 40.51 43.64 40.67Q43.48 40.84 43.20 40.84";

const Jalak3D = ({
  size = 78,
  mood = "biasa",
  className,
}: {
  size?: number;
  /** bicara: beak open and a "Hi!" bubble (the shapes of jalak-bicara.svg). */
  mood?: "biasa" | "bicara";
  className?: string;
}) => {
  const u = useId().replace(/:/g, "");
  const id = (n: string) => `${n}-${u}`;
  const url = (n: string) => `url(#${id(n)})`;
  return (
    <svg
      aria-hidden
      data-jalak-3d={mood}
      viewBox="-3 -4 54 54"
      width={size}
      height={size}
      className={className}
      style={{ overflow: "visible" }}
    >
      <defs>
        <radialGradient id={id("head")} cx="36%" cy="28%" r="78%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".55" stopColor="#f3f6fb" />
          <stop offset="1" stopColor="#bcc8de" />
        </radialGradient>
        <radialGradient id={id("shade")} cx="50%" cy="18%" r="92%">
          <stop offset=".62" stopColor="#3c5082" stopOpacity="0" />
          <stop offset="1" stopColor="#3c5082" stopOpacity=".26" />
        </radialGradient>
        <radialGradient id={id("blue")} cx="34%" cy="22%" r="85%">
          <stop offset="0" stopColor="#86adff" />
          <stop offset=".55" stopColor="#2f6fed" />
          <stop offset="1" stopColor="#1c48ab" />
        </radialGradient>
        <linearGradient id={id("beak")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffdb6e" />
          <stop offset=".5" stopColor="#ffb81f" />
          <stop offset="1" stopColor="#e98a00" />
        </linearGradient>
        <linearGradient id={id("jaw")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7a614" />
          <stop offset="1" stopColor="#cf7400" />
        </linearGradient>
        <linearGradient id={id("crest")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c3cee2" />
        </linearGradient>
        <radialGradient id={id("eye")} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#3a4660" />
          <stop offset="1" stopColor="#10151f" />
        </radialGradient>
        <filter id={id("soft")} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.3" />
        </filter>
        <filter id={id("drop")} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow
            dx="0"
            dy="1.6"
            stdDeviation="1.4"
            floodColor="#1c2a4a"
            floodOpacity=".28"
          />
        </filter>
        <filter id={id("part")} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow
            dx="0"
            dy=".7"
            stdDeviation=".5"
            floodColor="#12264f"
            floodOpacity=".35"
          />
        </filter>
      </defs>
      <g filter={url("drop")}>
        <path d="M21 11C22 1 35-1 43 6C37 5 32 8 29 13z" fill={url("crest")} />
        <circle cx="24" cy="27" r="18" fill={url("head")} />
        <circle cx="24" cy="27" r="18" fill={url("shade")} />
        <ellipse
          cx="16.5"
          cy="15.5"
          rx="7"
          ry="3.6"
          transform="rotate(-28 16.5 15.5)"
          fill="#fff"
          opacity=".85"
          filter={url("soft")}
        />
        <g filter={url("part")}>
          <path
            d="M8.5 25.5q6-9 14.5-3q-2 8.5-9.5 7.5q-4-.5-5-4.5z"
            fill={url("blue")}
          />
          <path
            d="M39.5 25.5q-6-9-14.5-3q2 8.5 9.5 7.5q4-.5 5-4.5z"
            fill={url("blue")}
          />
        </g>
        <path
          d="M10.5 24.2q4.6-5.4 10.4-2.6"
          fill="none"
          stroke="#fff"
          strokeOpacity=".45"
          strokeWidth=".9"
          strokeLinecap="round"
        />
        <path
          d="M27.4 21.7q5.6-2.8 10 2.2"
          fill="none"
          stroke="#fff"
          strokeOpacity=".45"
          strokeWidth=".9"
          strokeLinecap="round"
        />
        {[17, 31].map((x) => (
          <g key={x}>
            <circle cx={x} cy="25" r="2.9" fill={url("eye")} />
            <circle cx={x + 0.95} cy="23.95" r="1" fill="#fff" />
            <circle cx={x - 0.8} cy="26.1" r=".45" fill="#fff" opacity=".55" />
          </g>
        ))}
        {mood === "bicara" ? (
          <>
            <g filter={url("part")}>
              <path
                d="M20.5 36h7l-3.5 5z"
                fill={url("jaw")}
                stroke={url("jaw")}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M21.5 35.5h5"
                stroke="#a52f26"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M19.5 30.5q4.5-3 9 0l-4.5 4z"
                fill={url("beak")}
                stroke={url("beak")}
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
            <path
              d="M20.6 30.4q3.4-2 6.8 0"
              fill="none"
              stroke="#fff"
              strokeOpacity=".6"
              strokeWidth=".8"
              strokeLinecap="round"
            />
            <g filter={url("part")}>
              <path
                d="M35 33h9a2.5 2.5 0 0 1 2.5 2.5v5A2.5 2.5 0 0 1 44 43h-6l-3 3v-3a2.5 2.5 0 0 1-2-2.5v-5A2.5 2.5 0 0 1 35 33z"
                fill={url("blue")}
              />
            </g>
            <path
              d="M35.2 34.4h8.6"
              fill="none"
              stroke="#fff"
              strokeOpacity=".4"
              strokeWidth=".8"
              strokeLinecap="round"
            />
            <path d={HI} fill="#fff" />
          </>
        ) : (
          <>
            <g filter={url("part")}>
              <path
                d="M19.5 31q4.5-3 9 0l-4.5 8.5z"
                fill={url("beak")}
                stroke={url("beak")}
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
            <path
              d="M20.6 30.9q3.4-2 6.8 0"
              fill="none"
              stroke="#fff"
              strokeOpacity=".6"
              strokeWidth=".8"
              strokeLinecap="round"
            />
          </>
        )}
      </g>
    </svg>
  );
};

export default Jalak3D;
