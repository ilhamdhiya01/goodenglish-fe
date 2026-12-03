import classNames from "classnames";
import React, { forwardRef } from "react";

// Small section label ("Rencana belajar · Pre", ...). green = the
// accent (blue); ok / red = right / wrong (e.g. "✓ Ringkasan", "✕ Jebakan").
interface SectionLabelProps {
  children: React.ReactNode;
  tone?: "muted" | "green" | "red" | "faint" | "ok";
  className?: string;
}

const SectionLabel = forwardRef<HTMLSpanElement, SectionLabelProps>(
  ({ children, tone = "muted", className }, ref) => {
    const c =
      tone === "green"
        ? "text-accent-edge"
        : tone === "red"
          ? "text-bad"
          : tone === "ok"
            ? "text-ok"
            : "text-ink-3 flat:text-ink-2";
    return (
      <span
        ref={ref}
        className={classNames(
          "font-label text-[13px] leading-5 [font-weight:var(--label-weight)] tracking-(--label-tracking) [text-transform:var(--label-case)] flat:font-extrabold",
          c,
          className,
        )}
      >
        {children}
      </span>
    );
  },
);

SectionLabel.displayName = "SectionLabel";

export default SectionLabel;
