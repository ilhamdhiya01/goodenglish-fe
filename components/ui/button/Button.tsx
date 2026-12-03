import classNames from "classnames";
import React, { forwardRef } from "react";
import { tv } from "tailwind-variants";

// Chunky button: 2px line with a thicker bottom edge that flattens when
// pressed; flat (1px, no edge) on phones in Terang. dark / green / accent
// are all the primary (blue) button — use at most one per screen.
const PRIMARY =
  "border-accent-edge bg-accent text-on-accent [--edge:var(--color-accent-edge)] hover:bg-accent-edge flat:border-accent";

const button = tv({
  base: "inline-flex press cursor-pointer items-center justify-center gap-2 rounded-lg border-2 text-center font-semibold edge focus-ring select-none disabled:cursor-not-allowed disabled:border-line disabled:bg-sunken disabled:text-ink-3 disabled:shadow-none flat:border",
  variants: {
    variant: {
      dark: PRIMARY,
      green: PRIMARY,
      accent: PRIMARY,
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
  variant?: "dark" | "green" | "outline" | "accent" | "danger";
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
