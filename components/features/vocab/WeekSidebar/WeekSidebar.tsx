"use client";

import React from "react";
import { LuCheck } from "react-icons/lu";

import ListItem from "@/components/shared/patterns/list-item";
import SectionLabel from "@/components/ui/section-label";
import { levelName } from "@/const/levels.constant";
import type { LevelData } from "@/lib/helpers/level-data.helper";
import { itemKey } from "@/lib/helpers/storage.helper";
import { useLevelStore } from "@/stores/useLevelStore";
import { useProgressStore } from "@/stores/useProgressStore";
import { useVocabUiStore } from "@/stores/useVocabUiStore";

interface Props {
  data: LevelData;
  /** Called after a week is picked (the phone sheet closes). */
  onPicked?: () => void;
  /** Hide the "Rencana belajar" label (the sheet has its own title). */
  bare?: boolean;
  /** Leave out the open week (it is shown above the list) and name the
   * list "Pindah minggu" (Rencana's "Minggu ini"). */
  others?: boolean;
  /** Shorter rows (the Kosakata aside on wider screens). */
  compact?: boolean;
}

// "Rencana belajar": the weeks of this level with known / total per week.
// The open week is the active row; weeks without material yet are muted.
const WeekSidebar = React.memo(
  ({ data, onPicked, bare, others, compact }: Props) => {
    const level = useLevelStore((s) => s.level);
    const week = useLevelStore((s) => s.week);
    const setWeek = useLevelStore((s) => s.setWeek);
    const known = useProgressStore((s) => s.known);
    const resetBrowse = useVocabUiStore((s) => s.resetBrowse);
    const { plan, V } = data;

    return (
      <nav
        aria-label={others ? "Pindah minggu" : "Daftar minggu"}
        className="flex flex-col gap-1"
      >
        {!bare && (
          <SectionLabel
            className={compact ? "px-1 pb-1 text-[11px]!" : "px-1 pb-1.5"}
          >
            Rencana belajar · {levelName(level)}
          </SectionLabel>
        )}
        {plan.map(([n, title, tense]) => {
          if (others && n === week) return null;
          const wd = V[String(n)];
          const ready = !!wd;
          const kn = ready
            ? wd.items.filter((it) => known[itemKey(level, n, it[0], it[1])])
                .length
            : 0;
          const tot = ready ? wd.items.length : 0;
          return (
            <ListItem
              key={n}
              className={
                compact
                  ? "min-h-0! py-1.5! text-[13px]! leading-[18px]!"
                  : undefined
              }
              active={week === n}
              muted={!ready}
              trailing={
                !ready ? (
                  "segera"
                ) : kn === tot ? (
                  <LuCheck aria-label="Semua hafal" size={16} />
                ) : (
                  `${kn}/${tot}`
                )
              }
              onClick={() => {
                setWeek(n);
                resetBrowse();
                onPicked?.();
              }}
            >
              <span className="flex flex-col">
                <span>
                  {n} · {title}
                </span>
                <span className="text-xs leading-4 font-medium max-md:text-[13px] max-md:leading-[18px] max-md:font-normal max-md:text-ink-2">
                  {tense}
                </span>
              </span>
            </ListItem>
          );
        })}
      </nav>
    );
  },
);

WeekSidebar.displayName = "WeekSidebar";

export default WeekSidebar;
