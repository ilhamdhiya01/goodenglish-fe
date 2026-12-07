import classNames from "classnames";
import React, { forwardRef } from "react";
import { tv } from "tailwind-variants";

// Chunky button: 2px line with a thicker bottom edge that flattens when
// pressed; flat (1px, no edge) in Terang. dark / green / accent are all the
// primary button — use at most one per screen. In Terang on wider screens
// (the Claude-like layout) it is ink — only while it can be pressed, so a
// disabled one keeps the grey look; `cta` keeps the accent there, for the
// page head's one call to action. Phones and other themes: unchanged.
const ACCENT =
  "border-accent-edge bg-accent text-on-accent [--edge:var(--color-accent-edge)] hover:bg-accent-edge flat:border-accent";
const PRIMARY = `${ACCENT} md:flat:enabled:border-ink md:flat:enabled:bg-ink md:flat:enabled:text-paper md:flat:enabled:hover:border-ink-2 md:flat:enabled:hover:bg-ink-2`;

const button = tv({
  base: "inline-flex press cursor-pointer items-center justify-center gap-2 rounded-lg border-2 text-center font-semibold edge focus-ring select-none disabled:cursor-not-allowed disabled:border-line disabled:bg-sunken disabled:text-ink-3 disabled:shadow-none flat:border",
  variants: {
    variant: {
      dark: PRIMARY,
      green: PRIMARY,
      accent: PRIMARY,
      cta: ACCENT,
      outline:
        "border-control bg-surface text-ink-2 [--edge:var(--color-control)] hover:bg-sunken flat:border-line flat:text-ink",
      danger:
        "border-bad-edge bg-bad text-on-accent [--edge:var(--color-bad-edge)] hover:bg-bad-edge flat:border-bad",
    },
    size: {
      sm: "min-h-9 rounded-md px-3 py-1.5 text-sm leading-5",
      md: "min-h-11 px-4 py-2.5 text-[15px] leading-5 max-md:min-h-12 max-md:rounded-md max-md:font-bold",
      lg: "min-h-[52px] px-5 py-3 text-[15px] leading-5 max-md:w-full max-md:text-base max-md:font-extrabold",
    },
  },
  defaultVariants: { variant: "outline", size: "md" },
});

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "dark" | "green" | "outline" | "accent" | "cta" | "danger";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, size, className, type = "button", ...rest }, ref) => (
    <button
      ref={ref}
      type={type}
      className={classNames(button({ variant, size }), className)}
      {...rest}
    />
  ),
);

Button.displayName = "Button";

export default Button;
