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
  children: React.ReactNode;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ tone, pad, className, children, ...rest }, ref) => (
    <div
      ref={ref}
      className={classNames(
        card({ tone, pad }),
        // Buku tulis: taped paper, or a pinned sticky note.
        pad !== "sm" && "paper-card",
        tone === "note" && "paper-note",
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
