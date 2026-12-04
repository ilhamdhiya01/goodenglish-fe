import classNames from "classnames";
import React from "react";
import { LuChevronLeft } from "react-icons/lu";

import IconButton from "../icon-button";

interface FocusHeaderProps {
  title: React.ReactNode;
  /** None on a test's questions: it is left from the ✕ on the right. */
  onBack?: () => void;
  /** Right side: "Soal 4 / 20", a menu. */
  right?: React.ReactNode;
  className?: string;
}

// Header of a phone focus screen (an exercise, a test): back, title, and
// nothing else. While it is on the page the top bar and bottom menu hide
// (data-focus-screen, globals.css). Put it first on the page: it covers
// main's top padding. Phones only; wider screens keep their own header.
const FocusHeader = ({ title, onBack, right, className }: FocusHeaderProps) => (
  <header
    data-focus-screen
    className={classNames(
      "sticky top-0 z-20 -mx-5 -mt-[18px] flex h-14 items-center gap-1 border-b-2 border-line bg-surface pr-3 pl-1 md:hidden flat:border-b",
      className,
    )}
  >
    {onBack ? (
      <IconButton
        aria-label="Kembali"
        onClick={onBack}
        className="max-md:text-ink"
      >
        <LuChevronLeft size={22} aria-hidden />
      </IconButton>
    ) : (
      <span className="w-3" />
    )}
    <h2 className="m-0 min-w-0 flex-1 truncate text-base leading-[22px] font-extrabold text-ink">
      {title}
    </h2>
    {right}
  </header>
);

export default FocusHeader;
