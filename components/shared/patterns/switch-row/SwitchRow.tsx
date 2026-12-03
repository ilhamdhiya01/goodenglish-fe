import classNames from "classnames";
import React from "react";

interface SwitchRowProps {
  on: boolean;
  title: React.ReactNode;
  /** Second line ("Tebak dulu, lalu buka"). */
  sub?: React.ReactNode;
  onChange: (on: boolean) => void;
  className?: string;
}

// One on/off setting as a full row with a switch on the right; the whole
// row toggles. The switch keeps its knob and a darker "off" than the mock,
// so on/off isn't told by a faint color alone. 56px + padding, like MenuRow.
const SwitchRow = ({ on, title, sub, onChange, className }: SwitchRowProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    onClick={() => onChange(!on)}
    className={classNames(
      "box-content! flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-2 text-left focus-ring",
      className,
    )}
  >
    <span className="flex min-w-0 flex-col">
      <span className="text-[15px] leading-[22px] font-bold text-ink">
        {title}
      </span>
      {sub && (
        <span className="text-[13px] leading-[18px] text-ink-2">{sub}</span>
      )}
    </span>
    <span
      aria-hidden
      className={classNames(
        "relative h-[26px] w-11 shrink-0 rounded-full transition-colors",
        on ? "bg-accent" : "bg-control",
      )}
    >
      <span
        className={classNames(
          "absolute top-0.5 left-0.5 size-[22px] rounded-full bg-surface shadow-sm transition-transform",
          on && "translate-x-[18px]",
        )}
      />
    </span>
  </button>
);

export default SwitchRow;
