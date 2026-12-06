"use client";

import classNames from "classnames";
import React from "react";

import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import OrbitArrow from "@/components/ui/orbit/OrbitArrow";
import OrbitRing from "@/components/ui/orbit/OrbitRing";
import { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import { PASS_RATE } from "@/lib/helpers/listening.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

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
  const phone = useMediaQuery("(width < 43.75rem)");
  const count = stages.length;
  const wrap = (n: number) => ((n - 1 + count) % count) + 1;
  const cur = stages[current - 1];
  const locked = current > unlocked;
  const score = scores[current] ?? null;
  const good = (s: number) => s >= PASS_RATE * 100;
  // Wider screens: no box, the same size and place as Rencana's orbit.
  const [small, big, core] = phone ? [35, 56, 56] : [26, 54, 56];
  const Box = phone ? Card : "div";

  return (
    <>
      <Box
        {...(phone ? { plain: true, pad: "lg" as const } : {})}
        // Phones: the orbit sits in the middle of the space between the tabs
        // and the start bar (top bar, title and tabs ≈ 260px; bars ≈ 160px).
        className={classNames(
          "flex flex-col gap-0",
          phone && "min-h-[calc(100dvh-420px)] justify-center",
        )}
      >
        {/* Wider: nothing above the oval (it sits where Rencana's does);
            the set's size is under the button. */}
        {phone && (
          <div className="flex items-center justify-center">
            <span className="text-[13px] font-bold text-ink-2">{meta}</span>
          </div>
        )}

        <OrbitRing
          label="Tahap"
          // Wider: as on Rencana, the balls come out of the core.
          animateItems={!phone}
          current={current - 1}
          onPick={(i) => onPick(i + 1)}
          core={<PulseOrb size={core} playing />}
          geometry={
            phone
              ? {
                  width: "74%",
                  height: 112,
                  margin: "20px auto 62px",
                  small,
                  big,
                  font: [14, 7],
                  labels: "back",
                  labelClass: "mt-[7px] text-[12.5px]",
                }
              : {
                  width: "min(100%, 460px)",
                  height: 150,
                  margin: "26px auto 66px",
                  small,
                  big,
                  font: [13, 8],
                  tilt: 0.5,
                  coreTop: "46%",
                  labels: "front",
                  labelClass: "mt-2.5 text-[11.5px]",
                }
          }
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
                  !phone && front && !isLocked && "orb-ring!",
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

        <div
          className={classNames(
            "mx-auto flex w-full items-center",
            phone ? "max-w-[620px] gap-2.5" : "max-w-[600px] gap-3.5",
          )}
        >
          <OrbitArrow
            label="Tahap sebelumnya"
            phone={phone}
            onClick={() => onPick(wrap(current - 1))}
          >
            ‹
          </OrbitArrow>
          <div
            aria-live="polite"
            className="flex min-w-0 flex-1 flex-col items-center gap-1 text-center"
          >
            <span
              className={classNames(
                "font-extrabold text-ink",
                phone ? "text-[17px]" : "text-[15.5px]",
              )}
            >
              Tahap {cur.n} · {cur.label}
            </span>
            <span
              className={classNames(
                "block leading-normal font-semibold text-ink-2",
                phone
                  ? "min-h-[3em] text-[13.5px]"
                  : "min-h-[1.5em] text-[12.5px] font-medium",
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
          <OrbitArrow
            label="Tahap berikutnya"
            phone={phone}
            onClick={() => onPick(wrap(current + 1))}
          >
            ›
          </OrbitArrow>
        </div>

        {!phone && (
          <div className="mt-4 flex flex-col items-center gap-2.5">
            <Button
              // Ink, like Rencana's "Buka".
              variant="dark"
              disabled={locked}
              aria-label={`Mulai tahap ${current}`}
              className="min-w-[180px] border-ink! bg-ink! text-paper! hover:bg-ink-2! disabled:border-line! disabled:bg-sunken! disabled:text-ink-3!"
              onClick={() => !locked && onStart(current)}
            >
              Mulai
            </Button>
            <span className="text-[12px] font-semibold text-ink-3">{meta}</span>
          </div>
        )}
      </Box>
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

export default StageOrbit;
