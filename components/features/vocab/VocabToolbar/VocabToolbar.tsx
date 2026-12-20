"use client";

import classNames from "classnames";
import React, { useState } from "react";
import { LuCheck } from "react-icons/lu";

import WordForm from "@/components/features/vocab/WordForm/WordForm";
import Button from "@/components/ui/button";
import Flag from "@/components/ui/flag";
import LineTabs from "@/components/ui/line-tabs";
import Sheet from "@/components/ui/sheet";
import { tujuanLabel } from "@/const/tujuan.constant";
import { TYPES } from "@/const/vocab-types.constant";
import type { LevelData } from "@/lib/helpers/level-data.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import type { PlanRow } from "@/lib/types/vocab.types";
import { useTujuan } from "@/stores/usePlanStore";
import {
  GOAL_TYPE,
  MINE_TYPE,
  SHARED_TYPE,
  useVocabUiStore,
} from "@/stores/useVocabUiStore";

interface Props {
  counts: Record<string, number>;
  plan: PlanRow[];
  data: LevelData;
}

// One on/off row in the "Mode" sheet; the box shows ✓ when on.
const ModeRow = ({
  on,
  title,
  hint,
  onClick,
}: {
  on: boolean;
  title: string;
  hint?: string;
  onClick: () => void;
}) => (
  <button
    type="button"
    aria-pressed={on}
    onClick={onClick}
    className={classNames(
      "flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-lg border-2 px-4 py-3 text-left focus-ring",
      on
        ? "border-accent-line bg-accent-tint"
        : "border-line bg-surface hover:bg-sunken",
    )}
  >
    <span
      aria-hidden
      className={classNames(
        "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2",
        on
          ? "border-accent-edge bg-accent text-on-accent"
          : "border-control bg-surface",
      )}
    >
      {on && <LuCheck size={16} />}
    </span>
    <span className="flex min-w-0 flex-col">
      <span
        className={classNames(
          "text-[15px] font-semibold",
          on ? "text-accent-edge" : "text-ink",
        )}
      >
        {title}
      </span>
      {hint && (
        <span className="text-[13px] leading-[18px] font-medium text-ink-2">
          {hint}
        </span>
      )}
    </span>
  </button>
);

/** "Semua", the goal pack (label = the goal), each word type, then the learner's own cards. */
const TYPE_TABS: [string, string][] = [
  ["all", "Semua"],
  [GOAL_TYPE, ""],
  ...Object.keys(TYPES).map((k) => [k, TYPES[k].label] as [string, string]),
  [SHARED_TYPE, "Dari bacaan"],
  [MINE_TYPE, "Kataku (pribadi)"],
];

/** Test mode's name: what it hides depends on the direction. */
export const quizTitleOf = (flip: boolean) =>
  flip ? "Mode tes · sembunyikan kata Inggris" : "Mode tes · sembunyikan arti";

// Kosakata controls (≥700px): the word types as tabs, the card direction and
// "Mode · N" (test mode, hide known, in a sheet) at the row's end, and a
// line naming what is active. Sticks under the top bar while scrolling;
// the Kataku edit form stays outside the sticky part so it never covers the
// screen. New words are added by an admin (Admin › Kosakata), not here.
const VocabToolbar = React.memo(({ counts, plan, data }: Props) => {
  const type = useVocabUiStore((s) => s.type);
  const hideKnown = useVocabUiStore((s) => s.hideKnown);
  const quiz = useVocabUiStore((s) => s.quiz);
  const flip = useVocabUiStore((s) => s.flip);
  const form = useVocabUiStore((s) => s.form);
  const ui = useVocabUiStore.getState;
  const [sheet, setSheet] = useState<"mode" | null>(null);
  const phone = useMediaQuery("(width < 43.75rem)");
  const goalLabel = tujuanLabel(useTujuan());

  const quizTitle = quizTitleOf(flip);
  // The direction has its own control at the row's end (wider screens).
  const modeCount = [quiz, hideKnown].filter(Boolean).length;
  const active = [
    quiz && quizTitle,
    // Phones name the direction here; wider, its control shows it.
    phone && flip && "Indo → Inggris",
    hideKnown && "Sembunyikan yang hafal",
    // Wider, the word type is the tab that is on; Kataku still says it
    // spans every week.
    type === MINE_TYPE || type === SHARED_TYPE
      ? phone
        ? `${type === MINE_TYPE ? "Kataku (pribadi)" : "Dari bacaan"} · semua minggu`
        : "semua minggu"
      : phone && type === GOAL_TYPE
        ? goalLabel
        : phone && type !== "all" && TYPES[type]?.label,
  ].filter(Boolean) as string[];

  return (
    <>
      <div
        data-vocab-toolbar
        // Phones: not a bar, just the line naming what's on (the controls
        // are in the cover's "Mode & jenis").
        className={classNames(
          "sticky top-[var(--shell-top,0px)] z-20 -mx-5 flex flex-col gap-2 bg-paper px-5 pt-1 pb-2 notebook-lines max-md:static max-md:mx-0 max-md:border-0 max-md:bg-transparent max-md:p-0",
          // Wider: room above (under the page tabs) and below, and a soft
          // shadow so the cards passing under it don't look cut off.
          "md:-mx-2 md:px-2 md:pt-3 md:pb-3 md:shadow-[0_10px_12px_-12px_rgb(31_30_29/0.28)]",
          active.length === 0 && "max-md:hidden",
        )}
      >
        {/* Wider: the word types as tabs; at the end of the row the card
            direction and the other modes. */}
        {!phone && (
          <LineTabs
            label="Jenis kata"
            value={type}
            onChange={(k) => ui().setType(k)}
            // No goal tab while the packs are not loaded (offline).
            items={TYPE_TABS.filter(
              ([k]) => (k !== GOAL_TYPE && k !== SHARED_TYPE) || counts[k] > 0,
            ).map(([k, label]) => ({
              id: k,
              label: (
                <>
                  {k === GOAL_TYPE ? goalLabel : label}
                  <span className="ml-1.5 text-[11px] font-semibold text-ink-3 tabular-nums">
                    {counts[k] || 0}
                  </span>
                </>
              ),
            }))}
            aside={
              <span className="flex items-center gap-2">
                <span
                  role="group"
                  aria-label="Arah kartu"
                  data-guide="arah-kartu"
                  className="flex rounded-lg bg-sunken p-[3px]"
                >
                  {[false, true].map((f) => (
                    <button
                      key={String(f)}
                      type="button"
                      aria-pressed={flip === f}
                      // Flags show the direction; the name says it in words.
                      aria-label={f ? "Indo → Inggris" : "Inggris → Indo"}
                      title={f ? "Indo → Inggris" : "Inggris → Indo"}
                      onClick={() => ui().setFlip(f)}
                      className={classNames(
                        "flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] font-bold focus-ring transition-colors",
                        flip === f
                          ? "bg-surface text-ink shadow-raised"
                          : "text-ink-3 opacity-60 grayscale-[.4] hover:opacity-100",
                      )}
                    >
                      <Flag code={f ? "id" : "gb"} />
                      <span aria-hidden>→</span>
                      <Flag code={f ? "gb" : "id"} />
                    </button>
                  ))}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  aria-haspopup="dialog"
                  data-guide="mode-belajar"
                  onClick={() => setSheet("mode")}
                  className="shrink-0"
                >
                  Mode · {modeCount}
                </Button>
              </span>
            }
          />
        )}
        {active.length > 0 && (
          <span className="text-[13px] leading-[18px] font-semibold text-ink-2 max-md:font-extrabold">
            {active.join(" · ")}
          </span>
        )}
      </div>

      {sheet === "mode" && (
        <Sheet label="Mode belajar" onClose={() => setSheet(null)}>
          <div className="flex flex-col gap-2 pb-2">
            <ModeRow
              on={quiz}
              title={quizTitle}
              onClick={() => ui().setQuiz(!quiz)}
            />
            <ModeRow
              on={hideKnown}
              title="Sembunyikan yang hafal"
              onClick={() => ui().setHideKnown(!hideKnown)}
            />
          </div>
        </Sheet>
      )}

      {form && <WordForm plan={plan} data={data} />}
    </>
  );
});

VocabToolbar.displayName = "VocabToolbar";

export default VocabToolbar;
