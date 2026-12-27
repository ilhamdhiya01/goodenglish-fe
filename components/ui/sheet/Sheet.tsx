"use client";

import classNames from "classnames";
import React from "react";
import { createPortal } from "react-dom";

import { confirmDialog, type ConfirmOptions } from "@/stores/useConfirmStore";

import { useDialog } from "../modal/useDialog";
import { useSheetDrag } from "./useSheetDrag";

interface SheetProps {
  /** Accessible name; also shown as the sheet's title. */
  label: string;
  onClose: () => void;
  /** Accessible name of the handle (a tap on it closes too). */
  closeLabel?: string;
  /** Extra classes for the title. */
  titleClassName?: string;
  /** Phones: no title row (the content heads itself, as Arti kata's word
   * does). */
  untitled?: boolean;
  /** A sheet to type in: null while nothing changed, else the question to ask
   * before closing it. */
  unsaved?: ConfirmOptions | null;
  children: React.ReactNode;
}

// Bottom sheet (phone menus: level, week, vocab modes). Same
// behavior as Modal — Escape / tap outside closes, focus stays inside —
// sliding up from the bottom edge, clear of the home bar. No close button: it
// is pulled down, or its handle tapped (useSheetDrag).
const Sheet = ({
  label,
  onClose,
  closeLabel = "Tutup",
  titleClassName,
  untitled,
  unsaved,
  children,
}: SheetProps) => {
  const close = (speed?: number) => {
    if (!unsaved) return leave(speed);
    settle();
    void confirmDialog(unsaved).then((ok) => ok && leave());
  };
  const { boxRef, scrimRef, headRef, bodyRef, leave, settle, dragged } =
    useSheetDrag({
      typing: unsaved !== undefined,
      onRelease: close,
      onLeft: onClose,
    });
  useDialog(boxRef, close);

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div
        ref={scrimRef}
        aria-hidden
        className="absolute inset-0 animate-[fade-in_200ms_var(--ease-lompat)] bg-scrim"
        onMouseDown={() => close()}
      />
      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        // after: the paper under it, seen when it is pulled up a little.
        className="relative flex max-h-[85vh] w-full max-w-[520px] animate-[sheet-up_200ms_var(--ease-lompat)] flex-col rounded-t-xl border-2 border-b-0 border-line bg-surface pb-[max(16px,env(safe-area-inset-bottom))] shadow-overlay outline-none after:absolute after:inset-x-0 after:top-full after:h-20 after:bg-surface max-md:rounded-t-(--sheet-radius) max-md:pb-[max(28px,env(safe-area-inset-bottom))] flat:border-0"
      >
        <div
          ref={headRef}
          className={classNames(
            "group/head flex cursor-grab touch-none flex-col items-center gap-3 px-4 pt-2.5 pb-2 select-none active:cursor-grabbing max-md:gap-1 max-md:px-5 max-md:pt-0 max-md:pb-3.5",
            untitled && "max-md:pb-0.5",
          )}
        >
          <button
            type="button"
            aria-label={closeLabel}
            onClick={() => !dragged.current && close()}
            className="flex cursor-[inherit] items-center justify-center rounded-md focus-ring max-md:h-7 max-md:w-22"
          >
            <span className="h-1.5 w-10 rounded-full bg-line transition-[width,opacity] duration-150 max-md:h-[5px] max-md:bg-ink-3 max-md:opacity-75 max-md:group-active/head:w-12 max-md:group-active/head:opacity-100" />
          </button>
          <span
            className={classNames(
              "w-full text-base leading-[22px] font-semibold text-ink max-md:text-xl max-md:leading-[26px] max-md:font-extrabold",
              untitled && "max-md:hidden",
              titleClassName,
            )}
          >
            {label}
          </span>
        </div>
        <div
          ref={bodyRef}
          className="flex flex-col gap-1 overflow-y-auto overscroll-contain px-4 max-md:px-5"
        >
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default Sheet;
