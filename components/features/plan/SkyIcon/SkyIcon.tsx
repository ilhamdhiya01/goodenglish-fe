import React, { useId } from "react";

export type DayPart = "pagi" | "siang" | "sore" | "malam";

// The sky beside "Selamat …" on Rencana (desktop), drawn in the 3D app style: a lit
// gradient ball, a shaded rim, a blurred white gloss, a soft drop shadow.
// One entrance when it mounts, then a slow idle; the global reduced-motion
// rule stops both. Ids are unique per copy.

const SUN = ["#fff8dc", "#ffd24d", "#f5a10f", "#d97a05", "#9a4a00", "#8a4a00"];
const DUSK = ["#ffe6cf", "#ff9d5c", "#e4622f", "#bf4421", "#7a2412", "#7a2a12"];
const MOON = "M33 9a17 17 0 1 0 10 27A14 14 0 0 1 33 9z";

const ENTER = {
  rise: "animate-[sky-rise_1.4s_cubic-bezier(.2,.8,.2,1)_both]",
  sink: "animate-[sky-sink_1.6s_cubic-bezier(.3,.7,.3,1)_both]",
  swing:
    "origin-[26px_26px] animate-[sky-swing_1.2s_cubic-bezier(.2,.8,.2,1)_both]",
};
const RAY =
  "origin-center animate-[sky-ray_.5s_ease-out_both] [transform-box:fill-box]";
const TWINKLE =
  "origin-center animate-[sky-twinkle_2.8s_ease-in-out_infinite] [transform-box:fill-box]";
const GLOW = "origin-[26px_26px] animate-[sky-glow_4s_ease-in-out_infinite]";

const r2 = (v: number) => Math.round(v * 100) / 100;

// Tapered rays around the centre (26, 26), from radius a to b, base 2w wide.
const rays = (n: number, a: number, b: number, w: number) =>
  Array.from({ length: n }, (_, i) => {
    const t = (i * 2 * Math.PI) / n;
    const [c, s] = [Math.cos(t), Math.sin(t)];
    const [x, y] = [26 + c * a, 26 + s * a];
    return `M${r2(x - s * w)} ${r2(y + c * w)}L${r2(26 + c * b)} ${r2(26 + s * b)}L${r2(x + s * w)} ${r2(y - c * w)}Z`;
  });

const sparkle = (x: number, y: number, r: number) =>
  `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;

const SkyIcon = ({ part, size = 40 }: { part: DayPart; size?: number }) => {
  const u = useId().replace(/:/g, "");
  const id = (n: string) => `${n}-${u}`;
  const url = (n: string) => `url(#${id(n)})`;
  const c = part === "sore" ? DUSK : SUN;

  const gloss = (x: number, y: number, rx: number, ry: number, deg: number) => (
    <ellipse
      cx={x}
      cy={y}
      rx={rx}
      ry={ry}
      transform={`rotate(${deg} ${x} ${y})`}
      fill="#fff"
      opacity=".85"
      filter={url("soft")}
    />
  );
  const ball = (cx: number, cy: number, r: number) => (
    <g filter={url("drop")}>
      <circle cx={cx} cy={cy} r={r} fill={url("body")} />
      <circle cx={cx} cy={cy} r={r} fill={url("shade")} />
      {gloss(
        r2(cx - r * 0.36),
        r2(cy - r * 0.42),
        r2(r * 0.38),
        r2(r * 0.2),
        -30,
      )}
    </g>
  );
  const sunRays = (n: number, a: number, b: number, w: number, delay: number) =>
    rays(n, a, b, w).map((d, i) => (
      <path
        key={d}
        d={d}
        className={RAY}
        style={{ animationDelay: `${delay + i * 0.06}s` }}
      />
    ));
  // Sunrise and sunset sit on a hill; the clip hides what is under it.
  const hill = (
    <>
      <g filter={url("drop")}>
        <path
          d="M3 46.5C9 37 18 33 26 33S43 37 49 46.5Q49 48 47 48H5Q3 48 3 46.5Z"
          fill={url("hill")}
        />
      </g>
      <path
        d="M9.5 40.5C14.5 36.5 20 34.6 26 34.6"
        fill="none"
        stroke="#fff"
        strokeOpacity=".7"
        strokeLinecap="round"
      />
    </>
  );

  return (
    <svg
      aria-hidden
      data-sky={part}
      viewBox="0 0 52 52"
      width={size}
      height={size}
      className="shrink-0"
      style={{ overflow: "visible" }}
    >
      <defs>
        <radialGradient id={id("body")} cx="35%" cy="30%" r="78%">
          <stop offset="0" stopColor={c[0]} />
          <stop offset=".4" stopColor={c[1]} />
          <stop offset=".85" stopColor={c[2]} />
          <stop offset="1" stopColor={c[3]} />
        </radialGradient>
        <radialGradient id={id("shade")} cx="50%" cy="18%" r="92%">
          <stop offset=".6" stopColor={c[4]} stopOpacity="0" />
          <stop offset="1" stopColor={c[4]} stopOpacity=".35" />
        </radialGradient>
        <radialGradient
          id={id("ray")}
          gradientUnits="userSpaceOnUse"
          cx="26"
          cy="26"
          r="23"
        >
          <stop offset=".5" stopColor={c[1]} />
          <stop offset="1" stopColor={c[2]} />
        </radialGradient>
        <linearGradient id={id("hill")} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0"
            stopColor={part === "sore" ? "#f8dfcd" : "#f7f1e1"}
          />
          <stop
            offset="1"
            stopColor={part === "sore" ? "#cd977b" : "#d6c8a4"}
          />
        </linearGradient>
        <linearGradient
          id={id("cloud")}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="16"
          x2="0"
          y2="29"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#ecd6ca" />
        </linearGradient>
        <radialGradient id={id("moon")} cx="30%" cy="35%" r="80%">
          <stop offset="0" stopColor="#fff9e6" />
          <stop offset=".45" stopColor="#f4d77e" />
          <stop offset="1" stopColor="#c38f2e" />
        </radialGradient>
        <radialGradient id={id("moonShade")} cx="40%" cy="25%" r="90%">
          <stop offset=".6" stopColor="#6b5524" stopOpacity="0" />
          <stop offset="1" stopColor="#6b5524" stopOpacity=".3" />
        </radialGradient>
        <radialGradient id={id("crater")} cx="62%" cy="66%" r="70%">
          <stop offset="0" stopColor="#f2d68a" />
          <stop offset="1" stopColor="#b8862c" />
        </radialGradient>
        <radialGradient id={id("halo")}>
          <stop
            offset=".4"
            stopColor={part === "malam" ? "#f4d77e" : "#ffd24d"}
            stopOpacity={part === "malam" ? ".35" : ".5"}
          />
          <stop
            offset="1"
            stopColor={part === "malam" ? "#f4d77e" : "#ffd24d"}
            stopOpacity="0"
          />
        </radialGradient>
        <radialGradient id={id("star")} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset=".5" stopColor="#ffd45e" />
          <stop offset="1" stopColor="#e0a21c" />
        </radialGradient>
        <clipPath id={id("above")}>
          <rect width="52" height="44" />
        </clipPath>
        <clipPath id={id("moonClip")}>
          <path d={MOON} />
        </clipPath>
        <filter id={id("soft")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
        <filter id={id("drop")} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow
            dx="0"
            dy="1.4"
            stdDeviation="1.3"
            floodColor={part === "malam" ? "#3b2f12" : c[5]}
            floodOpacity=".32"
          />
        </filter>
      </defs>

      {part === "pagi" && (
        <>
          <g clipPath={url("above")}>
            <g className={ENTER.rise}>
              <g
                fill={url("ray")}
                className="origin-[26px_26px] animate-[sky-spin_60s_linear_infinite]"
              >
                {sunRays(8, 14, 21, 2.1, 0.7)}
              </g>
              {ball(26, 26, 10)}
            </g>
          </g>
          {hill}
        </>
      )}

      {part === "siang" && (
        <>
          <circle cx="26" cy="26" r="25" fill={url("halo")} className={GLOW} />
          <g
            fill={url("ray")}
            className="origin-[26px_26px] animate-[sky-spin_36s_linear_infinite]"
          >
            {sunRays(10, 14.5, 22.5, 2, 0.2)}
          </g>
          <g className={GLOW}>{ball(26, 26, 11)}</g>
        </>
      )}

      {part === "sore" && (
        <>
          <g clipPath={url("above")}>
            <g className={ENTER.sink}>{ball(26, 30, 11.5)}</g>
          </g>
          {hill}
          <g className="animate-[sky-drift_6s_ease-in-out_infinite_alternate]">
            <g filter={url("drop")} fill={url("cloud")}>
              <circle cx="12" cy="25" r="4" />
              <circle cx="17.5" cy="22" r="5.5" />
              <circle cx="23" cy="25.5" r="3.5" />
              <rect x="12" y="24.5" width="11" height="4.5" />
            </g>
            {gloss(15.5, 19.2, 2.6, 1.3, -25)}
          </g>
        </>
      )}

      {part === "malam" && (
        <>
          <g className={ENTER.swing}>
            <circle cx="24" cy="26" r="24" fill={url("halo")} />
            <g filter={url("drop")}>
              <path d={MOON} fill={url("moon")} />
              <path d={MOON} fill={url("moonShade")} />
            </g>
            <g clipPath={url("moonClip")} fill={url("crater")}>
              <circle cx="18" cy="29" r="2.5" />
              <circle cx="22.5" cy="38" r="1.6" />
              <circle cx="16.5" cy="20.5" r="1.3" />
            </g>
            {gloss(18.5, 15.5, 3.6, 1.6, -50)}
          </g>
          <g fill={url("star")} filter={url("drop")}>
            {(
              [
                [10, 11, 4.2, 0.2],
                [44, 12, 2.8, 1.1],
                [7, 33, 2.3, 1.9],
              ] as const
            ).map(([x, y, r, delay]) => (
              <path
                key={x}
                d={sparkle(x, y, r)}
                className={TWINKLE}
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </g>
        </>
      )}
    </svg>
  );
};

export default SkyIcon;
