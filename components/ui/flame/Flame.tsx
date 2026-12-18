"use client";

import React, { useId } from "react";

const OUTER =
  "M32 6C36 20 52 28 52 50C52 64 43 74 32 74C21 74 12 64 12 50C12 40 18 34 22 26C23 34 27 38 30 38C27 26 28 16 32 6Z";
const MID =
  "M32 26C35 36 44 41 44 54C44 63 39 70 32 70C25 70 20 63 20 54C20 47 24 44 26 39C27 44 29 46 31 46C29 39 30 32 32 26Z";
const CORE =
  "M32 44C34 50 38 53 38 60C38 65 35.5 69 32 69C28.5 69 26 65 26 60C26 56 28 54 29 51C30 54 31 55 32 55C31 51 31 47 32 44Z";
// Embers: x, y, radius (viewBox units), drift, delay.
const EMBERS = [
  [22, 24, 6, -10, 0, "#e8481c"],
  [42, 28, 5.1, 9, 0.5, "#ff7a1a"],
  [31, 12, 4.5, 3, 1, "#f0541e"],
  [18, 36, 3.9, -14, 1.4, "#ff8a1f"],
  [46, 18, 3.6, 12, 0.25, "#e8481c"],
] as const;

// The streak flame (profile badge). Lit: three flickering layers, a glow
// and embers; out (today not done yet): one grey shape, still. Width is
// 4/5 of the height. Fire colors stay the same in every theme.
const Flame = ({ size, lit }: { size: number; lit: boolean }) => {
  const id = useId();
  const w = (size * 4) / 5;
  if (!lit)
    return (
      <svg
        aria-hidden
        width={w}
        height={size}
        viewBox="0 0 64 80"
        className="flex-none text-control/60"
      >
        <path d={OUTER} fill="currentColor" />
      </svg>
    );
  return (
    <span
      aria-hidden
      className="relative block flex-none"
      style={{ width: w, height: size }}
    >
      <span
        className="flame-glow absolute top-[30%] left-[5%] h-[70%] w-[90%] rounded-full bg-[#ff9a2e]"
        style={{ filter: `blur(${size > 16 ? 3 : 2}px)` }}
      />
      <svg
        width={w}
        height={size}
        viewBox="0 0 64 80"
        className="absolute inset-0 overflow-visible"
      >
        <defs>
          <linearGradient id={`${id}a`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#ff9a2e" />
            <stop offset=".55" stopColor="#f0541e" />
            <stop offset="1" stopColor="#c8321a" />
          </linearGradient>
          <linearGradient id={`${id}b`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#ffd24a" />
            <stop offset="1" stopColor="#ff8a1f" />
          </linearGradient>
          <linearGradient id={`${id}c`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#fffbe0" />
            <stop offset="1" stopColor="#ffe066" />
          </linearGradient>
          <filter id={`${id}w`} x="-30%" y="-30%" width="160%" height="160%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035 0.08"
              numOctaves={2}
              seed={4}
            />
            <feDisplacementMap in="SourceGraphic" scale={7} />
          </filter>
        </defs>
        <g filter={`url(#${id}w)`}>
          <path className="flame-a" d={OUTER} fill={`url(#${id}a)`} />
          <path className="flame-b" d={MID} fill={`url(#${id}b)`} />
          <path className="flame-c" d={CORE} fill={`url(#${id}c)`} />
        </g>
        {EMBERS.map(([cx, cy, r, dx, delay, fill]) => (
          <circle
            key={cx}
            className="flame-ember"
            cx={cx}
            cy={cy}
            r={r}
            fill={fill}
            style={
              {
                "--dx": `${dx}px`,
                animationDelay: `${delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </svg>
    </span>
  );
};

export default React.memo(Flame);
