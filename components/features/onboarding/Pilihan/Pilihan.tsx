import classNames from "classnames";
import React from "react";
import { LuCheck } from "react-icons/lu";

interface PilihanProps {
  on: boolean;
  onClick: () => void;
  title: string;
  desc?: string;
  icon?: React.ReactNode;
  /** Desktop grid: the icon above the words (cards side by side). */
  stack?: boolean;
}

// One option card of the first-run flow and Pengaturan › Tujuan belajar:
// title and a line under it; the chosen one is tinted and aria-pressed.
const Pilihan = ({ on, onClick, title, desc, icon, stack }: PilihanProps) => (
  <button
    type="button"
    aria-pressed={on}
    onClick={onClick}
    className={classNames(
      "flex w-full cursor-pointer gap-3.5 rounded-lg border-2 px-4 py-3.5 text-left focus-ring flat:border",
      // Grid: icon and mark on the first line, the words under them.
      stack ? "items-start md:flex-wrap md:gap-y-3" : "items-start",
      on
        ? "border-accent bg-accent-wash"
        : "border-line bg-surface hover:bg-sunken",
    )}
  >
    {icon && (
      <span
        aria-hidden
        className={classNames(
          "flex size-10 shrink-0 items-center justify-center rounded-md",
          on ? "bg-accent-tint text-accent-edge" : "bg-sunken text-ink-2",
        )}
      >
        {icon}
      </span>
    )}
    <span
      className={classNames(
        "flex min-w-0 flex-1 flex-col gap-1",
        stack && "md:order-last md:basis-full",
      )}
    >
      <span className="text-base font-bold text-ink">{title}</span>
      {desc && <span className="text-sm leading-5 text-ink-2">{desc}</span>}
    </span>
    <span
      aria-hidden
      className={classNames(
        "flex size-[22px] shrink-0 items-center justify-center rounded-full",
        stack && "md:ml-auto",
        on ? "bg-accent text-on-accent" : "border-2 border-control",
      )}
    >
      {on && <LuCheck size={14} strokeWidth={3} />}
    </span>
  </button>
);

export default Pilihan;
