"use client";

import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";

import { gearClick } from "@/lib/sound/gear";

export interface OrbitItem {
  key: string;
  /** Spoken name of the ball (a radio). */
  ariaLabel: string;
  disabled?: boolean;
  /** The ball's look; `front` = it is the chosen one. */
  className: (front: boolean) => string;
  style?: React.CSSProperties;
  /** Inside the ball (a number, an icon). */
  children: (front: boolean) => React.ReactNode;
  /** Under the ball. */
  label: React.ReactNode;
}

export interface OrbitGeometry {
  /** Of the oval, e.g. "min(100%, 540px)". */
  width: string;
  height: number;
  margin: string;
  /** Ball size at the back and in front (px). */
  small: number;
  big: number;
  /** Number size at the back, and how much it grows to the front. */
  font: [number, number];
  /** Turn of the whole ring (radians), so no ball sits right behind the
   * core. */
  tilt?: number;
  /** Where the core sits, from the top of the oval. */
  coreTop?: string;
  /** "back": names show at the back and fade as a ball comes forward;
   * "front": the ball in front shows its name (dark), the others fade. */
  labels: "back" | "front";
  labelClass?: string;
}

interface OrbitRingProps {
  /** Name of the radio group. */
  label: string;
  items: OrbitItem[];
  /** Index of the ball in front. */
  current: number;
  onPick: (i: number) => void;
  /** In the middle of the oval (decoration). */
  core: React.ReactNode;
  geometry: OrbitGeometry;
  "data-guide"?: string;
}

const SPIN_MS = 700;
/** Gear teeth per item turned (one click each). */
const TEETH = 9;
const ease = (k: number) =>
  k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

// Balls riding an oval around a core; the chosen one is in front, large.
// Picking another turns the ring the short way, with a gear sound (a click
// per tooth, a clack when it stops; silent with reduced motion). A radio
// group: ← → (and ↑ ↓) move the choice, focus follows it. Shared by
// Rencana's steps and Menyimak's stages.
const OrbitRing = ({
  label,
  items,
  current,
  onPick,
  core,
  geometry: g,
  ...rest
}: OrbitRingProps) => {
  const count = items.length;
  const [rot, setRot] = useState(current);
  const rotRef = useRef(current);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = current;
    const from = rotRef.current;
    const d = ((((target - from) % count) + count * 1.5) % count) - count / 2;
    const still = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const t0 = performance.now();
    const teethAll = Math.round(Math.abs(d) * TEETH);
    let teeth = 0;
    let raf = 0;
    const step = (now: number) => {
      const k = still ? 1 : Math.min(1, (now - t0) / SPIN_MS);
      rotRef.current = k < 1 ? from + d * ease(k) : target;
      setRot(rotRef.current);
      if (d !== 0 && !still) {
        const passed = Math.floor(
          Math.abs(rotRef.current - from) * TEETH + 1e-6,
        );
        while (teeth < passed && teeth < teethAll - 1) {
          teeth++;
          gearClick();
        }
      }
      if (k < 1) raf = requestAnimationFrame(step);
      else if (d !== 0 && !still) gearClick(true);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [current, count]);

  // Keys move the choice; focus follows it (roving tab stop).
  useEffect(() => {
    const el = groupRef.current;
    if (el?.contains(document.activeElement))
      el.querySelector<HTMLElement>(`[data-i="${current}"]`)?.focus();
  }, [current]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      e.key
    ];
    if (!step) return;
    e.preventDefault();
    onPick((current + step + count) % count);
  };

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={label}
      data-guide={rest["data-guide"]}
      onKeyDown={onKeyDown}
      className="relative mx-auto"
      style={{ width: g.width, height: g.height, margin: g.margin }}
    >
      <span
        aria-hidden
        // Desktop Terang: a hairline oval, as in the mock.
        className="absolute inset-0 rounded-[50%] border-2 border-line md:flat:border"
        style={{
          maskImage: "linear-gradient(to bottom, rgb(0 0 0 / .3), #000 65%)",
        }}
      />
      <span
        aria-hidden
        className="absolute inset-0 rounded-[50%] border-2 border-accent opacity-60 md:flat:border-[1.5px]"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 50%, #000)",
        }}
      />
      <span
        className="absolute left-1/2 z-[5] -translate-1/2"
        style={{ top: g.coreTop ?? "42%" }}
      >
        {core}
      </span>

      {items.map((it, i) => {
        const a =
          Math.PI / 2 - (g.tilt ?? 0) - ((i - rot) * 2 * Math.PI) / count;
        const t = (Math.sin(a) + 1) / 2;
        const size = g.small + (g.big - g.small) * t;
        const front = i === current;
        const labelOpacity =
          g.labels === "back"
            ? Math.max(0, Math.min(1, (0.55 - t) / 0.25))
            : Math.max(0, Math.min(1, (t - 0.45) / 0.25));
        return (
          <button
            key={it.key}
            type="button"
            role="radio"
            data-i={i}
            aria-checked={front}
            aria-disabled={it.disabled || undefined}
            aria-label={it.ariaLabel}
            tabIndex={front ? 0 : -1}
            onClick={() => onPick(i)}
            className={classNames(
              "absolute isolate flex -translate-1/2 cursor-pointer items-center justify-center rounded-full p-0 font-black focus-ring",
              it.className(front),
            )}
            style={{
              left: `${50 + 50 * Math.cos(a)}%`,
              top: `${50 + 50 * Math.sin(a)}%`,
              width: size,
              height: size,
              fontSize: g.font[0] + g.font[1] * t,
              zIndex: Math.round(t * 10),
              filter: `saturate(${0.6 + 0.4 * t})`,
              ...it.style,
            }}
          >
            {/* A tap target of 44px even when the ball is drawn smaller. */}
            <span
              aria-hidden
              className="absolute top-1/2 left-1/2 size-11 -translate-1/2"
            />
            {it.children(front)}
            <span
              aria-hidden
              className={classNames(
                "pointer-events-none absolute top-full flex flex-col items-center leading-tight font-bold whitespace-nowrap",
                g.labels === "front" && front ? "text-ink" : "text-ink-3",
                g.labelClass,
              )}
              style={{ opacity: labelOpacity }}
            >
              {it.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default OrbitRing;
