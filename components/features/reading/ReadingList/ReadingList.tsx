"use client";

import Link from "next/link";
import React, { useMemo } from "react";
import { LuCircleCheck, LuNewspaper } from "react-icons/lu";

import Jalak from "@/components/brand/Jalak";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import PageHead from "@/components/ui/page-head";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
import { LEVELS } from "@/const/levels.constant";
import {
  dailyLabel,
  groupByWeek,
  readingMinutes,
} from "@/lib/helpers/reading.helper";
import { useReadingTexts } from "@/lib/hooks/reading/useReading";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useShellData } from "@/lib/hooks/useShellData";
import { type ReadingText, SLOT_WORDS } from "@/lib/types/reading.types";
import type { LevelId } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";
import { useReadingStore } from "@/stores/useReadingStore";

// Wider (three-column layout): one row per text, no box: a ball, the title
// with its kind / length / reading time, and the status on the right.
const TextLine = ({
  t,
  label,
  ball,
}: {
  t: ReadingText;
  label: string;
  ball: string;
}) => {
  const isDone = !!useReadingStore((s) => s.done[t.id]);
  return (
    <li className="border-t border-line first:border-t-0">
      <Link
        href={ROUTES.readingText(t.id)}
        className="group flex items-center gap-3 rounded-md px-2 py-3 text-ink no-underline focus-ring hover:bg-sunken"
      >
        <span
          aria-hidden
          style={{ "--ball": ball } as React.CSSProperties}
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-white orb-ball"
        >
          <LuNewspaper size={15} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[14px] font-bold group-hover:text-link">
            {t.title}
          </span>
          <span className="text-[12.5px] font-medium text-ink-2">
            {label} · ± {readingMinutes(t.wordCount)} menit baca
          </span>
        </span>
        {isDone ? (
          <span className="inline-flex shrink-0 items-center gap-1 text-[12px] font-bold text-ok">
            <LuCircleCheck aria-hidden size={14} />
            Selesai
          </span>
        ) : (
          <span className="shrink-0 text-[12px] font-bold text-ink-3">
            Belum dibaca
          </span>
        )}
      </Link>
    </li>
  );
};

/** Section label of the list ("BACAAN HARIAN · …"). */
const ListLabel = ({ children }: { children: React.ReactNode }) => (
  <h2 className="m-0 mb-1 text-[10.5px] font-extrabold tracking-[0.06em] text-ink-3 uppercase">
    {children}
  </h2>
);

// Phone (mock HP): one row per text, the status on the right.
const TextRow = ({ t, label }: { t: ReadingText; label: string }) => {
  const isDone = !!useReadingStore((s) => s.done[t.id]);
  return (
    <li>
      <Link
        href={ROUTES.readingText(t.id)}
        className="box-content! flex min-h-16 items-center gap-3 border-b-2 border-line py-2 text-ink no-underline focus-ring flat:border-b"
      >
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[13px] leading-[22px] font-semibold text-ink-2">
            {label}
          </span>
          <span className="font-extrabold">{t.title}</span>
        </span>
        <span className="shrink-0 text-[13px] font-bold text-ink-2">
          {isDone ? "Selesai" : "Belum dibaca"}
        </span>
      </Link>
    </li>
  );
};

// Phone: today's daily text up top, with its button.
const TodayCard = ({ t }: { t: ReadingText }) => {
  const isDone = !!useReadingStore((s) => s.done[t.id]);
  return (
    <div className="flex flex-col gap-2.5 rounded-[18px] bg-accent-tint p-4">
      <span className="text-[13px] leading-[22px] font-extrabold text-accent-edge">
        {dailyLabel(t.day!)} · {t.wordCount} kata · ±{" "}
        {readingMinutes(t.wordCount)} menit{isDone && " · ✓ selesai"}
      </span>
      <span className="text-xl leading-[26px] font-extrabold text-ink">
        {t.title}
      </span>
      <span className="text-sm leading-5 text-ink-2">
        Ketuk kata untuk melihat artinya, lalu jawab {t.questions.length} soal.
      </span>
      <Link
        href={ROUTES.readingText(t.id)}
        aria-label={`Mulai membaca: ${t.title} (${dailyLabel(t.day!)})`}
        className="flex min-h-[52px] items-center justify-center rounded-lg bg-accent text-base font-extrabold text-on-accent no-underline focus-ring"
      >
        Mulai membaca
      </Link>
    </div>
  );
};

// "Bacaan": the published texts of the active level: the daily ones (newest
// first), then the weekly A/B texts, the active week first.
const ReadingList = () => {
  const { level, week } = useShellData();
  const levelName = (LEVELS.find((l) => l[0] === level) || [])[1] || level;
  const { texts, isLoading, isError, refetch } = useReadingTexts(
    level as LevelId,
  );
  const daily = useMemo(
    () =>
      (texts ?? [])
        .filter((t) => t.day)
        .sort((a, b) => b.day!.localeCompare(a.day!)),
    [texts],
  );
  const groups = useMemo(
    () =>
      groupByWeek(
        (texts ?? []).filter((t) => !t.day),
        week,
      ),
    [texts, week],
  );
  const phone = useMediaQuery("(width < 43.75rem)");
  const status = isLoading ? (
    <Card tone="dashed" className="py-8 text-center">
      <span className="text-[15px] font-semibold text-ink-2">
        Memuat bacaan…
      </span>
    </Card>
  ) : isError ? (
    <Card tone="redBg" className="items-start">
      <span className="text-[15px] font-semibold text-ink">
        Bacaan belum bisa dimuat. Periksa koneksi internetmu.
      </span>
      <Button size="sm" onClick={() => void refetch()}>
        Coba lagi
      </Button>
    </Card>
  ) : !groups.length && !daily.length ? (
    <Card tone="dashed" className="items-center py-8 text-center">
      <Jalak mood="berpikir" />
      <span className="text-[15px] font-semibold text-ink-2">
        Belum ada bacaan untuk level ini. Bacaan baru muncul setiap hari; coba
        lagi nanti, ya.
      </span>
    </Card>
  ) : null;

  if (phone) {
    const today =
      daily[0] && dailyLabel(daily[0].day!) === "Hari ini" ? daily[0] : null;
    const earlier = today ? daily.slice(1) : daily;
    return (
      <section className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-0.5">
          <span className="text-[13px] leading-[22px] font-semibold text-ink-2">
            {String(levelName)} · minggu {week}
          </span>
          <PageHeading>Bacaan</PageHeading>
        </div>
        {status ?? (
          <>
            {today && <TodayCard t={today} />}
            {!!earlier.length && (
              <div className="flex flex-col">
                <h2 className="m-0 flex">
                  <SectionLabel>
                    {today ? "Bacaan harian sebelumnya" : "Bacaan harian"}
                  </SectionLabel>
                </h2>
                <ul className="m-0 list-none p-0">
                  {earlier.map((t) => (
                    <TextRow
                      key={t.id}
                      t={t}
                      label={`${dailyLabel(t.day!)} · ${t.wordCount} kata`}
                    />
                  ))}
                </ul>
              </div>
            )}
            {groups.map((g) => (
              <div key={g.week} className="flex flex-col">
                <h2 className="m-0 flex">
                  <SectionLabel>
                    Minggu {g.week}
                    {g.week === week && " · minggu ini"}
                  </SectionLabel>
                </h2>
                <ul className="m-0 list-none p-0">
                  {g.texts.map((t) => {
                    const [min, max] = SLOT_WORDS[t.slot];
                    return (
                      <TextRow
                        key={t.id}
                        t={t}
                        label={`Teks ${t.slot} · ${min}–${max} kata`}
                      />
                    );
                  })}
                </ul>
              </div>
            ))}
          </>
        )}
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-6">
      <PageHead
        title="Bacaan"
        lead={`${String(levelName)} · Minggu ${week} · Temui lagi kosakata minggu ini di dalam cerita pendek. Ketuk kata untuk melihat arti dan mendengarnya, simpan kata baru ke Ulang, lalu jawab 5 soal pemahaman.`}
      />

      {status ?? (
        <>
          {!!daily.length && (
            <div className="flex flex-col">
              <ListLabel>
                Bacaan harian · teks baru setiap hari, tema bebas
              </ListLabel>
              <ul className="m-0 list-none p-0">
                {daily.map((t) => (
                  <TextLine
                    key={t.id}
                    t={t}
                    ball="#c9a6d6"
                    label={`${dailyLabel(t.day!)} · ${t.wordCount} kata`}
                  />
                ))}
              </ul>
            </div>
          )}
          {groups.map((g) => (
            <div key={g.week} className="flex flex-col">
              <ListLabel>
                Minggu {g.week}
                {g.week === week && " · minggu ini"}
              </ListLabel>
              <ul className="m-0 list-none p-0">
                {g.texts.map((t) => {
                  const [min, max] = SLOT_WORDS[t.slot];
                  return (
                    <TextLine
                      key={t.id}
                      t={t}
                      ball="#8fa8d9"
                      label={`Teks ${t.slot} · ${min}–${max} kata`}
                    />
                  );
                })}
              </ul>
            </div>
          ))}
        </>
      )}
    </section>
  );
};

export default ReadingList;
