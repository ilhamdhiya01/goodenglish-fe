import classNames from "classnames";
import React from "react";
import { LuCheck } from "react-icons/lu";

import { Ilustrasi, type NamaIlustrasi } from "../Ilustrasi";

interface PilihanProps {
  on: boolean;
  onClick: () => void;
  title: string;
  desc?: string;
  /** The phone's own (shorter) line; defaults to `desc`. */
  descHp?: string;
  gambar: NamaIlustrasi;
  /** From 700px: the picture across the top (cards side by side). */
  stack?: boolean;
  /** More choices inside the chosen card (e.g. the levels), under the
   * button: a button can't hold buttons. */
  children?: React.ReactNode;
}

// One option card of the first-run flow and Pengaturan › Tujuan belajar,
// sized as the v2 mock: picture panel, title and a line, the mark. The chosen
// one has a 2px accent edge; on flat Terang the unchosen edge is 1px, so its
// padding grows 1px to keep the content still.
const Pilihan = ({
  on,
  onClick,
  title,
  desc,
  descHp = desc,
  gambar,
  stack,
  children,
}: PilihanProps) => {
  const edge = classNames(
    "rounded-[12px] border-2",
    on
      ? "border-accent bg-accent-wash"
      : "border-line bg-surface hover:bg-sunken flat:border",
  );
  // Stacked cards keep no padding from 700px (the panel runs edge to edge).
  const pad = stack
    ? classNames(
        "max-md:px-[14px] max-md:py-[13px]",
        !on && "max-md:flat:px-[15px] max-md:flat:py-[14px] md:flat:p-px",
      )
    : classNames("px-[14px] py-[13px]", !on && "flat:px-[15px] flat:py-[14px]");
  const button = (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={classNames(
        "flex w-full cursor-pointer items-center gap-[14px] text-left text-ink focus-ring",
        children ? "rounded-[10px]" : [edge, pad],
        stack &&
          "md:relative md:h-full md:flex-col md:items-stretch md:gap-0 md:overflow-hidden",
      )}
    >
      <span
        className={classNames(
          "flex h-[56px] w-[72px] shrink-0 items-center justify-center rounded-[10px] md:h-[68px] md:w-[92px]",
          stack && "max-md:h-[68px] max-md:w-[92px]",
          stack && "md:h-[116px] md:w-full md:rounded-none",
          on ? "bg-accent-tint" : "bg-sunken",
        )}
      >
        <Ilustrasi
          nama={gambar}
          className={classNames(
            "h-[42px] w-[60px] md:h-[54px] md:w-[80px]",
            stack && "max-md:h-[54px] max-md:w-[80px]",
            stack && "md:h-[88px] md:w-[165px]",
          )}
        />
      </span>
      <span
        className={classNames(
          "flex min-w-0 flex-1 flex-col gap-[3px]",
          stack && "md:gap-1 md:px-4 md:pt-[14px] md:pb-4",
        )}
      >
        <span className="text-base leading-5 font-bold">{title}</span>
        {desc && (
          <span className="text-[13.5px] leading-5 text-ink-2 md:text-sm md:leading-5">
            {descHp !== desc ? (
              <>
                <span className="max-md:hidden">{desc}</span>
                <span className="md:hidden">{descHp}</span>
              </>
            ) : (
              desc
            )}
          </span>
        )}
      </span>
      <span
        aria-hidden
        className={classNames(
          "flex size-[22px] shrink-0 items-center justify-center self-start rounded-full",
          stack && "md:absolute md:top-2.5 md:right-2.5",
          on
            ? "bg-accent text-on-accent"
            : "border-2 border-control bg-surface",
        )}
      >
        {on && <LuCheck size={14} strokeWidth={3} />}
      </span>
    </button>
  );
  return children ? (
    <div className={classNames(edge, pad, "flex flex-col gap-3")}>
      {button}
      {children}
    </div>
  ) : (
    button
  );
};

export default Pilihan;
