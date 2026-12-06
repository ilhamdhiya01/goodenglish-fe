import classNames from "classnames";
import React from "react";

// The ‹ › buttons beside an orbit (Menyimak stages, Rencana steps).
const OrbitArrow = ({
  label,
  phone,
  onClick,
  children,
}: {
  label: string;
  phone: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className={classNames(
      "relative flex shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-line border-b-orbit-edge bg-orbit-raise pb-0.5 leading-none font-extrabold text-ink-2 focus-ring active:translate-y-0.5 active:border-b-2",
      phone
        ? "hit-44 size-10 border-b-[3px] text-[19px]"
        : // Desktop Terang: flat, a thin line and a soft shadow.
          "size-11 border-b-4 text-xl flat:border flat:border-line flat:bg-surface flat:shadow-[0_1px_2px_rgb(31_30_29/0.08)] flat:active:translate-y-0",
    )}
  >
    <span aria-hidden>{children}</span>
  </button>
);

export default OrbitArrow;
