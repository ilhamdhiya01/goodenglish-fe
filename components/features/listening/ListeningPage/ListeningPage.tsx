"use client";

import React from "react";

import LineTabs from "@/components/ui/line-tabs";
import PageHead from "@/components/ui/page-head";
import { LEVELS } from "@/const/levels.constant";
import { stopSpeaking } from "@/lib/helpers/speech.helper";
import { useShellData } from "@/lib/hooks/useShellData";
import { LISTENING_TABS, type ListeningTab } from "@/lib/types/listening.types";
import { ROUTES } from "@/routes";

import DictationTab from "../DictationTab";
import ListenAnswerTab from "../ListenAnswerTab";
import MinimalPairsTab from "../MinimalPairsTab";

const BODY: Record<ListeningTab, React.ComponentType> = {
  dikte: DictationTab,
  dengar: ListenAnswerTab,
  bunyi: MinimalPairsTab,
};

// "Menyimak": listening practice in three tabs, following the active level
// and week. `tab` is validated by app/(main)/listening/[tab]/page.tsx.
// One layout on every screen. A running set (data-listen-running) hides the
// page head on phones and the line under the title on wider screens; a
// phone focus screen (FocusHeader) hides the tabs too.
const ListeningPage = ({ tab }: { tab: ListeningTab }) => {
  const { level, week } = useShellData();
  const levelName = (LEVELS.find((l) => l[0] === level) || [])[1] || level;
  const Body = BODY[tab];
  return (
    <section className="group/listen flex flex-col gap-5 max-md:gap-4">
      {/* Title, a line under it (gone while a set runs; phones: the whole
          head, the set has its own), then the underlined tabs (phones:
          hidden on a focus screen). */}
      <PageHead
        className="max-md:group-has-[[data-listen-running]]/listen:hidden"
        title="Menyimak"
        lead={
          <span className="group-has-[[data-listen-running]]/listen:hidden">
            {String(levelName)} · Minggu {week} · Latih telinga memahami bahasa
            Inggris yang diucapkan.
          </span>
        }
      />
      <LineTabs
        label="Bagian Menyimak"
        value={tab}
        onNavigate={stopSpeaking}
        className="max-md:group-has-[[data-focus-screen]]/listen:hidden"
        items={LISTENING_TABS.map((t) => ({
          id: t.id,
          label: t.label,
          href: ROUTES.listeningTab(t.id),
        }))}
      />
      {/* Remount per tab and per level/week so a running set starts clean. */}
      <Body key={`${tab}-${level}-${week}`} />
    </section>
  );
};

export default ListeningPage;
