"use client";

import { type RefObject, useEffect, useEffectEvent } from "react";

import { lockScroll } from "@/lib/helpers/scroll-lock.helper";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

// Open boxes, the top one last (a question can open over a sheet).
const boxes: RefObject<HTMLElement | null>[] = [];

// Shared by Modal and Sheet: Escape closes, Tab cycles inside the box, the
// page behind doesn't scroll, and focus moves in on open and back on close.
// Only the box on top listens to the keyboard.
export const useDialog = (
  boxRef: RefObject<HTMLElement | null>,
  onClose: () => void,
) => {
  const close = useEffectEvent(onClose);

  // Listens from open to close, so a box below always hears a key before the
  // one on top has closed.
  useEffect(() => {
    boxes.push(boxRef);
    const onKey = (e: KeyboardEvent) => {
      if (boxes.at(-1) !== boxRef) return;
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !boxRef.current) return;
      const items = [
        ...boxRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ].filter((el) => !el.closest("[hidden], [inert]"));
      if (!items.length) {
        e.preventDefault();
        boxRef.current.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const inside = boxRef.current.contains(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      boxes.splice(boxes.indexOf(boxRef), 1);
    };
  }, [boxRef]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const unlock = lockScroll();
    boxRef.current?.focus();
    return () => {
      unlock();
      prevFocus?.focus();
    };
  }, [boxRef]);
};
