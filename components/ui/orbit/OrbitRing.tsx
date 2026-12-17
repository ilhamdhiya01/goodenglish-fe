"use client";

import classNames from "classnames";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

import { gearClick, warmGear } from "@/lib/sound/gear";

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
  /** When the balls change (Rencana's duration), animate them as in the
   * mock: see `move` below. */
  animateItems?: boolean;
  "data-guide"?: string;
}

const SPIN_MS = 700;
/** Gear teeth per item turned (one click each). */
const TEETH = 9;
const ease = (k: number) =>
  k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const easeIn = (k: number) => k * k * k;
/** Past the end and back: the bounce of a ball reaching the oval. */
const easeBack = (k: number) =>
  1 + 2.9 * Math.pow(k - 1, 3) + 1.9 * Math.pow(k - 1, 2);
const clamp = (k: number) => Math.max(0, Math.min(1, k));
/** The short way round from one angle to another. */
const near = (d: number) =>
  ((((d + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;

interface Move {
  /** New balls, in the order they come out. */
  enter: Record<string, number>;
  /** Balls that stay: how far (radians) they were from their new place. */
  glide: Record<string, number>;
  hadOld: boolean;
  /** Balls that left, where they were. */
  ghosts: { item: OrbitItem; a: number }[];
}

/** A ball's place, written straight to the DOM during an animation. */
const setStyle = (node: HTMLElement, style: React.CSSProperties) =>
  Object.assign(node.style, {
    left: style.left,
    top: style.top,
    width: `${style.width}px`,
    height: `${style.height}px`,
    fontSize: `${style.fontSize}px`,
    zIndex: String(style.zIndex),
    opacity: String(style.opacity),
    filter: style.filter,
  });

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
  animateItems = false,
  ...rest
}: OrbitRingProps) => {
  const count = items.length;
  const [rot, setRot] = useState(current);
  const rotRef = useRef(current);
  const groupRef = useRef<HTMLDivElement>(null);
  const ballRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const nameRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const ghostRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const coreTop = parseFloat(g.coreTop ?? "42%");
  const angleOf = (i: number, n: number, r: number) =>
    Math.PI / 2 - (g.tilt ?? 0) - ((i - r) * 2 * Math.PI) / n;

  // animateItems (the mock's engine): when the balls change, the ones that
  // stay glide along the oval to their new places, new ones come out from
  // behind the core one after another and bounce, the ones that left are
  // drawn back into it. `el` = ms since the change. Like a turn, each frame
  // is written straight to the DOM (paintMove, with elRef); React renders
  // only at the start (el = 0) and the end, not ~90 times.
  const [seen, setSeen] = useState<OrbitItem[]>([]);
  const [move, setMove] = useState<Move | null>(null);
  const [el, setEl] = useState(0);
  const elRef = useRef(0);
  const keys = items.map((it) => it.key).join();
  if (animateItems && keys !== seen.map((it) => it.key).join()) {
    const old = seen;
    const enter: Record<string, number> = {};
    const glide: Record<string, number> = {};
    let j = 0;
    items.forEach((it, i) => {
      const was = old.findIndex((o) => o.key === it.key);
      if (was < 0) enter[it.key] = j++;
      else
        glide[it.key] = near(
          angleOf(was, old.length, rot) - angleOf(i, count, rot),
        );
    });
    setMove({
      enter,
      glide,
      hadOld: old.length > 0,
      ghosts: old
        .map((item, i) => ({ item, a: angleOf(i, old.length, rot) }))
        .filter((x) => !items.some((it) => it.key === x.item.key)),
    });
    setEl(0);
    setSeen(items);
  }

  /** A ball at angle a, m of the way out from the core, at scale k. */
  const place = (a: number, m: number, k: number) => {
    const t = (Math.sin(a) + 1) / 2;
    const size = (g.small + (g.big - g.small) * t) * Math.max(0, k);
    return {
      t,
      out: m >= 0.98,
      style: {
        left: `${50 + 50 * Math.cos(a) * m}%`,
        top: `${coreTop + (50 + 50 * Math.sin(a) - coreTop) * m}%`,
        width: size,
        height: size,
        fontSize: (g.font[0] + g.font[1] * t) * Math.max(0, Math.min(1, k)),
        // On its way out or in, a ball passes behind the core.
        zIndex: m < 0.55 ? -1 : Math.round(t * 10),
        opacity: Math.min(1, Math.max(0, k) * 1.3),
        filter: `saturate(${0.6 + 0.4 * t})`,
      } as React.CSSProperties,
    };
  };
  const placeItem = (key: string, i: number, r = rot, e = el) => {
    let a = angleOf(i, count, r);
    let m = 1;
    if (move) {
      if (key in move.enter) {
        const delay = (move.hadOld ? 260 : 120) + move.enter[key] * 95;
        m = easeBack(clamp((e - delay) / 620));
      } else if (key in move.glide)
        a += move.glide[key] * (1 - ease(clamp((e - 120) / 760)));
    }
    return place(a, Math.min(m, 1.2), m);
  };

  /** How far a ball that left is still out of the core. */
  const ghostK = (j: number, e = el) => 1 - easeIn(clamp((e - j * 70) / 460));

  const labelOpacityOf = (t: number) =>
    g.labels === "back"
      ? Math.max(0, Math.min(1, (0.55 - t) / 0.25))
      : Math.max(0, Math.min(1, (t - 0.45) / 0.25));
  // A turn writes the balls' places straight to the DOM each frame instead
  // of re-rendering the whole ring (balls and their contents) 40+ times.
  const paintRef = useRef<() => void>(() => {});
  const paintMoveRef = useRef<() => void>(() => {});
  const paintBalls = () =>
    items.forEach((it, i) => {
      const ball = ballRefs.current[i];
      if (!ball) return;
      const { t, out, style } = placeItem(
        it.key,
        i,
        rotRef.current,
        elRef.current,
      );
      setStyle(ball, style);
      const name = nameRefs.current[i];
      if (name) name.style.opacity = String(out ? labelOpacityOf(t) : 0);
    });
  const paint = () => {
    if (move) return setRot(rotRef.current);
    paintBalls();
  };
  const paintMove = () => {
    paintBalls();
    move?.ghosts.forEach(({ a }, j) => {
      const ghost = ghostRefs.current[j];
      const k = ghostK(j, elRef.current);
      if (ghost) setStyle(ghost, place(a, k, k).style);
    });
  };
  useLayoutEffect(() => {
    paintRef.current = paint;
    paintMoveRef.current = paintMove;
  });
  useLayoutEffect(() => {
    if (!move) return;
    elRef.current = 0;
    const still = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const t0 = performance.now();
    const end =
      (move.hadOld ? 260 : 120) + Object.keys(move.enter).length * 95 + 640;
    let raf = 0;
    const step = (now: number) => {
      const t = still ? end : now - t0;
      if (t >= end) setMove(null);
      else {
        elRef.current = t;
        paintMoveRef.current();
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [move]);
  // Any render mid-animation (a turn, a parent update) draws el = 0: put
  // the balls back where the animation is before the browser paints.
  useLayoutEffect(() => {
    if (move) paintMoveRef.current();
  });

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
      if (k < 1) paintRef.current();
      else setRot(target);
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

  // Ready the gear sound in idle time, once the page has had a press or a
  // key (browsers only let audio start after one), so the first turn
  // doesn't stutter while Web Audio starts up.
  useEffect(() => {
    // Safari has no requestIdleCallback.
    const idle = (f: () => void) =>
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(f, { timeout: 2000 })
        : setTimeout(f, 300);
    if (navigator.userActivation?.hasBeenActive) {
      idle(warmGear);
      return;
    }
    const once = () => idle(warmGear);
    const opts = { capture: true, once: true } as const;
    window.addEventListener("pointerdown", once, opts);
    window.addEventListener("keydown", once, opts);
    return () => {
      window.removeEventListener("pointerdown", once, opts);
      window.removeEventListener("keydown", once, opts);
    };
  }, []);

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
      className="relative isolate mx-auto"
      style={{
        width: g.width,
        height: g.height,
        margin: g.margin,
      }}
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

      {move?.ghosts.map(({ item, a }, j) => {
        const k = ghostK(j);
        return (
          <span
            key={item.key}
            ref={(s) => {
              ghostRefs.current[j] = s;
            }}
            aria-hidden
            className={classNames(
              "pointer-events-none absolute flex -translate-1/2 items-center justify-center rounded-full font-black",
              item.className(false),
            )}
            style={{ ...place(a, k, k).style, ...item.style }}
          >
            {item.children(false)}
          </span>
        );
      })}

      {items.map((it, i) => {
        const { t, out, style } = placeItem(it.key, i);
        const front = i === current;
        const labelOpacity = labelOpacityOf(t);
        return (
          <button
            key={it.key}
            ref={(b) => {
              ballRefs.current[i] = b;
            }}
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
            style={{ ...style, ...it.style }}
          >
            {/* A tap target of 44px even when the ball is drawn smaller. */}
            <span
              aria-hidden
              className="absolute top-1/2 left-1/2 size-11 -translate-1/2"
            />
            {it.children(front)}
            <span
              aria-hidden
              ref={(n) => {
                nameRefs.current[i] = n;
              }}
              className={classNames(
                "pointer-events-none absolute top-full flex flex-col items-center leading-tight font-bold whitespace-nowrap",
                g.labels === "front" && front ? "text-ink" : "text-ink-3",
                g.labelClass,
              )}
              style={{ opacity: out ? labelOpacity : 0 }}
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
