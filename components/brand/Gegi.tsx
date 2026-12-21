import classNames from "classnames";
import React from "react";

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
  className?: string;
};

/**
 * Gegi, the mascot, full body, one expression per moment (results, empty,
 * loading and error states). Pure decoration: the message beside it must say
 * everything on its own. Loaded as a static file from public/brand (cached by
 * the service worker), so the faces add nothing to the JS bundle. Rises in
 * once; still under prefers-reduced-motion.
 */
const Gegi = ({ mood = "biasa", size = 64, className }: GegiProps) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={`/brand/gegi-${mood}.webp`}
    width={size}
    height={size}
    alt=""
    aria-hidden
    data-gegi={mood}
    className={classNames(
      "block shrink-0 animate-[gegi-in_200ms_var(--ease-lompat)]",
      className,
    )}
  />
);

export default Gegi;
