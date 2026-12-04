"use client";

import classNames from "classnames";
import React, { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface ActionBarProps {
  className?: string;
  children: React.ReactNode;
}

// The screen's main action(s), fixed to the bottom on phones: just above the
// bottom menu, or at the screen edge on focus screens (FocusHeader). A spacer
// as tall as the bar keeps the end of the page clear of it; it goes at the
// end of <main> or of the phone screen (dialog) the bar is in, wherever the
// bar is written (even inside a form's row), else in place. Its height is shared as --action-h, so
// floating things (the voice download card, ↑) sit above it. From 700px the
// bar adds nothing (display: contents), so its buttons sit where they did.
const ActionBar = ({ className, children }: ActionBarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [host, setHost] = useState<Element | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const root = document.documentElement.style;
    const ro = new ResizeObserver(() => {
      setHeight(el.offsetHeight);
      setHost(el.closest("main, [role=dialog]"));
      root.setProperty("--action-h", `${el.offsetHeight}px`);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.removeProperty("--action-h");
    };
  }, []);

  const spacer = <div aria-hidden className="md:hidden" style={{ height }} />;
  return (
    <>
      {host ? createPortal(spacer, host) : spacer}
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
