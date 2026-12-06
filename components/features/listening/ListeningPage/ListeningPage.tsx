"use client";

import Link from "next/link";
import React from "react";

import Lead from "@/components/ui/lead";
import LineTabs from "@/components/ui/line-tabs";
import PageHead from "@/components/ui/page-head";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
import { LEVELS } from "@/const/levels.constant";
import { stopSpeaking } from "@/lib/helpers/speech.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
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
// A running set (data-listen-running) hides the page head on phones and the
// line under the title on wider screens; a phone focus screen (FocusHeader)
// hides the tabs too.
const ListeningPage = ({ tab }: { tab: ListeningTab }) => {
  const { level, week } = useShellData();
  const levelName = (LEVELS.find((l) => l[0] === level) || [])[1] || level;
  const Body = BODY[tab];
  const phone = useMediaQuery("(width < 43.75rem)");
  return (
    <section className="group/listen flex flex-col gap-5 max-md:gap-4">
      {/* Wider screens (three-column layout): title, a line under it (gone
          while a set runs), then the underlined tabs. */}
      {!phone && (
        <>
          <PageHead
            title="Menyimak"
            lead={
              <span className="group-has-[[data-listen-running]]/listen:hidden">
                {String(levelName)} · Minggu {week} · Latih telinga memahami
                bahasa Inggris yang diucapkan.
              </span>
            }
          />
          <LineTabs
            label="Bagian Menyimak"
            value={tab}
            onNavigate={stopSpeaking}
            items={LISTENING_TABS.map((t) => ({
              id: t.id,
              label: t.label,
              href: ROUTES.listeningTab(t.id),
            }))}
          />
        </>
      )}
      {/* Phones: the level, the title and the segmented tabs (hidden while
          a set runs / on a focus screen). */}
      {phone && (
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 max-md:flex-col max-md:items-stretch max-md:gap-4">
          <div className="flex max-w-[760px] flex-col gap-1.5 max-md:gap-0.5 max-md:group-has-[[data-listen-running]]/listen:hidden">
            <SectionLabel
              tone="green"
              className="max-md:leading-[22px] max-md:font-semibold! max-md:text-ink-2"
            >
              {String(levelName)} · minggu {week}
            </SectionLabel>
            <PageHeading>Menyimak</PageHeading>
            <Lead className="max-md:hidden md:group-has-[[data-listen-running]]/listen:hidden">
              Latih telinga memahami bahasa Inggris yang diucapkan.
            </Lead>
          </div>
          <nav
            aria-label="Bagian Menyimak"
            className="flex gap-1 overflow-x-auto rounded-[14px] bg-sunken p-1 max-md:rounded-lg max-md:group-has-[[data-focus-screen]]/listen:hidden"
          >
            {LISTENING_TABS.map((t) => (
              <Link
                key={t.id}
                href={ROUTES.listeningTab(t.id)}
                aria-current={t.id === tab ? "page" : undefined}
                onClick={stopSpeaking}
                className="hit-44 inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-[10px] px-4 text-sm font-semibold whitespace-nowrap text-ink-2 focus-ring hover:text-ink aria-[current=page]:bg-surface aria-[current=page]:font-extrabold aria-[current=page]:text-ink aria-[current=page]:shadow-raised max-md:h-11 max-md:flex-1 max-md:px-1.5"
              >
                {t.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
      {/* Remount per tab and per level/week so a running set starts clean. */}
      <Body key={`${tab}-${level}-${week}`} />
    </section>
  );
};

export default ListeningPage;
