import classNames from "classnames";
import React from "react";

interface ChoiceButtonProps {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

// One option of a row of choices in a phone sheet (Panjang sesi, Status):
// a full-width toggle; the chosen one is tinted and aria-pressed.
const ChoiceButton = ({ on, onClick, children }: ChoiceButtonProps) => (
  <button
    type="button"
    aria-pressed={on}
    onClick={onClick}
    className={classNames(
      "min-h-12 flex-1 cursor-pointer rounded-[12px] border-2 px-2 font-bold focus-ring flat:border",
      on
        ? "border-accent-line bg-accent-tint text-accent-edge"
        : "border-control bg-surface text-ink flat:border-line",
    )}
  >
    {children}
  </button>
);

export default ChoiceButton;
