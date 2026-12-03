"use client";

import Link from "next/link";
import React from "react";
import { LuX } from "react-icons/lu";

import { useTodayLine } from "./useTodayLine";

// One line on every page except Rencana: today's steps done and the next
// one, e.g. "Hari ini 2/4 · berikutnya: Masuk →". The full day is on the
// Rencana page. Can be hidden for the day. Phones show TodayChip instead.
const TodayBar = React.memo(() => {
  const today = useTodayLine();
  if (!today) return null;
  const { hari, next, href, hide } = today;

  return (
    <div className="flex min-h-11 items-center gap-3 rounded-lg border-2 border-line bg-sunken py-1 pr-1 pl-3.5 text-sm font-semibold text-ink-2 max-md:hidden">
      <span className="min-w-0 flex-1">
        <span className="font-semibold text-ink">
          Hari ini {hari.selesai}/{hari.jumlah}
        </span>
        {" · "}
        {!next ? (
          <span className="text-ok">✓ semua langkah selesai</span>
        ) : (
          <>
            berikutnya:{" "}
            <Link
              href={href!}
              className="rounded-sm font-semibold text-link underline decoration-2 underline-offset-[3px] focus-ring"
            >
              {next.judul} →
            </Link>
          </>
        )}
      </span>
      <button
        type="button"
        aria-label="Sembunyikan untuk hari ini"
        title="Sembunyikan untuk hari ini"
        className="hit-44 inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-2 focus-ring hover:bg-line"
        onClick={hide}
      >
        <LuX aria-hidden size={18} />
      </button>
    </div>
  );
});

TodayBar.displayName = "TodayBar";

export default TodayBar;
