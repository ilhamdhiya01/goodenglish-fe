"use client";

import classNames from "classnames";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

export interface LineTab<T extends string> {
  id: T;
  label: React.ReactNode;
  /** A page of its own: the row is a navigation of links. */
  href?: string;
  /** Target of a guide step (lib/guide). */
  guide?: string;
}

interface LineTabsProps<T extends string> {
  /** Accessible name of the row. */
  label: string;
  items: readonly LineTab<T>[];
  value: T;
  /** Tabs within the page (needed unless every item has an href). */
  onChange?: (id: T) => void;
  /** At the right end of the row (a small control or note). */
  aside?: React.ReactNode;
  /** Links: called as one is followed (e.g. stop the speech). */
  onNavigate?: () => void;
  className?: string;
}

// Width of the fade at an edge with more tabs behind it.
const FADE = 32;

const tabCls = (on: boolean) =>
  classNames(
    "flex items-center border-b-2 py-2 text-[13.5px] whitespace-nowrap no-underline focus-ring transition-colors",
    on
      ? "border-accent font-extrabold text-ink"
      : "border-transparent font-semibold text-ink-2 hover:text-ink",
  );

// Underlined tabs of the three-column layout (≥700px), with room for one
// control at the right end. Links (each tab its own page) form a navigation;
// otherwise an ARIA tab list with one tab stop, the arrows moving and
// picking.
const LineTabs = <T extends string>({
  label,
  items,
  value,
  onChange,
  aside,
  onNavigate,
  className,
}: LineTabsProps<T>) => {
  const listRef = useRef<HTMLElement>(null);
  const links = items.every((t) => t.href);
  // Tabs hidden past an edge: that edge fades out, so the row reads as
  // scrollable.
  const [more, setMore] = useState({ l: false, r: false });
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const check = () => {
      const l = el.scrollLeft > 1;
      const r = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
      setMore((m) => (m.l === l && m.r === r ? m : { l, r }));
    };
    check();
    el.addEventListener("scroll", check, { passive: true });
    const ro =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(check);
    ro?.observe(el);
    for (const c of el.children) ro?.observe(c);
    return () => {
      el.removeEventListener("scroll", check);
      ro?.disconnect();
    };
  }, [items.length]);
  const mask =
    more.l || more.r
      ? `linear-gradient(to right, ${more.l ? "transparent" : "#000"}, #000 ${FADE}px, #000 calc(100% - ${FADE}px), ${more.r ? "transparent" : "#000"})`
      : undefined;

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step || !onChange) return;
    e.preventDefault();
    const i = items.findIndex((t) => t.id === value);
    const next = (i + step + items.length) % items.length;
    onChange(items[next].id);
    listRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus();
  };

  // The bottom line sits on the wrapper, so the fade leaves it whole.
  const row = classNames(
    "flex min-w-0 items-end gap-x-5 overflow-x-auto overflow-y-hidden",
    !aside && "h-full",
  );
  const rowStyle = { maskImage: mask, WebkitMaskImage: mask };
  const list = links ? (
    <nav ref={listRef} aria-label={label} className={row} style={rowStyle}>
      {items.map((t) => (
        <Link
          key={t.id}
          href={t.href!}
          data-guide={t.guide}
          aria-current={t.id === value ? "page" : undefined}
          onClick={onNavigate}
          className={tabCls(t.id === value)}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  ) : (
    <div
      ref={listRef as React.RefObject<HTMLDivElement>}
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={row}
      style={rowStyle}
    >
      {items.map((t) => {
        const on = t.id === value;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            data-guide={t.guide}
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange?.(t.id)}
            className={classNames("cursor-pointer", tabCls(on))}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );

  // One height with or without a control at the end, so what follows sits
  // at the same place on every page.
  if (!aside)
    return (
      <div className={classNames("h-10 border-b border-line", className)}>
        {list}
      </div>
    );
  return (
    <div
      className={classNames(
        "flex h-10 items-end justify-between gap-4 border-b border-line",
        className,
      )}
    >
      {list}
      <div className="flex shrink-0 items-center pb-1.5">{aside}</div>
    </div>
  );
};

export default LineTabs;
