import { useSyncExternalStore } from "react";

/** Whether a CSS media query matches now (false where matchMedia is missing). */
export const useMediaQuery = (query: string) =>
  useSyncExternalStore(
    (onChange) => {
      if (typeof window === "undefined" || !window.matchMedia) return () => {};
      const m = window.matchMedia(query);
      m.addEventListener("change", onChange);
      return () => m.removeEventListener("change", onChange);
    },
    () => typeof window !== "undefined" && !!window.matchMedia?.(query).matches,
    () => false,
  );

/** A touch screen as the main pointer (phones, tablets): there Enter in a
 * chat box makes a new line, as the keyboard says; the send button sends. */
export const TOUCH_QUERY = "(pointer: coarse)";
