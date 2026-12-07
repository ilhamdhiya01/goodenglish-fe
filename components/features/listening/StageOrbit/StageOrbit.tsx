"use client";

import classNames from "classnames";
import React from "react";

import Button from "@/components/ui/button";
import OrbitArrow from "@/components/ui/orbit/OrbitArrow";
import OrbitRing from "@/components/ui/orbit/OrbitRing";
import { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import { PASS_RATE } from "@/lib/helpers/listening.helper";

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
  const count = stages.length;
  const wrap = (n: number) => ((n - 1 + count) % count) + 1;
  const cur = stages[current - 1];
  const locked = current > unlocked;
  const score = scores[current] ?? null;
  const good = (s: number) => s >= PASS_RATE * 100;

  // Every screen: no box, the same size and place as Rencana's orbit.
  return (
    <div className="flex flex-col gap-0">
      <OrbitRing
        label="Tahap"
        // As on Rencana, the balls come out of the core.
        animateItems
        current={current - 1}
        onPick={(i) => onPick(i + 1)}
        core={<PulseOrb size={56} playing />}
        geometry={{
          // Phones: room at the sides for the balls; wider screens: 460px.
          width: "min(92%, 460px)",
          height: 150,
          margin: "26px auto 66px",
          small: 26,
          big: 54,
          font: [13, 8],
          tilt: 0.5,
          coreTop: "46%",
          labels: "front",
          // Phones: a side ball's long label ("Panjang & cepat") runs off screen.
          labelClass:
            "mt-2.5 text-[11.5px] max-md:[[aria-checked=false]>&]:hidden",
        }}
        items={stages.map((s) => {
          const isLocked = s.n > unlocked;
          const sc = scores[s.n] ?? null;
          const ball =
            isLocked || sc == null
              ? undefined
              : good(sc)
                ? "var(--color-ok)"
                : "var(--color-warn)";
          return {
            key: String(s.n),
            ariaLabel: `Tahap ${s.n} · ${s.label}${sc == null ? "" : `, terakhir ${sc}%`}`,
            disabled: isLocked,
            className: (front) =>
              classNames(
                isLocked
                  ? "border-2 border-dashed border-orbit-edge bg-orbit-well text-ink-3"
                  : sc == null
                    ? "text-ink orb-ball-raise"
                    : "text-orbit-on orb-ball",
                front && !isLocked && "orb-ring!",
              ),
            style: { "--ball": ball } as React.CSSProperties,
            children: (front) => (
              <>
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
              </>
            ),
            label: (
              <>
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
              </>
            ),
          };
        })}
      />

      <div className="mx-auto flex w-full max-w-[600px] items-center gap-3.5">
        <OrbitArrow
          label="Tahap sebelumnya"
          dir="prev"
          phone={false}
          onClick={() => onPick(wrap(current - 1))}
        />
        <div
          aria-live="polite"
          className="flex min-w-0 flex-1 flex-col items-center gap-1 text-center"
        >
          <span className="text-[15.5px] font-extrabold text-ink">
            Tahap {cur.n} · {cur.label}
          </span>
          <span className="block min-h-[1.5em] text-[12.5px] leading-normal font-medium text-ink-2">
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
        <OrbitArrow
          label="Tahap berikutnya"
          dir="next"
          phone={false}
          onClick={() => onPick(wrap(current + 1))}
        />
      </div>

      <div className="mt-4 flex flex-col items-center gap-2.5">
        <Button
          variant="dark"
          disabled={locked}
          aria-label={`Mulai tahap ${current}`}
          className="min-w-[180px]"
          onClick={() => !locked && onStart(current)}
        >
          Mulai
        </Button>
        <span className="text-[12px] font-semibold text-ink-3">{meta}</span>
      </div>
    </div>
  );
};

export default StageOrbit;
