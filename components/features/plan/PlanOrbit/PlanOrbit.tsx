"use client";

import Link from "next/link";
import React from "react";
import type { IconType } from "react-icons";
import {
  LuBookOpen,
  LuCheck,
  LuCirclePlus,
  LuHeadphones,
  LuListChecks,
  LuMessagesSquare,
  LuNewspaper,
  LuPencil,
  LuPuzzle,
  LuRotateCcw,
} from "react-icons/lu";

import Gegi, { type GegiMood } from "@/components/brand/Gegi";
import Button from "@/components/ui/button";
import OrbitArrow from "@/components/ui/orbit/OrbitArrow";
import OrbitRing from "@/components/ui/orbit/OrbitRing";
import TextButton from "@/components/ui/text-button";
import { CHECKPOINT, type LangkahId } from "@/const/rencana.config";
import type { HasilHari, StatusLangkah } from "@/lib/rencana/evaluasi";

// Each step: its icon and its pastel (the ball's colour until it's done).
const LOOK: Record<LangkahId, { icon: IconType; ball: string }> = {
  ulang: { icon: LuRotateCcw, ball: "#d97757" },
  kata: { icon: LuBookOpen, ball: "#8fa8d9" },
  masuk: { icon: LuNewspaper, ball: "#c9a6d6" },
  bentuk: { icon: LuPuzzle, ball: "#e2b35c" },
  pakai: { icon: LuPencil, ball: "#7fb89a" },
  lancar: { icon: LuHeadphones, ball: "#e48fa6" },
  ekstra_masuk: { icon: LuCirclePlus, ball: "#7fbcc4" },
  ekstra_main_peran: { icon: LuMessagesSquare, ball: "#e8a06a" },
  tes: { icon: LuListChecks, ball: "#9fb3e6" },
};

const titleOf = (l: StatusLangkah) =>
  `${l.judul}${l.progres && !l.selesai ? ` · ${l.progres.n}/${l.progres.dari}` : ""}`;

interface PlanOrbitProps {
  hari: HasilHari;
  /** The step in front; null = the next one to do. */
  current: LangkahId | null;
  onPick: (id: LangkahId) => void;
  /** The sentence form, shown in place of "Buka" while the Pakai
   * (sentences) step is in front. */
  pakai?: React.ReactNode;
  /** Gegi's face in the core. */
  mood?: GegiMood;
  onOpen: (l: StatusLangkah) => void;
  onSkip: (l: StatusLangkah) => void;
}

// Rencana ≥700px: today's steps ride an oval around Gegi; the chosen one
// is in front (at first, the next step to do), with its text, its
// alternative and "Buka" under the oval (for the sentence step: the form
// itself). Done steps are green with a ✓.
const PlanOrbit = ({
  hari,
  current,
  onPick,
  pakai,
  mood = "biasa",
  onOpen,
  onSkip,
}: PlanOrbitProps) => {
  const steps = hari.langkah;
  const nextAt = Math.max(0, steps.indexOf(hari.berikutnya!));
  const at = steps.findIndex((x) => x.id === current);
  const cur = at >= 0 ? at : nextAt;
  const setCur = (i: number) => onPick(steps[i].id);
  // Gegi pulses once when the steps change.
  const ids = steps.map((x) => x.id).join();
  const n = steps.length;
  const l = steps[Math.min(cur, n - 1)];
  if (!l) return null;

  return (
    // Phones: clipped at the screen's edges. A ball bouncing past one would
    // widen the page for a moment, and the bottom nav would jump with it.
    <div className="flex flex-col max-md:-mx-5 max-md:overflow-x-clip max-md:px-5">
      <OrbitRing
        label="Langkah hari ini"
        animateItems
        data-guide="langkah-hari-ini"
        current={Math.min(cur, n - 1)}
        onPick={setCur}
        core={
          // Remounted when the steps change, so Gegi pulses once as balls
          // go in and out.
          <span
            key={ids}
            className="relative block animate-[logo-burp_.5s_cubic-bezier(.3,1.6,.5,1)]"
          >
            <span className="block animate-[logo-float_3.4s_ease-in-out_infinite]">
              <Gegi mood={mood} size={100} />
            </span>
            <span
              aria-hidden
              className="absolute top-[calc(100%-2px)] right-[26%] left-[26%] h-2 animate-[logo-shadow_3.4s_ease-in-out_infinite] rounded-[50%] bg-[radial-gradient(closest-side,rgb(20_30_50/.26),transparent)]"
            />
          </span>
        }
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
          labelClass: "mt-2.5 text-[11.5px]",
        }}
        items={steps.map((s) => {
          const { icon: Icon, ball } = LOOK[s.id];
          return {
            key: s.id,
            ariaLabel: `${titleOf(s)}${s.selesai ? ", selesai" : ""}`,
            className: (front) =>
              `orb-ball text-white ${front ? "orb-ring!" : ""}`,
            style: {
              "--ball": s.selesai ? "var(--color-ok)" : ball,
            } as React.CSSProperties,
            children: () =>
              s.selesai ? (
                <LuCheck aria-hidden className="size-[46%]" />
              ) : (
                <Icon aria-hidden className="size-[46%]" />
              ),
            label: s.judul,
          };
        })}
      />

      <div className="mx-auto flex w-full max-w-[600px] items-center gap-3.5">
        <OrbitArrow
          label="Langkah sebelumnya"
          dir="prev"
          phone={false}
          onClick={() => setCur((cur - 1 + n) % n)}
        />
        <div
          aria-live="polite"
          className="flex min-w-0 flex-1 flex-col items-center gap-1 text-center"
        >
          <span className="text-[15.5px] font-extrabold text-ink">
            {titleOf(l)}
          </span>
          <span className="min-h-[1.5em] text-[12.5px] leading-normal font-medium text-ink-2">
            {l.isi}
          </span>
          {l.checkpoint && (
            <span className="text-[12px] font-semibold text-ink-3">
              Ikut checkpoint ·{" "}
              {CHECKPOINT.find((c) => c.id === l.checkpoint)?.judul}
            </span>
          )}
          {!l.selesai && (l.alternatif || l.lewati) && (
            <span className="flex flex-wrap justify-center gap-x-4 gap-y-1">
              {l.alternatif && (
                <Link
                  href={l.alternatif.tautan}
                  className="text-[12.5px] font-semibold text-accent-edge focus-ring hover:underline"
                >
                  {l.alternatif.judul} →
                </Link>
              )}
              {l.lewati && (
                <TextButton onClick={() => onSkip(l)}>{l.lewati}</TextButton>
              )}
            </span>
          )}
        </div>
        <OrbitArrow
          label="Langkah berikutnya"
          dir="next"
          phone={false}
          onClick={() => setCur((cur + 1) % n)}
        />
      </div>

      {pakai && l.aksi === "pakai_kalimat" ? (
        <div className="mt-4">{pakai}</div>
      ) : (
        <div className="mt-4 flex justify-center">
          {l.selesai ? (
            <span className="inline-flex min-h-10 items-center gap-1.5 text-[13.5px] font-bold text-ok">
              <LuCheck aria-hidden size={16} />
              Selesai
            </span>
          ) : (
            <Button
              variant="dark"
              className="min-w-[180px]"
              onClick={() => onOpen(l)}
            >
              Buka
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default PlanOrbit;
