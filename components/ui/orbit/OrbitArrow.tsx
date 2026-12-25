import classNames from "classnames";
import React from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

// The ‹ › buttons beside an orbit (Menyimak stages, Rencana steps). Wider
// screens: a large chevron icon; phones keep the text glyph (‹ ›).
const OrbitArrow = ({
  label,
  phone,
  dir,
  onClick,
}: {
  label: string;
  phone: boolean;
  dir: "prev" | "next";
  onClick: () => void;
}) => {
  const Icon = dir === "prev" ? LuChevronLeft : LuChevronRight;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={classNames(
        "relative flex shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-line border-b-orbit-edge bg-orbit-raise leading-none font-extrabold text-ink-2 focus-ring active:translate-y-0.5 active:border-b-2 retro:border-transparent buku:border-transparent",
        phone
          ? "hit-44 size-10 border-b-[3px] pb-0.5 text-[19px]"
          : // Desktop Terang: flat, a thin line and a soft shadow.
            "size-11 border-b-4 hover:text-ink flat:border flat:border-line flat:bg-surface flat:shadow-[0_1px_2px_rgb(31_30_29/0.08)] flat:active:translate-y-0",
      )}
    >
      {phone ? (
        <span aria-hidden>{dir === "prev" ? "‹" : "›"}</span>
      ) : (
        <Icon aria-hidden size={22} strokeWidth={2.5} />
      )}
    </button>
  );
};

export default OrbitArrow;
