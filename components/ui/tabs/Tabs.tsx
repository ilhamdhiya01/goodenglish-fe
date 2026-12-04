"use client";

import classNames from "classnames";
import React, { useRef } from "react";

export interface TabItem<T extends string> {
  id: T;
  label: React.ReactNode;
  /** Target of a guide step (lib/guide). */
  guide?: string;
}

interface TabsProps<T extends string> {
  /** Accessible name of the tab list. */
  label: string;
  items: readonly TabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  className?: string;
}

// Pill tabs on a sunken track (phone screens). One tab stop: the arrow keys
// move between tabs and pick, as in the ARIA tabs pattern.
const Tabs = <T extends string>({
  label,
  items,
  value,
  onChange,
  className,
}: TabsProps<T>) => {
  const listRef = useRef<HTMLDivElement>(null);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = items.findIndex((t) => t.id === value);
    const next = (i + step + items.length) % items.length;
    onChange(items[next].id);
    listRef.current
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus();
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={classNames("flex gap-1 rounded-lg bg-sunken p-1", className)}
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
            onClick={() => onChange(t.id)}
            className={classNames(
              "h-11 min-w-0 flex-1 cursor-pointer rounded-[10px] px-1.5 text-sm whitespace-nowrap focus-ring transition-colors",
              on
                ? "bg-surface font-extrabold text-ink shadow-raised"
                : "font-semibold text-ink-2 hover:text-ink",
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
