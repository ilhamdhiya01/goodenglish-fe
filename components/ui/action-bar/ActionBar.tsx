"use client";

import classNames from "classnames";
import React, { useLayoutEffect, useRef, useState } from "react";

interface ActionBarProps {
  className?: string;
  children: React.ReactNode;
}

// The screen's main action(s), fixed to the bottom on phones: just above the
// bottom menu, or at the screen edge on focus screens (FocusHeader). A spacer
// as tall as the bar keeps the end of the page clear of it. From 700px the
// bar adds nothing (display: contents), so its buttons sit where they did.
const ActionBar = ({ className, children }: ActionBarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <div aria-hidden className="md:hidden" style={{ height }} />
      <div
        ref={ref}
        data-action-bar
        className={classNames(
          "max-md:fixed max-md:inset-x-0 max-md:bottom-(--nav-h) max-md:z-20 max-md:flex max-md:flex-col max-md:gap-2 max-md:border-t-2 max-md:border-line max-md:bg-surface max-md:px-5 max-md:pt-3 max-md:pb-(--action-pb) md:contents flat:border-t",
          className,
        )}
      >
        {children}
      </div>
    </>
  );
};

export default ActionBar;
