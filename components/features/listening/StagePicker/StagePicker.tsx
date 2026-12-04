import classNames from "classnames";
import React from "react";
import { LuCheck, LuLock } from "react-icons/lu";

export interface StageInfo {
  n: number;
  label: string;
  desc: string;
}

interface StagePickerProps {
  stages: StageInfo[];
  /** Highest open stage. */
  unlocked: number;
  current: number;
  onPick: (n: number) => void;
  disabled?: boolean;
}

// Stage choice: open stages are buttons, locked ones say what opens them.
// Phone: full-width rows, the mark (✓ chosen, lock) on the right.
const StagePicker = ({
  stages,
  unlocked,
  current,
  onPick,
  disabled,
}: StagePickerProps) => (
  <div
    role="radiogroup"
    aria-label="Tahap"
    className="grid gap-2 md:grid-cols-3"
  >
    {stages.map((s) => {
      const locked = s.n > unlocked;
      const on = s.n === current;
      return (
        <button
          key={s.n}
          type="button"
          role="radio"
          aria-checked={on}
          aria-disabled={locked || disabled || undefined}
          onClick={() => !locked && !disabled && onPick(s.n)}
          className={classNames(
            "flex min-h-11 flex-col items-start gap-0.5 rounded-xl border-2 px-3.5 py-2.5 text-left focus-ring max-md:min-h-[60px] max-md:flex-row max-md:items-center max-md:justify-between max-md:gap-2.5 max-md:rounded-lg max-md:py-2 flat:border",
            locked
              ? "cursor-not-allowed border-dashed border-control bg-transparent text-ink-3 max-md:border-solid max-md:border-line max-md:bg-sunken max-md:text-ink-2"
              : on
                ? "cursor-pointer border-accent-line bg-accent-tint text-accent-edge max-md:text-ink"
                : "cursor-pointer border-line bg-surface text-ink hover:bg-sunken",
          )}
        >
          <span className="flex flex-col md:contents">
            <span className="flex items-center gap-1.5 text-[14px] font-bold max-md:text-[15px] max-md:font-extrabold">
              {locked && (
                <LuLock aria-hidden size={13} className="max-md:hidden" />
              )}
              Tahap {s.n} · {s.label}
            </span>
            <span className="text-[13px] leading-[17px] font-medium text-ink-2 max-md:leading-[22px] max-md:font-normal">
              {locked
                ? "Terbuka setelah akurasi ≥ 80% di tahap sebelumnya."
                : s.desc}
            </span>
          </span>
          {locked ? (
            <LuLock aria-hidden size={16} className="shrink-0 md:hidden" />
          ) : (
            on && (
              <LuCheck
                aria-hidden
                size={18}
                className="shrink-0 text-accent md:hidden"
              />
            )
          )}
        </button>
      );
    })}
  </div>
);

export default StagePicker;
