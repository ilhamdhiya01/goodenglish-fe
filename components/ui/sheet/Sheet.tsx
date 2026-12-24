"use client";

import classNames from "classnames";
import React, { useRef } from "react";
import { createPortal } from "react-dom";
import { LuX } from "react-icons/lu";

import IconButton from "../icon-button";
import { useDialog } from "../modal/useDialog";

interface SheetProps {
  /** Accessible name; also shown as the sheet's title. */
  label: string;
  onClose: () => void;
  /** Accessible name of the close button. */
  closeLabel?: string;
  /** Extra classes for the title. */
  titleClassName?: string;
  /** Extra classes for the handle and title row. */
  headClassName?: string;
  /** Phones: no title row (the content heads itself, as Arti kata's word
   * does); tap outside or Escape closes. */
  untitled?: boolean;
  children: React.ReactNode;
}

// Bottom sheet (phone menus: level, week, vocab modes). Same
// behavior as Modal — Escape / tap outside closes, focus stays inside —
// sliding up from the bottom edge, clear of the home bar. Phones also get a
// close button beside the title.
const Sheet = ({
  label,
  onClose,
  closeLabel = "Tutup",
  titleClassName,
  headClassName,
  untitled,
  children,
}: SheetProps) => {
  const boxRef = useRef<HTMLDivElement>(null);
  useDialog(boxRef, onClose);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex animate-[fade-in_200ms_var(--ease-lompat)] items-end justify-center bg-ink/40"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className="flex max-h-[85vh] w-full max-w-[520px] animate-[sheet-up_200ms_var(--ease-lompat)] flex-col rounded-t-xl border-2 border-b-0 border-line bg-surface pb-[max(16px,env(safe-area-inset-bottom))] shadow-overlay outline-none max-md:rounded-t-(--sheet-radius) max-md:pb-[max(28px,env(safe-area-inset-bottom))] flat:border-0"
      >
        <div
          className={classNames(
            "flex flex-col items-center gap-3 px-4 pt-2.5 pb-2 max-md:gap-[18px] max-md:px-5 max-md:pb-[18px]",
            untitled && "max-md:pb-2.5",
            headClassName,
          )}
        >
          <span
            aria-hidden
            className="h-1.5 w-10 rounded-full bg-line max-md:h-1"
          />
          <span
            className={classNames(
              "flex w-full items-center justify-between gap-3",
              untitled && "max-md:hidden",
            )}
          >
            <span
              className={classNames(
                "text-base leading-[22px] font-semibold text-ink max-md:text-xl max-md:leading-[26px] max-md:font-extrabold",
                titleClassName,
              )}
            >
              {label}
            </span>
            <IconButton
              aria-label={closeLabel}
              onClick={onClose}
              className="md:hidden"
            >
              <LuX aria-hidden size={20} />
            </IconButton>
          </span>
        </div>
        <div className="flex flex-col gap-1 overflow-y-auto px-4 max-md:px-5">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default Sheet;
