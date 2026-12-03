import classNames from "classnames";
import React, { forwardRef } from "react";
import { tv } from "tailwind-variants";

// 2px line with a thicker bottom edge (1px, flat, on phones in Terang). ink = the card whose turn it is
// (blue wash), done = finished / known, greenBg / redBg = right / wrong,
// note = the tense focus card (a sticky note in Gelap/Retro).
const card = tv({
  base: "flex flex-col gap-3 rounded-xl [border-width:var(--card-border)] edge-card",
  variants: {
    tone: {
      ink: "border-turn-line bg-turn [--edge:var(--color-turn-line)]",
      line: "border-line bg-surface",
      green: "border-ok-line bg-ok-bg [--edge:var(--color-ok-line)]",
      greenBg: "border-ok-line bg-ok-bg [--edge:var(--color-ok-line)]",
      redBg: "border-bad-line bg-bad-bg [--edge:var(--color-bad-line)]",
      dashed: "border-dashed border-control bg-transparent shadow-none",
      done: "border-line bg-sunken",
      note: "border-note-line bg-note [--edge:var(--color-note-line)]",
    },
    pad: {
      sm: "p-3",
      md: "px-5 py-4 max-md:px-4",
      lg: "px-6 py-5 max-md:px-4 max-md:py-4",
    },
  },
  defaultVariants: { tone: "line", pad: "md" },
});

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?:
    "ink" | "line" | "green" | "greenBg" | "redBg" | "dashed" | "done" | "note";
  pad?: "sm" | "md" | "lg";
  /** On phones: no box, just a line above it (a section of the page). */
  section?: boolean;
  /** On phones: no box and no line (the page's own head). */
  plain?: boolean;
  children: React.ReactNode;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ tone, pad, section, plain, className, children, ...rest }, ref) => (
    <div
      ref={ref}
      className={classNames(
        card({ tone, pad }),
        // Buku tulis: taped paper, or a pinned sticky note; not where the
        // card is no box on phones.
        pad !== "sm" && (section || plain ? "md:paper-card" : "paper-card"),
        tone === "note" && "paper-note",
        section &&
          "max-md:rounded-none max-md:border-x-0 max-md:border-b-0 max-md:border-line max-md:bg-transparent max-md:px-0! max-md:pt-5! max-md:pb-0! max-md:shadow-none",
        plain &&
          "max-md:rounded-none max-md:border-0 max-md:bg-transparent max-md:p-0! max-md:shadow-none",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  ),
);

Card.displayName = "Card";

export default Card;
