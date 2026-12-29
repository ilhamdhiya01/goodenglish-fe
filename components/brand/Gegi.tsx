"use client";

import classNames from "classnames";
import React, { useEffect, useState } from "react";

export type GegiMood =
  | "biasa"
  | "senang"
  | "bangga"
  | "sedih"
  | "berpikir"
  | "bicara"
  | "menyimak"
  | "belajar"
  | "berhasil";

type GegiProps = {
  mood?: GegiMood;
  /** Square box in px; Gegi stands on its bottom edge. 64 at least. */
  size?: number;
  /** Far below the first screen: download it only when it gets near. */
  lazy?: boolean;
  className?: string;
};

const src = (mood: GegiMood) => `/brand/gegi-${mood}.webp`;

/**
 * Gegi, the mascot, full body, one expression per moment (results, empty,
 * loading and error states). Pure decoration: the message beside it must say
 * everything on its own. Loaded as a static file from public/brand (cached by
 * the service worker), so the faces add nothing to the JS bundle. Rises in
 * once; a new mood swaps in with a small bounce only after its image is decoded,
 * so the face never blinks out. Still under prefers-reduced-motion.
 */
const Gegi = ({ mood = "biasa", size = 64, lazy, className }: GegiProps) => {
  const [shown, setShown] = useState({ mood, swap: false });

  useEffect(() => {
    if (mood === shown.mood) return;
    let live = true;
    const next = new Image();
    next.src = src(mood);
    // jsdom has no decode(); there the face swaps at once.
    (next.decode ? next.decode() : Promise.resolve())
      .catch(() => {})
      .then(() => live && setShown({ mood, swap: true }));
    return () => {
      live = false;
    };
  }, [mood, shown.mood]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={shown.mood}
      src={src(shown.mood)}
      width={size}
      height={size}
      loading={lazy ? "lazy" : undefined}
      alt=""
      aria-hidden
      data-gegi={shown.mood}
      className={classNames(
        "block shrink-0 origin-bottom",
        shown.swap
          ? "animate-[gegi-swap_360ms_ease-out]"
          : "animate-[gegi-in_200ms_var(--ease-lompat)]",
        className,
      )}
    />
  );
};

export default Gegi;
