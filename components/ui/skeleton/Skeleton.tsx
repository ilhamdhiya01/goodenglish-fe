"use client";

import classNames from "classnames";
import React, { useEffect, useState } from "react";

/** Data that arrives sooner than this shows without a skeleton. */
const WAIT_MS = 200;
/** Skeletons on screen now that have become visible. */
let visible = 0;

interface SkeletonProps {
  /** Read out by screen readers ("Memuat bacaan…"). One per page. */
  label?: string;
  className?: string;
  children: React.ReactNode;
}

// The place of something that is loading: blocks (Bone) where the real
// content will be, in the same wrappers, so nothing jumps when it arrives.
// Shows after WAIT_MS (CSS, so it works before the scripts have loaded), or
// at once when it takes over from another skeleton: the app's own, then the
// page's.
const Skeleton = ({ label, className, children }: SkeletonProps) => {
  const [follows] = useState(() => visible > 0);
  useEffect(() => {
    let on = false;
    const t = setTimeout(
      () => {
        on = true;
        visible++;
      },
      follows ? 0 : WAIT_MS,
    );
    return () => {
      clearTimeout(t);
      if (on) visible--;
    };
  }, [follows]);
  return (
    <div
      aria-busy
      data-skeleton
      className={classNames(!follows && "skeleton-wait", className)}
    >
      {label && (
        <span role="status" className="sr-only">
          {label}
        </span>
      )}
      {children}
    </div>
  );
};

export default Skeleton;
