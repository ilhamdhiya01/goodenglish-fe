"use client";

import Link from "next/link";
import React from "react";

import { useTodayLine } from "./useTodayLine";

// Phone top bar: "Hari ini 2/5", to the Rencana page (TodayBar on wider
// screens). Small enough that it has no hide button.
const TodayChip = () => {
  const today = useTodayLine();
  if (!today) return null;
  return (
    <Link
      href="/plan"
      className="flex h-8 shrink-0 items-center rounded-full bg-sunken px-2.5 text-[13px] font-bold whitespace-nowrap text-ink-2 no-underline focus-ring hover:text-ink"
    >
      Hari ini {today.hari.selesai}/{today.hari.jumlah}
      <span className="sr-only">, buka Rencana</span>
    </Link>
  );
};

export default TodayChip;
