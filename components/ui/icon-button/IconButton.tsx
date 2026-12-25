import classNames from "classnames";
import React, { forwardRef } from "react";

// 38px square icon button; touch area 44px, on phones it is 44px. Just the
// icon in every theme: no frame, only a fill on hover or when it is active.
// Always give it an aria-label (or a title) — the icon alone has no name.
interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  children: React.ReactNode;
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ active = false, className, type = "button", children, ...rest }, ref) => (
    <button
      ref={ref}
      type={type}
      className={classNames(
        "hit-44 inline-flex h-[38px] w-[38px] shrink-0 press cursor-pointer items-center justify-center rounded-md border-2 border-transparent focus-ring disabled:cursor-not-allowed disabled:bg-sunken disabled:text-ink-3 max-md:size-11",
        active
          ? "bg-accent-tint text-accent-edge"
          : "text-ink-2 hover:bg-sunken",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  ),
);

IconButton.displayName = "IconButton";

export default IconButton;
