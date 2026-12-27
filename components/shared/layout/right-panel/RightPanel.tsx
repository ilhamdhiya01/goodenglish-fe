"use client";

import classNames from "classnames";
import React, { useEffect } from "react";
import { LuSparkles } from "react-icons/lu";

import AiChat from "@/components/features/ai/AiChat";
import { useAiChatStore } from "@/stores/useAiChatStore";
import { type RightTab, useShellStore } from "@/stores/useShellStore";

import TodayBones from "./TodayBones";
import TodayPane from "./TodayPane";

interface RightPanelProps {
  /** The token has Rencana ("Hari ini") / Tanya AI. */
  hasPlan: boolean;
  hasAi: boolean;
  /** The app is loading: the tabs, and blocks for what they hold. */
  loading?: boolean;
  className?: string;
}

// The frame's right panel (≥700px), two tabs: "Hari ini" (checkpoint, level
// exam, today's numbers) and "Tanya AI" (the chat, docked). Tanya AI being
// open (useAiChatStore.open) is the same as its tab showing, so a word
// card's "Tanya AI" lands here too (AppShell switches the tab).
const RightPanel = React.memo(
  ({ hasPlan, hasAi, loading, className }: RightPanelProps) => {
    const picked = useShellStore((s) => s.rightTab);
    const tab: RightTab = !hasPlan ? "ai" : !hasAi ? "today" : picked;
    // Showing the chat (also when the panel comes back on it) is Tanya AI
    // being open: the guide's AI tour and Ulang's muted keys go by that.
    useEffect(() => {
      if (tab === "ai" && !loading) useAiChatStore.getState().setOpen(true);
    }, [tab, loading]);

    const pick = (t: RightTab) => {
      useAiChatStore.getState().setOpen(t === "ai");
      useShellStore.getState().showTab(t);
    };
    // Tanya AI shows as the AI icon only; its name stays for screen readers.
    const tabs: {
      id: RightTab;
      label: React.ReactNode;
      name?: string;
      show: boolean;
    }[] = [
      { id: "today", label: "Hari ini", show: hasPlan },
      {
        id: "ai",
        label: <LuSparkles aria-hidden size={18} />,
        name: "Tanya AI",
        show: hasAi,
      },
    ];

    return (
      <aside
        aria-label="Panel samping"
        className={classNames(
          "flex h-[calc(100dvh-var(--frame-top))] flex-col overflow-hidden border-l border-line bg-chrome",
          className,
        )}
      >
        <div
          role="tablist"
          aria-label="Panel samping"
          className="flex shrink-0 gap-5 border-b border-line px-4"
        >
          {tabs
            .filter((t) => t.show)
            .map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`panel-tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`panel-${t.id}`}
                aria-label={t.name}
                title={t.name}
                // The guide's "Tanya AI" step, and (like the phone's top-bar
                // button) not a press "outside" the chat.
                data-guide={t.id === "ai" ? "tanya-ai" : undefined}
                data-ai-trigger={t.id === "ai" ? "" : undefined}
                onClick={() => pick(t.id)}
                className={classNames(
                  "-mb-px inline-flex cursor-pointer items-center border-b-2 py-2.5 text-[13.5px] focus-ring",
                  tab === t.id
                    ? "border-accent font-extrabold text-ink"
                    : "border-transparent font-semibold text-ink-2 hover:text-ink",
                )}
              >
                {t.label}
              </button>
            ))}
        </div>
        <div
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={`panel-tab-${tab}`}
          className={classNames(
            "min-h-0 flex-1",
            tab === "today" ? "overflow-y-auto" : "flex flex-col",
          )}
        >
          {loading ? (
            <TodayBones />
          ) : tab === "today" ? (
            <TodayPane />
          ) : (
            <AiChat docked />
          )}
        </div>
      </aside>
    );
  },
);

RightPanel.displayName = "RightPanel";

export default RightPanel;
