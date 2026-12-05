"use client";

import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";

import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import SectionLabel from "@/components/ui/section-label";
import { PASS_RATE } from "@/lib/helpers/listening.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { gearClick } from "@/lib/sound/gear";

export interface StageInfo {
  n: number;
  label: string;
  desc: string;
}

interface StageOrbitProps {
  stages: StageInfo[];
  /** Highest open stage. */
  unlocked: number;
  /** The stage in front. */
  current: number;
  /** Newest accuracy (%) per stage; null when never done. */
  scores: Record<number, number | null>;
  /** "10 kalimat per set". */
  meta: string;
  onPick: (n: number) => void;
  onStart: (n: number) => void;
}

const SPIN_MS = 700;
/** Gear teeth per stage turned (one click each). */
const TEETH = 9;
const ease = (k: number) =>
  k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;

// Stage choice (mock Menyimak): the stages ride an oval around the voice
// ball; the chosen one is in front, large. Balls of stages done are green
// (≥ 80%) or amber, with the score under the name. Tap a ball, the arrows
// or ← → to turn it; the button starts the stage in front.
const StageOrbit = ({
  stages,
  unlocked,
  current,
  scores,
  meta,
  onPick,
  onStart,
}: StageOrbitProps) => {
  const phone = useMediaQuery("(width < 43.75rem)");
  const count = stages.length;
  const [rot, setRot] = useState(current - 1);
  const rotRef = useRef(current - 1);
  const groupRef = useRef<HTMLDivElement>(null);

  // Turn the balls along the oval to the stage in front, the short way.
  useEffect(() => {
    const target = current - 1;
    const from = rotRef.current;
    const d = ((((target - from) % count) + count * 1.5) % count) - count / 2;
    const still = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const t0 = performance.now();
    // A gear: a click per tooth the balls pass (close together while fast,
    // apart as they slow down), then a clack when they stop. Silent when
    // nothing turns (the orbit just appeared) and with reduced motion.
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
    const g = groupRef.current;
    if (g?.contains(document.activeElement))
      g.querySelector<HTMLElement>(`[data-n="${current}"]`)?.focus();
  }, [current]);

  const wrap = (n: number) => ((n - 1 + count) % count) + 1;
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      e.key
    ];
    if (!step) return;
    e.preventDefault();
    onPick(wrap(current + step));
  };

  const cur = stages[current - 1];
  const locked = current > unlocked;
  const score = scores[current] ?? null;
  const good = (s: number) => s >= PASS_RATE * 100;
  const [small, big, core] = phone ? [35, 56, 56] : [44, 74, 88];

  return (
    <>
      <Card
        plain
        pad="lg"
        // Phones: the orbit sits in the middle of the space between the tabs
        // and the start bar (top bar, title and tabs ≈ 260px; bars ≈ 160px).
        className={classNames(
          "gap-0",
          phone && "min-h-[calc(100dvh-420px)] justify-center",
        )}
      >
        <div
          className={classNames(
            "flex items-center",
            phone ? "justify-center" : "justify-between",
          )}
        >
          {!phone && <SectionLabel>Pilih tahap</SectionLabel>}
          <span className="text-[13px] font-bold text-ink-2">{meta}</span>
        </div>

        <div
          ref={groupRef}
          role="radiogroup"
          aria-label="Tahap"
          onKeyDown={onKeyDown}
          className="relative mx-auto"
          style={{
            width: phone ? "74%" : "min(100%, 540px)",
            height: phone ? 112 : 172,
            margin: phone ? "20px auto 62px" : "14px auto 78px",
          }}
        >
          <span
            aria-hidden
            className="absolute inset-0 rounded-[50%] border-2 border-line"
            style={{
              maskImage:
                "linear-gradient(to bottom, rgb(0 0 0 / .3), #000 65%)",
            }}
          />
          <span
            aria-hidden
            className="absolute inset-0 rounded-[50%] border-2 border-accent opacity-60"
            style={{
              maskImage: "linear-gradient(to bottom, transparent 50%, #000)",
            }}
          />
          <span className="absolute top-[42%] left-1/2 z-[5] -translate-1/2">
            <PulseOrb size={core} playing />
          </span>

          {stages.map((s, i) => {
            const a = Math.PI / 2 - ((i - rot) * 2 * Math.PI) / count;
            const t = (Math.sin(a) + 1) / 2;
            const size = small + (big - small) * t;
            const isLocked = s.n > unlocked;
            const sc = scores[s.n] ?? null;
            const front = s.n === current;
            const ball =
              isLocked || sc == null
                ? undefined
                : good(sc)
                  ? "var(--color-ok)"
                  : "var(--color-warn)";
            return (
              <button
                key={s.n}
                type="button"
                role="radio"
                data-n={s.n}
                aria-checked={front}
                aria-disabled={isLocked || undefined}
                aria-label={`Tahap ${s.n} · ${s.label}${sc == null ? "" : `, terakhir ${sc}%`}`}
                tabIndex={front ? 0 : -1}
                onClick={() => onPick(s.n)}
                className={classNames(
                  "absolute isolate flex -translate-1/2 cursor-pointer items-center justify-center rounded-full p-0 font-black focus-ring",
                  isLocked
                    ? "border-2 border-dashed border-orbit-edge bg-orbit-well text-ink-3"
                    : sc == null
                      ? "text-ink orb-ball-raise"
                      : "text-orbit-on orb-ball",
                )}
                style={
                  {
                    left: `${50 + 50 * Math.cos(a)}%`,
                    top: `${50 + 50 * Math.sin(a)}%`,
                    width: size,
                    height: size,
                    fontSize: (phone ? 14 : 17) + (phone ? 7 : 10) * t,
                    zIndex: Math.round(t * 10),
                    filter: `saturate(${0.6 + 0.4 * t})`,
                    "--ball": ball,
                  } as React.CSSProperties
                }
              >
                {/* A tap target of 44px even when the ball is drawn smaller. */}
                <span
                  aria-hidden
                  className="absolute top-1/2 left-1/2 size-11 -translate-1/2"
                />
                {!isLocked && sc == null && (
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 rounded-full orb-ball-accent transition-opacity duration-[450ms]"
                    style={{ opacity: front ? 1 : 0 }}
                  />
                )}
                <span
                  aria-hidden
                  className={classNames(
                    "relative",
                    "transition-colors duration-[350ms]",
                    !isLocked && sc == null && front && "text-orbit-on",
                  )}
                >
                  {s.n}
                </span>
                <span
                  aria-hidden
                  className={classNames(
                    "pointer-events-none absolute top-full flex flex-col items-center leading-tight font-bold whitespace-nowrap text-ink-3",
                    phone ? "mt-[7px] text-[12.5px]" : "mt-[9px] text-[13.5px]",
                  )}
                  style={{
                    opacity: Math.max(0, Math.min(1, (0.55 - t) / 0.25)),
                  }}
                >
                  {s.label}
                  {sc != null && (
                    <span
                      className={classNames(
                        "text-[13px] font-black",
                        good(sc) ? "text-ok" : "text-warn",
                      )}
                    >
                      {sc}%
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className={classNames(
            "mx-auto flex w-full max-w-[620px] items-center",
            phone ? "gap-2.5" : "gap-3.5",
          )}
        >
          <Arrow
            label="Tahap sebelumnya"
            phone={phone}
            onClick={() => onPick(wrap(current - 1))}
          >
            ‹
          </Arrow>
          <div
            aria-live="polite"
            className="flex min-w-0 flex-1 flex-col items-center gap-1 text-center"
          >
            <span
              className={classNames(
                "font-extrabold text-ink",
                phone ? "text-[17px]" : "text-[19px]",
              )}
            >
              Tahap {cur.n} · {cur.label}
            </span>
            <span
              className={classNames(
                "block leading-normal font-semibold text-ink-2",
                phone
                  ? "min-h-[3em] text-[13.5px]"
                  : "min-h-[3em] text-[14.5px] lg:min-h-[1.5em]",
              )}
            >
              {locked ? (
                `Terbuka setelah akurasi ≥ 80% di tahap ${current - 1}.`
              ) : (
                <>
                  {cur.desc} ·{" "}
                  {score == null ? (
                    "belum dicoba"
                  ) : (
                    <span
                      className={classNames(
                        "font-extrabold",
                        good(score) ? "text-ok" : "text-warn",
                      )}
                    >
                      terakhir {score}%
                    </span>
                  )}
                </>
              )}
            </span>
          </div>
          <Arrow
            label="Tahap berikutnya"
            phone={phone}
            onClick={() => onPick(wrap(current + 1))}
          >
            ›
          </Arrow>
        </div>

        {!phone && (
          <Button
            variant="green"
            size="lg"
            disabled={locked}
            aria-label={`Mulai tahap ${current}`}
            className="mt-5 min-w-[180px] self-center"
            onClick={() => !locked && onStart(current)}
          >
            Mulai
          </Button>
        )}
      </Card>
      {/* Phones: the start bar at the bottom. Outside the centered box, so
          its first in-place render (before it moves to the bottom) doesn't
          shift the orbit. */}
      {phone && (
        <ActionBar>
          <Button
            variant="green"
            size="lg"
            disabled={locked}
            onClick={() => !locked && onStart(current)}
          >
            Mulai tahap {current}
          </Button>
        </ActionBar>
      )}
    </>
  );
};

const Arrow = ({
  label,
  phone,
  onClick,
  children,
}: {
  label: string;
  phone: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className={classNames(
      "relative flex shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-line border-b-orbit-edge bg-orbit-raise pb-0.5 leading-none font-extrabold text-ink-2 focus-ring active:translate-y-0.5 active:border-b-2",
      phone
        ? "hit-44 size-10 border-b-[3px] text-[19px]"
        : "size-11 border-b-4 text-xl",
    )}
  >
    <span aria-hidden>{children}</span>
  </button>
);

export default StageOrbit;
