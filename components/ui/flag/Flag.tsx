import classNames from "classnames";
import React, { useId } from "react";

// A small flag (decoration; the control around it carries the name).
// Drawn as SVG, not an emoji: Windows shows flag emoji as letters.
const Flag = ({
  code,
  className,
}: {
  code: "gb" | "id";
  className?: string;
}) => {
  const clip = `flag-${useId().replace(/:/g, "")}`;
  const cls = classNames(
    "inline-block h-3 w-[18px] shrink-0 overflow-hidden rounded-[2px] shadow-[0_0_0_1px_rgb(0_0_0/0.12)]",
    className,
  );
  if (code === "id")
    return (
      <svg aria-hidden viewBox="0 0 3 2" className={cls}>
        <rect width="3" height="1" fill="#ce1126" />
        <rect y="1" width="3" height="1" fill="#fff" />
      </svg>
    );
  return (
    <svg
      aria-hidden
      viewBox="0 0 60 30"
      preserveAspectRatio="xMidYMid slice"
      className={cls}
    >
      <clipPath id={clip}>
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path
        d="M0 0l60 30m0-30L0 30"
        clipPath={`url(#${clip})`}
        stroke="#c8102e"
        strokeWidth="4"
      />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
};

export default Flag;
