"use client";

import Link from "next/link";
import React from "react";

import Lead from "@/components/ui/lead";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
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
// Phone: a running set hides the page head (data-listen-running), a focus
// screen (FocusHeader) the tabs too.
const ListeningPage = ({ tab }: { tab: ListeningTab }) => {
  const { level, week } = useShellData();
  const levelName = (LEVELS.find((l) => l[0] === level) || [])[1] || level;
  const Body = BODY[tab];
  return (
    <section className="group/listen flex flex-col gap-5 max-md:gap-4">
      <div className="flex max-w-[760px] flex-col gap-1.5 max-md:gap-0.5 max-md:group-has-[[data-listen-running]]/listen:hidden">
        <SectionLabel
          tone="green"
          className="max-md:leading-[22px] max-md:font-semibold! max-md:text-ink-2"
        >
          {String(levelName)} · minggu {week}
        </SectionLabel>
        <PageHeading>Menyimak</PageHeading>
        <Lead className="max-md:hidden">
          Latih telinga memahami bahasa Inggris yang diucapkan. Soal diambil
          dari minggu ini dan minggu-minggu sebelumnya. Tahap berikutnya terbuka
          kalau akurasimu ≥ 80%.
        </Lead>
      </div>
      <nav
        aria-label="Bagian Menyimak"
        className="flex gap-2 overflow-x-auto pb-1 max-md:gap-1 max-md:rounded-lg max-md:bg-sunken max-md:p-1 max-md:group-has-[[data-focus-screen]]/listen:hidden"
      >
        {LISTENING_TABS.map((t) => (
          <Link
            key={t.id}
            href={ROUTES.listeningTab(t.id)}
            aria-current={t.id === tab ? "page" : undefined}
            onClick={stopSpeaking}
            className="hit-44 inline-flex min-h-[38px] shrink-0 items-center rounded-full border-2 border-control bg-surface px-4 text-sm font-semibold whitespace-nowrap text-ink focus-ring hover:bg-sunken aria-[current=page]:border-accent-line aria-[current=page]:bg-accent-tint aria-[current=page]:text-accent-edge max-md:h-11 max-md:flex-1 max-md:justify-center max-md:rounded-[10px] max-md:border-0 max-md:bg-transparent max-md:px-1.5 max-md:text-ink-2 max-md:hover:bg-transparent max-md:aria-[current=page]:bg-surface max-md:aria-[current=page]:font-extrabold max-md:aria-[current=page]:text-ink max-md:aria-[current=page]:shadow-raised"
          >
            {t.label}
          </Link>
        ))}
      </nav>
      {/* Remount per tab and per level/week so a running set starts clean. */}
      <Body key={`${tab}-${level}-${week}`} />
    </section>
  );
};

export default ListeningPage;
