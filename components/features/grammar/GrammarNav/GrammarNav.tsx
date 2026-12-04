"use client";

import React, { createContext, useContext } from "react";
import { LuChevronDown } from "react-icons/lu";

import IconButton from "@/components/ui/icon-button";

/** The open section (its name and group), and opening the section sheet
 * (phones). */
export const GrammarNavContext = createContext<{
  label: string;
  group: string;
  open: () => void;
} | null>(null);

// Phones: "Grammar · Mulai dari sini" over the title, and ▾ beside it to pick
// another section (the select / side list on wider screens). `title` is the
// heading itself, so it is written once. `fallback`: GrammarPage's own head
// for sections without one (it hides when a section's head is on the page).
export const GrammarHead = ({
  title,
  fallback,
}: {
  title: React.ReactNode;
  fallback?: boolean;
}) => {
  const nav = useContext(GrammarNavContext);
  return (
    <div className="flex flex-col gap-0.5">
      {nav && (
        <span
          data-grammar-head={fallback ? undefined : true}
          className="text-[13px] font-semibold text-ink-2 md:hidden"
        >
          Grammar · {nav.group}
        </span>
      )}
      <div className="flex items-center gap-1">
        {title}
        {nav && (
          <IconButton
            aria-label="Pilih bagian"
            aria-haspopup="dialog"
            onClick={nav.open}
            className="shrink-0 md:hidden"
          >
            <LuChevronDown aria-hidden size={20} />
          </IconButton>
        )}
      </div>
    </div>
  );
};
