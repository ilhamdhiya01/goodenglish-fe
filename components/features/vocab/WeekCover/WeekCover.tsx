"use client";

import React, { useEffect, useState } from "react";
import { LuChevronDown, LuListFilter } from "react-icons/lu";

import ExamCard from "@/components/features/tests/ExamCard";
import WeekSidebar from "@/components/features/vocab/WeekSidebar/WeekSidebar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import IconButton from "@/components/ui/icon-button";
import Lead from "@/components/ui/lead";
import Pill from "@/components/ui/pill";
import ProgressBar from "@/components/ui/progress-bar";
import SectionLabel from "@/components/ui/section-label";
import Sheet from "@/components/ui/sheet";
import { levelName } from "@/const/levels.constant";
import type { LevelData } from "@/lib/helpers/level-data.helper";
import { itemKey, today } from "@/lib/helpers/storage.helper";
import { useShellData } from "@/lib/hooks/useShellData";
import { laporAktivitas } from "@/lib/rencana/lapor";
import type { PlanRow } from "@/lib/types/vocab.types";
import { useLaporanStore } from "@/stores/useLaporanStore";
import { useQuizStore } from "@/stores/useQuizStore";

interface Props {
  data: LevelData;
  /** Phones: opens "Mode & jenis" (VocabFilterSheet). */
  onFilter: () => void;
}

// Cover of the open week: label, title, topic, known / total, and the
// "Tes cepat" launcher (this week or every week). Below 1100px the week list
// opens from "Minggu ▾" here instead of the right column. Phones (mock HP):
// no box, the title opens the weeks, Tes cepat beside the filter button.
const WeekCover = React.memo(({ data, onFilter }: Props) => {
  const { level, week, all, known } = useShellData();
  const scope = useQuizStore((s) => s.scope);
  const setScope = useQuizStore((s) => s.setScope);
  const startQuiz = useQuizStore((s) => s.start);
  const [weeks, setWeeks] = useState(false);

  const d = data.V[String(week)];
  const pl: PlanRow = data.plan[week - 1] || [week, "—", "—", "—"];
  const items = d?.items || [];
  const kn = items.filter(
    (it) => known[itemKey(level, week, it[0], it[1])],
  ).length;

  // Rencana: how many words of this week are left (once a day per week).
  // Only a state, never a tick: it lets Rencana offer "Lewati" when the
  // week is already all marked.
  // Sent a moment later, so jumping to a word (which also changes the week)
  // isn't slowed down; cancelled if the week changes again meanwhile.
  useEffect(() => {
    if (!items.length) return;
    const t = setTimeout(() => {
      const T = today();
      const sent = useLaporanStore
        .getState()
        .items.some(
          (l) =>
            l.jenis === "status_kata_minggu" &&
            l.day === T &&
            l.level === level &&
            l.week === week,
        );
      if (!sent)
        laporAktivitas("status_kata_minggu", {
          level,
          week,
          data: { sisa: items.length - kn, total: items.length },
        });
    }, 1500);
    return () => clearTimeout(t);
  }, [level, week, kn, items.length]);

  // A week with too few words is tested over every week, and logged so.
  const start = () =>
    scope === "week"
      ? startQuiz(
          all.filter((x) => x.w === week),
          "week",
          all,
        )
      : startQuiz(all, "all");

  return (
    // Wider (three-column layout): the page's head, no box.
    <Card
      pad="lg"
      plain
      className="gap-3 max-md:gap-2 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 max-md:flex-nowrap max-md:items-end max-md:justify-start max-md:gap-1">
        <div className="flex min-w-0 flex-col gap-1 max-md:gap-0.5">
          <SectionLabel>
            Minggu {week}
            <span className="max-md:hidden"> · {levelName(level)}</span>
            {d ? ` · ${items.length} item` : " · segera"}
          </SectionLabel>
          <h2 className="m-0 font-display text-2xl leading-[30px] [font-weight:var(--display-weight)] tracking-[-0.02em] text-ink max-md:text-[22px] max-md:leading-7 md:text-[23px] md:leading-tight flat:font-extrabold flat:tracking-normal">
            {d?.title || pl[1]}
          </h2>
        </div>
        <Button
          variant="outline"
          size="sm"
          aria-haspopup="dialog"
          onClick={() => setWeeks(true)}
          className="max-md:min-h-9 max-md:shrink-0 max-md:border-0! max-md:bg-transparent! max-md:px-1.5 max-md:text-ink-2! max-md:shadow-none @min-[56rem]:hidden"
        >
          <span className="max-md:sr-only">Minggu</span>
          <LuChevronDown aria-hidden size={14} className="max-md:size-[18px]" />
        </Button>
      </div>
      {d ? (
        <>
          <Lead className="max-md:hidden">{d.topic}</Lead>
          <ProgressBar
            pct={items.length ? (kn / items.length) * 100 : 0}
            label={`${kn} dari ${items.length} hafal`}
            className="max-w-[420px] max-md:mt-2 max-md:flex-col max-md:items-stretch max-md:gap-2 max-md:[&>[role=progressbar]]:flex-none max-md:[&>span]:text-[13px] max-md:[&>span]:font-bold"
          />
        </>
      ) : (
        <Lead>
          Fokus tense: <b>{pl[2]}</b> · Kata sambung: {pl[3]}. Materi minggu ini
          belum tersedia di level ini. Topik, tense, dan kata sambung di atas
          adalah rencananya.
        </Lead>
      )}
      <div className="flex flex-wrap items-center gap-2 pt-1 max-md:flex-nowrap max-md:pt-3">
        {/* Phones: an outline button (the page has no other main action);
            where its questions come from is in "Mode & jenis". */}
        <Button
          variant="green"
          data-guide="tes-cepat"
          onClick={start}
          className="max-md:flex-1 max-md:rounded-md max-md:border-line! max-md:bg-surface! max-md:text-ink!"
        >
          Tes cepat · 20 soal
        </Button>
        <Pill
          size="sm"
          on={scope === "week"}
          title="Soal hanya dari minggu yang sedang dibuka"
          onClick={() => setScope("week")}
          className="max-md:hidden"
        >
          Minggu ini
        </Pill>
        <Pill
          size="sm"
          on={scope === "all"}
          title="Soal dari semua minggu di level ini"
          onClick={() => setScope("all")}
          className="max-md:hidden"
        >
          Semua
        </Pill>
        <IconButton
          aria-label="Mode & jenis"
          aria-haspopup="dialog"
          data-guide="mode-belajar"
          onClick={onFilter}
          className="size-12! rounded-md md:hidden flat:border flat:border-line!"
        >
          <LuListFilter aria-hidden size={20} />
        </IconButton>
      </div>
      <ExamCard compact />
      {weeks && (
        <Sheet label="Pilih minggu" onClose={() => setWeeks(false)}>
          <WeekSidebar data={data} bare onPicked={() => setWeeks(false)} />
        </Sheet>
      )}
    </Card>
  );
});

WeekCover.displayName = "WeekCover";

export default WeekCover;
