"use client";

import classNames from "classnames";
import React, { useEffect, useState } from "react";
import { LuArrowUp, LuChevronUp } from "react-icons/lu";

import IconButton from "@/components/ui/icon-button";

interface Props {
  /** The right panel is a column beside the page (wider screens). */
  panel?: boolean;
}

// "Kembali ke atas" at the bottom right, above the phone's bottom nav; shows
// once the page has scrolled two screens down. Wider: a round button lined
// up with the page's right edge (under the rows' "Tandai hafal"), left of
// the right panel.
const ScrollTopButton = React.memo(({ panel = false }: Props) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shared = {
    "aria-label": "Kembali ke atas",
    title: "Kembali ke atas",
    tabIndex: show ? 0 : -1,
    "aria-hidden": !show,
    onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
  };
  const fade = show ? "opacity-100" : "pointer-events-none opacity-0";

  return (
    <>
      {/* It floats over the page, so it keeps a fill in the other themes. */}
      <IconButton
        {...shared}
        className={classNames(
          "fixed right-[max(16px,env(safe-area-inset-right))] bottom-[calc(var(--nav-h)+var(--action-h,0px)+16px)] z-20 transition-opacity duration-200 md:hidden [[data-theme]_&]:bg-surface",
          fade,
        )}
      >
        <LuArrowUp aria-hidden size={18} />
      </IconButton>
      <button
        type="button"
        {...shared}
        className={classNames(
          "fixed bottom-10 z-20 hidden size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink shadow-[0_6px_18px_-6px_rgb(31_30_29/0.3)] focus-ring transition-[opacity,background-color] duration-200 hover:bg-sunken md:inline-flex retro:border-transparent buku:border-transparent",
          panel ? "right-[calc(var(--panel-w)+32px)]" : "right-8",
          fade,
        )}
      >
        <LuChevronUp aria-hidden size={22} />
      </button>
    </>
  );
});

ScrollTopButton.displayName = "ScrollTopButton";

export default ScrollTopButton;
