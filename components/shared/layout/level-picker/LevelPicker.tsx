"use client";

import classNames from "classnames";
import React, { useMemo, useState } from "react";
import { LuChevronDown, LuLock } from "react-icons/lu";

import Menu from "@/components/ui/menu";
import ProgressBar from "@/components/ui/progress-bar";
import Sheet from "@/components/ui/sheet";
import { levelName, LEVELS, levelShort } from "@/const/levels.constant";
import { flatten, levelData } from "@/lib/helpers/level-data.helper";
import { itemKey } from "@/lib/helpers/storage.helper";
import { useGoalPacks } from "@/lib/hooks/useGoalPacks";
import { useUnlockedLevels } from "@/lib/hooks/useUnlockedLevels";
import type { LevelId } from "@/lib/types/session.types";
import { useAccessStore } from "@/stores/useAccessStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { useTujuan } from "@/stores/usePlanStore";
import { useProgressStore } from "@/stores/useProgressStore";
import { useQuizStore } from "@/stores/useQuizStore";
import { useVocabUiStore } from "@/stores/useVocabUiStore";

interface LevelStat {
  id: string;
  name: string;
  desc: string;
  tot: number;
  kn: number;
}

// Known / total per level the token may open (levels it may not are hidden).
const useLevelStats = () => {
  const known = useProgressStore((s) => s.known);
  const custom = useProgressStore((s) => s.custom);
  const allowed = useAccessStore((s) => s.session?.levels);
  const tujuan = useTujuan();
  const packs = useGoalPacks(tujuan);
  return useMemo<LevelStat[]>(
    () =>
      LEVELS.filter(([id]) => allowed?.includes(id as never)).map(
        ([id, name, desc]) => {
          const all = flatten(levelData(id, custom, tujuan).V);
          const kn = all.filter(
            (x) => known[itemKey(id, x.w, x.it[0], x.it[1])],
          ).length;
          return { id, name, desc, tot: all.length, kn };
        },
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- packs: VOCAB_GOAL is filled in place
    [known, custom, allowed, tujuan, packs],
  );
};

const pick = (id: string) => {
  useLevelStore.getState().setLevel(id);
  // Filter pencarian Kosakata dan sesi tes ikut direset (dipanggil lewat
  // getState agar komponen ini tidak subscribe ke seluruh store UI).
  useVocabUiStore.getState().resetBrowse();
  useQuizStore.getState().close();
};

// Phones (the level sheet): name and "412/480 hafal" on one line, then the
// bar, or the lock note moved under it; the description is left out.
const LevelBody = ({ s, locked }: { s: LevelStat; locked?: boolean }) => (
  <span className="flex w-full flex-col gap-1.5">
    {locked && (
      <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-ink-2 max-md:order-last max-md:text-[13px] max-md:font-medium">
        <LuLock aria-hidden size={13} className="max-md:hidden" />
        Lulus ujian akhir level sebelumnya dulu
      </span>
    )}
    <span className="flex items-baseline justify-between gap-3">
      <span className="max-md:font-extrabold max-md:text-ink">{s.name}</span>
      <span className="text-xs font-semibold text-ink-2 tabular-nums max-md:text-[13px] max-md:font-bold">
        {s.tot ? `${s.kn}/${s.tot}` : "segera"}
        {s.tot > 0 && <span className="md:hidden"> hafal</span>}
      </span>
    </span>
    <span className="text-[13px] leading-[18px] font-medium text-ink-2 max-md:hidden">
      {s.desc}
    </span>
    {s.tot > 0 && (
      <ProgressBar
        pct={(s.kn / s.tot) * 100}
        name={`${s.name}: ${s.kn} dari ${s.tot} hafal`}
        className={classNames(
          "[&>[role=progressbar]]:h-1.5",
          locked && "max-md:hidden",
        )}
      />
    )}
  </span>
);

interface LevelPickerProps {
  /** bar: the desktop/tablet frame bar, opens a menu · phone: top bar,
   * opens a sheet. */
  variant?: "bar" | "phone";
  className?: string;
}

// Pemilih level: one button ("Pemula · Minggu 3 ▾") that opens the four
// levels with their description and known / total, as before.
const LevelPicker = React.memo(
  ({ variant = "bar", className }: LevelPickerProps) => {
    const level = useLevelStore((s) => s.level);
    const week = useLevelStore((s) => s.week);
    const stats = useLevelStats();
    // "Wajib lulus ujian": the next level waits for the exam.
    const open = useUnlockedLevels();
    const [sheet, setSheet] = useState(false);

    // Phone: just the CEFR code, the top bar has little room.
    const label = `${variant === "phone" ? levelShort(level) : levelName(level)} · M${week}`;
    const triggerCls = classNames(
      "inline-flex max-w-full min-w-0 press cursor-pointer items-center justify-between border-2 border-control bg-surface text-sm font-semibold text-ink edge focus-ring [--edge:var(--color-control)] hover:bg-sunken",
      // Phone: as small as the search and Tanya AI buttons beside it, with
      // a 44px touch area; in Terang just the words, like the icons.
      variant === "phone"
        ? "hit-44 min-h-9 gap-1.5 rounded-md px-3 max-md:text-[15px] max-md:font-bold flat:border-0 flat:bg-transparent flat:px-0"
        : // The frame bar: just the words, like the icons beside it.
          "min-h-9 gap-1.5 rounded-md border-transparent! bg-transparent! px-2.5 text-[13px] text-ink-2 shadow-none! hover:bg-sunken! hover:text-ink",
    );
    const body = (
      <>
        <span className="truncate">
          {label}
          <span className="sr-only">, pilih level</span>
        </span>
        <LuChevronDown
          aria-hidden
          size={16}
          className={classNames(
            "shrink-0",
            variant === "phone" && "text-ink-2",
          )}
        />
      </>
    );

    if (variant === "phone") {
      return (
        <>
          <button
            type="button"
            title="Pilih level"
            aria-haspopup="dialog"
            onClick={() => setSheet(true)}
            className={classNames(triggerCls, className)}
          >
            {body}
          </button>
          {sheet && (
            <Sheet label="Pilih level" onClose={() => setSheet(false)}>
              {stats.map((s) => (
                <button
                  type="button"
                  key={s.id}
                  aria-current={s.id === level ? "true" : undefined}
                  disabled={!open.includes(s.id as LevelId)}
                  onClick={() => {
                    pick(s.id);
                    setSheet(false);
                  }}
                  className={classNames(
                    "flex min-h-14 cursor-pointer items-center rounded-lg border-2 px-3.5 py-3 text-left text-[15px] font-semibold focus-ring flat:border",
                    s.id === level
                      ? "border-accent-line bg-accent-tint text-accent-edge"
                      : "border-line text-ink hover:bg-sunken",
                    "disabled:cursor-not-allowed disabled:text-ink-3 disabled:hover:bg-transparent",
                  )}
                >
                  <LevelBody s={s} locked={!open.includes(s.id as LevelId)} />
                </button>
              ))}
            </Sheet>
          )}
        </>
      );
    }

    return (
      <Menu
        label="Pilih level"
        side="bottom"
        align="end"
        className={className}
        button={(p) => (
          <button
            type="button"
            title="Pilih level"
            className={triggerCls}
            {...p}
          >
            {body}
          </button>
        )}
      >
        <div className="flex w-[320px] max-w-[80vw] flex-col gap-1">
          {stats.map((s) => (
            <Menu.Item
              key={s.id}
              selected={s.id === level}
              disabled={!open.includes(s.id as LevelId)}
              onSelect={() => pick(s.id)}
            >
              <LevelBody s={s} locked={!open.includes(s.id as LevelId)} />
            </Menu.Item>
          ))}
        </div>
      </Menu>
    );
  },
);

LevelPicker.displayName = "LevelPicker";

export default LevelPicker;
