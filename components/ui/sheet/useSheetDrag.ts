"use client";

import { useCallback, useEffect, useEffectEvent, useRef } from "react";

/** Finger travel before a touch counts as a drag; less is a tap. */
const SLOP = 6;
/** Let go past this share of the sheet's height and it closes. */
const CLOSE_AT = 0.3;
/** Or on a quick swipe down (px per ms). */
const SWIPE = 0.4;
const EASE = "cubic-bezier(0.32,0.72,0,1)";

interface Drag {
  x: number;
  y: number;
  /** Began on the handle or the title. */
  head: boolean;
  on: boolean;
  /** The last ~90ms of moves, for the speed on release. */
  trail: [time: number, y: number][];
}

/**
 * Pulling a bottom sheet down to close it, as in phone apps. The handle and
 * title always pull; the content only from its very top (else the finger
 * scrolls it), and never in a sheet to type in. The scrim fades along. `leave`
 * slides the sheet out and then calls `onLeft`; `settle` puts it back.
 */
export const useSheetDrag = ({
  typing,
  onRelease,
  onLeft,
}: {
  /** The sheet has fields to type in: only the handle and title pull. */
  typing: boolean;
  /** Pulled far enough: close (with the finger's speed) or ask first. */
  onRelease: (speed: number) => void;
  onLeft: () => void;
}) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const at = useRef(0);
  const leaving = useRef(false);
  const dragged = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const left = useRef(onLeft);
  useEffect(() => {
    left.current = onLeft;
  });
  const release = useEffectEvent(onRelease);

  const place = useCallback((y: number, ms = 0) => {
    const el = boxRef.current;
    const dim = scrimRef.current;
    if (!el || !dim) return;
    at.current = y;
    // The opening animations would win over these styles.
    el.style.animation = "none";
    dim.style.animation = "none";
    el.style.transition = ms ? `transform ${ms}ms ${EASE}` : "none";
    dim.style.transition = ms ? `opacity ${ms}ms linear` : "none";
    el.style.transform = y ? `translateY(${y}px)` : "";
    dim.style.opacity = String(
      Math.min(1, Math.max(0, 1 - y / (el.offsetHeight || 1))),
    );
  }, []);

  const settle = useCallback(() => place(0, 300), [place]);

  const leave = useCallback(
    (speed = 0) => {
      if (leaving.current) return;
      leaving.current = true;
      const el = boxRef.current;
      const still = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (!el || still) {
        left.current();
        return;
      }
      const h = el.offsetHeight;
      const ms = speed
        ? Math.max(130, Math.min(300, (h - at.current) / speed))
        : 220;
      place(h, ms);
      timer.current = setTimeout(() => left.current(), ms);
    },
    [place],
  );
  // Closed another way meanwhile (a choice in the sheet).
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const el = boxRef.current;
    const top = headRef.current;
    if (!el || !top) return;
    let drag: Drag | null = null;

    const begin = (x: number, y: number, target: Element) => {
      if (leaving.current) return;
      drag = { x, y, head: top.contains(target), on: false, trail: [] };
    };
    /** True while the sheet follows the finger. */
    const move = (x: number, y: number, target: Element) => {
      if (!drag) return false;
      if (!drag.on) {
        const dx = x - drag.x;
        const dy = y - drag.y;
        if (Math.abs(dx) < SLOP && Math.abs(dy) < SLOP) return false;
        const may =
          Math.abs(dy) > Math.abs(dx) &&
          (drag.head ||
            (!typing &&
              dy > 0 &&
              (bodyRef.current?.scrollTop ?? 0) <= 0 &&
              !target.closest("input")));
        if (!may) {
          drag = null;
          return false;
        }
        drag.on = true;
        // From where the drag was recognised, so the sheet doesn't jump.
        drag.y += Math.sign(dy) * SLOP - at.current;
      }
      const d = y - drag.y;
      // Upwards it only gives a little.
      place(d >= 0 ? d : -Math.min(28, (-d) ** 0.7));
      const now = performance.now();
      drag.trail = [...drag.trail.filter(([t]) => now - t < 90), [now, y]];
      return true;
    };
    const end = (cancelled: boolean) => {
      const d = drag;
      drag = null;
      if (!d?.on) return;
      // The click that follows a mouse drag isn't a tap on the handle.
      dragged.current = true;
      setTimeout(() => (dragged.current = false), 50);
      const [t0, y0] = d.trail[0];
      const [t1, y1] = d.trail[d.trail.length - 1];
      const speed = t1 > t0 ? (y1 - y0) / (t1 - t0) : 0;
      const far = at.current > el.offsetHeight * CLOSE_AT;
      if (!cancelled && (far ? speed > -0.2 : speed > SWIPE && at.current > 20))
        release(Math.max(speed, 1));
      else settle();
    };

    const onStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return end(true);
      const t = e.touches[0];
      begin(t.clientX, t.clientY, e.target as Element);
    };
    const onMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (move(t.clientX, t.clientY, e.target as Element) && e.cancelable)
        e.preventDefault();
    };
    const onEnd = () => end(false);
    const onCancel = () => end(true);
    // A mouse pulls by the handle and title only.
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button) return;
      const target = e.target as Element;
      begin(e.clientX, e.clientY, target);
      const follow = (m: PointerEvent) => move(m.clientX, m.clientY, target);
      window.addEventListener("pointermove", follow);
      window.addEventListener(
        "pointerup",
        () => {
          window.removeEventListener("pointermove", follow);
          end(false);
        },
        { once: true },
      );
    };
    el.addEventListener("touchstart", onStart, { passive: true });
    // Not passive: a pull must not scroll the content too.
    el.addEventListener("touchmove", onMove, { passive: false });
    el.addEventListener("touchend", onEnd);
    el.addEventListener("touchcancel", onCancel);
    top.addEventListener("pointerdown", onPointer);
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
      el.removeEventListener("touchcancel", onCancel);
      top.removeEventListener("pointerdown", onPointer);
    };
  }, [place, settle, typing]);

  return { boxRef, scrimRef, headRef, bodyRef, leave, settle, dragged };
};
