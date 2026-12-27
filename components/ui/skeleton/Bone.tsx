import classNames from "classnames";
import React from "react";

// One block of a skeleton: size, place and corner from `className` (a line
// of text is about as thick as its letters). The page's main button is the
// one light-accent block: `bg-accent-tint`.
const Bone = ({ className }: { className?: string }) => (
  <span aria-hidden className={classNames("bone", className)} />
);

export default Bone;
