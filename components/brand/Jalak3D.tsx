import React, { useId } from "react";

// Jalak's face drawn with depth (from the Rencana mock): a shaded head with a
// highlight, glossy blue eye patches, a gradient beak, soft drop shadows.
// Decoration (the orbit's core); the logo files stay the flat mark. Ids are
// made unique per copy so two on one page don't share gradients.
const Jalak3D = ({
  size = 78,
  className,
}: {
  size?: number;
  className?: string;
}) => {
  const u = useId().replace(/:/g, "");
  const id = (n: string) => `${n}-${u}`;
  const url = (n: string) => `url(#${id(n)})`;
  return (
    <svg
      aria-hidden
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
      </g>
    </svg>
  );
};

export default Jalak3D;
