"use client";

import classNames from "classnames";
import React from "react";

import { useShellStore } from "@/stores/useShellStore";

import TodayPane from "./TodayPane";

// The frame's right panel (≥700px): "Hari ini" (checkpoint, level exam,
// today's numbers). Sticks under the bar and scrolls on its own.
const RightPanel = React.memo(({ className }: { className?: string }) => {
  const tab = useShellStore((s) => s.rightTab);
  const showTab = useShellStore((s) => s.showTab);

  return (
    <aside
      aria-label="Panel samping"
      className={classNames(
        "flex h-[calc(100dvh-var(--shell-top))] flex-col overflow-hidden border-l border-line bg-chrome",
        className,
      )}
    >
      <div
        role="tablist"
        aria-label="Panel samping"
        className="flex shrink-0 gap-5 border-b border-line px-4"
      >
        <button
          type="button"
          role="tab"
          id="panel-tab-today"
          aria-selected={tab === "today"}
          aria-controls="panel-today"
          onClick={() => showTab("today")}
          className={classNames(
            "-mb-px cursor-pointer border-b-2 py-2.5 text-[13.5px] focus-ring",
            tab === "today"
              ? "border-accent font-extrabold text-ink"
              : "border-transparent font-semibold text-ink-2 hover:text-ink",
          )}
        >
          Hari ini
        </button>
      </div>
      <div
        role="tabpanel"
        id="panel-today"
        aria-labelledby="panel-tab-today"
        className="min-h-0 flex-1 overflow-y-auto"
      >
        <TodayPane />
      </div>
    </aside>
  );
});

RightPanel.displayName = "RightPanel";

export default RightPanel;
