"use client";

import classNames from "classnames";
import Link from "next/link";
import React, { useSyncExternalStore } from "react";

import Gegi from "@/components/brand/Gegi";
import PageHead from "@/components/ui/page-head";
import { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import Skeleton from "@/components/ui/skeleton";
import { levelName } from "@/const/levels.constant";
import { tujuanLabel } from "@/const/tujuan.constant";
import {
  DIKTE_PASS,
  findGaps,
  homeAudio,
  kindLabel,
  stepsOf,
  weekDays,
} from "@/lib/helpers/audio-flow.helper";
import { dailyLabel, dateLabel, wibDay } from "@/lib/helpers/reading.helper";
import { useListeningItems } from "@/lib/hooks/listening/useListening";
import { useShellData } from "@/lib/hooks/useShellData";
import { useRencana } from "@/lib/rencana/useRencana";
import type { ListeningItem } from "@/lib/types/listening.types";
import type { LevelId } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";
import { audioScores, useListeningStore } from "@/stores/useListeningStore";
import { useTujuan } from "@/stores/usePlanStore";

import { TodayAudioBones, WeekAudioBones } from "../ListeningSkeleton";

const H2 = "m-0 text-base font-bold text-ink";

const Tri = ({ className }: { className: string }) => (
  <svg aria-hidden width="14" height="14" viewBox="0 0 16 16">
    <path d="M4 2.5v11l9-5.5z" className={className} />
  </svg>
);

const Chip = ({
  tone = "plain",
  children,
}: {
  tone?: "plain" | "ok" | "warn";
  children: React.ReactNode;
}) => (
  <span
    className={classNames(
      "shrink-0 rounded-[6px] px-2 py-[3px] text-xs font-bold",
      tone === "ok"
        ? "bg-ok-bg text-ok"
        : tone === "warn"
          ? "bg-warn-bg text-warn"
          : "bg-sunken text-ink-2",
    )}
  >
    {children}
  </span>
);

const ScoreChip = ({ score }: { score: number | undefined }) =>
  score === undefined ? (
    <span className="shrink-0 text-[13px] font-semibold text-ink-2">Belum</span>
  ) : score >= DIKTE_PASS * 100 ? (
    <Chip tone="ok">
      ✓ <span className="max-lg:hidden">Dikte </span>
      {score}%
    </Chip>
  ) : (
    <Chip tone="warn">
      <span className="max-lg:hidden">Dikte </span>
      {score}%
    </Chip>
  );

const PlayBox = () => (
  <span
    aria-hidden
    className="flex size-9 shrink-0 items-center justify-center rounded-[8px] border border-accent-line bg-accent-wash"
  >
    <svg width="12" height="12" viewBox="0 0 16 16">
      <path d="M4 2.5v11l9-5.5z" className="fill-accent" />
    </svg>
  </span>
);

const unitOf = (i: ListeningItem) =>
  `${i.lines.length} ${i.type === "dialog" ? "pesan" : "kalimat"}`;

const Row = ({
  item,
  score,
}: {
  item: ListeningItem;
  score: number | undefined;
}) => (
  <Link
    href={ROUTES.listeningAudio(item.id)}
    className="group flex min-h-11 items-center gap-3 border-b border-line py-2.5 no-underline focus-ring"
  >
    <PlayBox />
    <span className="flex min-w-0 flex-1 flex-col gap-px">
      <span className="text-[15px] font-bold text-ink group-hover:underline">
        {item.title}
      </span>
      <span className="text-[13px] text-ink-2">{kindLabel(item)}</span>
    </span>
    <ScoreChip score={score} />
  </Link>
);

// Today's second audio, under the main card.
const AlsoRow = ({
  item,
  score,
}: {
  item: ListeningItem;
  score: number | undefined;
}) => (
  <Link
    href={ROUTES.listeningAudio(item.id)}
    className="group flex items-center gap-3 rounded-[12px] border border-line bg-surface px-3.5 py-3 no-underline focus-ring lg:gap-3.5 lg:pr-4 lg:pl-6"
  >
    <PlayBox />
    <span className="flex min-w-0 flex-1 flex-col gap-px">
      <span className="text-[15px] font-bold text-ink group-hover:underline">
        {item.title}
      </span>
      <span className="text-[13px] text-ink-2">
        {kindLabel(item)}
        <span className="max-lg:hidden"> · {unitOf(item)}</span> · sekitar 5
        menit
      </span>
    </span>
    {score !== undefined ? (
      <ScoreChip score={score} />
    ) : (
      <>
        <span className="flex min-h-10 shrink-0 items-center rounded-[10px] border border-control/50 px-4 text-sm font-bold text-ink max-lg:hidden">
          Dengar
        </span>
        <svg
          aria-hidden
          width="16"
          height="16"
          viewBox="0 0 16 16"
          className="shrink-0 lg:hidden"
        >
          <path
            d="M6 3l5 5-5 5"
            fill="none"
            className="stroke-ink-2"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </>
    )}
  </Link>
);

const DAY_SHORT = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const DAY_LONG = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
  "Minggu",
];

const Center = ({ children }: { children: React.ReactNode }) => (
  <div className="flex flex-col items-center justify-center gap-3 rounded-[14px] border border-line px-4 py-8 text-center text-sm leading-normal text-ink-2">
    {children}
  </div>
);

const subscribeOnline = (cb: () => void) => {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
};

// "Menyimak" home (mock "Menyimak satu audio", boards HomeDesktopV5 and
// HomeHPV5): today's audio, this week's card with the checkpoint, and the
// earlier audio of this week by day. Phones: one column in that order; from
// a 60rem content area today's and earlier audio on the left, this week's
// card on the right.
const ListeningHome = () => {
  const { level, week } = useShellData();
  const goal = useTujuan();
  const { items, isLoading, isError, refetch } = useListeningItems(
    level as LevelId,
  );
  const results = useListeningStore((s) => s.results);
  const scores = audioScores(results);
  const syarat = useRencana().checkpoint.syarat.find(
    (c) => c.id === "menyimak",
  );
  const online = useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true,
  );
  const all = items ?? [];
  const { hero, also, earlier } = homeAudio(all);
  const today = wibDay();
  const days = weekDays();

  const todayCard = isLoading ? (
    <Skeleton label="Menyiapkan audio…">
      <TodayAudioBones />
    </Skeleton>
  ) : isError ? (
    <Center>
      <span>
        <b className="text-ink">
          {online ? "Audio belum bisa dimuat." : "Kamu sedang offline."}
        </b>
        <br />
        Audio hari ini butuh internet. Periksa koneksimu, lalu coba lagi.
      </span>
      <button
        type="button"
        onClick={() => void refetch()}
        className="flex min-h-11 cursor-pointer items-center rounded-[10px] border border-control bg-surface px-[18px] font-bold text-ink focus-ring"
      >
        Coba lagi
      </button>
    </Center>
  ) : !hero ? (
    <div className="flex flex-col items-center gap-3 rounded-[14px] border border-dashed border-control/50 px-6 py-10 text-center">
      <span className="opacity-50">
        <PulseOrb size={64} />
      </span>
      <b className="text-base text-ink">
        {all.length
          ? "Belum ada audio hari ini."
          : "Audio minggu baru sedang disiapkan."}
      </b>
      <span className="max-w-[440px] text-sm leading-normal text-ink-2">
        {all.length
          ? "Biasanya muncul pagi hari. Sementara itu, coba audio sebelumnya minggu ini."
          : "Biasanya muncul pagi hari. Audio minggu lalu sudah diganti, jadi daftar minggu ini masih kosong."}
      </span>
    </div>
  ) : (
    <>
      <div className="grid grid-cols-[56px_1fr] gap-x-3.5 gap-y-3 rounded-[14px] border border-accent-line bg-accent-wash p-4 lg:grid-cols-[72px_1fr_auto] lg:gap-x-6 lg:gap-y-1.5 lg:px-6 lg:py-5">
        <span className="flex size-14 items-center justify-center self-center lg:row-span-2 lg:size-[72px]">
          <span className="max-lg:scale-[0.7778]">
            <PulseOrb size={72} playing />
          </span>
        </span>
        <div className="flex min-w-0 flex-col items-start gap-[5px] self-center lg:gap-1.5 lg:self-end">
          <span className="rounded-[6px] bg-accent-tint px-2 py-[3px] text-xs font-bold text-accent-edge">
            {kindLabel(hero)}
          </span>
          <span className="text-lg leading-[1.25] font-bold text-ink lg:text-[22px]">
            {hero.title}
          </span>
        </div>
        <span className="col-span-2 text-sm text-ink-2 lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:self-start">
          {unitOf(hero)} · sekitar 5 menit ·{" "}
          {stepsOf(findGaps(hero.lines).length).length} langkah
        </span>
        <Link
          href={ROUTES.listeningAudio(hero.id)}
          className="col-span-2 flex min-h-12 items-center justify-center gap-2 self-center rounded-[10px] bg-accent text-base font-bold text-on-accent no-underline focus-ring lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:px-[22px]"
        >
          <Tri className="fill-on-accent" />
          Mulai dengar
        </Link>
      </div>
      {also.map((i) => (
        <AlsoRow key={i.id} item={i} score={scores[i.id]} />
      ))}
    </>
  );

  const doneOn = (day: string) => {
    const of = all.filter((i) => i.day === day);
    return { total: of.length, done: of.filter((i) => i.id in scores).length };
  };
  // A day counts with one audio done: the second one is extra.
  const audioDays = days.filter((d) => doneOn(d).total > 0);
  const doneDays = audioDays.filter((d) => doneOn(d).done > 0).length;
  const best = syarat?.nilai;

  const weekCard = isLoading ? (
    <Skeleton className="@max-[60rem]:order-2">
      <WeekAudioBones />
    </Skeleton>
  ) : isError ? null : (
    <section className="flex flex-col gap-2 @max-[60rem]:order-2">
      <h2 className={H2}>Minggu ini</h2>
      <div className="flex flex-col gap-3 rounded-[12px] border border-line bg-surface p-3.5 lg:gap-3.5 lg:p-4">
        <div className="flex items-baseline justify-between gap-2 lg:flex-col lg:items-start lg:justify-start lg:gap-0.5">
          <span className="text-[15px] font-bold text-ink lg:text-base">
            {audioDays.length
              ? `${doneDays} dari ${audioDays.length} hari menyimak`
              : "Belum ada audio"}
          </span>
          <span className="text-xs text-ink-2 lg:hidden">
            Mulai dari awal tiap Senin
          </span>
          <span className="text-[13px] leading-[1.45] text-ink-2 max-lg:hidden">
            Cukup satu audio sehari. Tiap Senin daftar ini mulai dari awal.
          </span>
        </div>
        <ol
          aria-label="Hari menyimak"
          className="m-0 grid list-none grid-cols-7 gap-1 p-0 lg:gap-1.5"
        >
          {days.map((d, k) => {
            const { total: n, done: m } = doneOn(d);
            const ok = m > 0;
            const isToday = d === today;
            return (
              <li
                key={d}
                aria-label={`${DAY_LONG[k]}${isToday ? ", hari ini" : ""}: ${!n ? "belum ada audio" : ok ? "selesai" : "belum"}`}
                className="flex flex-col items-center gap-1"
              >
                <span
                  className={classNames(
                    "text-[11px] lg:text-xs",
                    isToday ? "font-bold text-accent-edge" : "text-ink-2",
                  )}
                >
                  {DAY_SHORT[k]}
                </span>
                <span
                  className={classNames(
                    "flex h-[34px] items-center justify-center self-stretch rounded-[7px] text-xs lg:h-10 lg:rounded-[8px] lg:text-[13px]",
                    isToday
                      ? "border-2 border-accent bg-accent-wash text-accent-edge"
                      : !n
                        ? "border border-dashed border-control/50 text-ink-2"
                        : ok
                          ? "bg-ok-bg text-ok"
                          : "bg-sunken text-ink",
                    n > 0 && "font-bold",
                  )}
                >
                  {ok ? "✓" : "–"}
                </span>
              </li>
            );
          })}
        </ol>
        {syarat &&
          (syarat.ok ? (
            <div className="flex items-center gap-2 border-t border-line pt-2.5 lg:pt-3">
              <svg aria-hidden width="18" height="18" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="10" className="fill-ok" />
                <path
                  d="M5.5 10.5l3 3 6-6.5"
                  fill="none"
                  className="stroke-ok-bg"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[13px] text-ok">
                <b>Checkpoint lulus</b> · dikte terbaik{" "}
                {Math.round((best ?? 0) * 100)}%
                <span className="max-lg:hidden">
                  {" "}
                  (syarat {DIKTE_PASS * 100}%)
                </span>
              </span>
            </div>
          ) : (
            <div
              className={classNames(
                "flex flex-col gap-px border-t border-line pt-2.5 text-[13px] lg:pt-3",
                best === undefined ? "text-ink-2" : "text-warn",
              )}
            >
              <b className={best === undefined ? "text-ink" : undefined}>
                {best === undefined
                  ? "Checkpoint belum dikerjakan"
                  : "Checkpoint belum lulus"}
              </b>
              <span>
                {best === undefined
                  ? `Selesaikan satu audio dengan dikte minimal ${DIKTE_PASS * 100}% pada percobaan pertama.`
                  : `Skor dikte terbaik: ${Math.round(best * 100)}% (syarat ${DIKTE_PASS * 100}%)`}
              </span>
            </div>
          ))}
      </div>
    </section>
  );

  return (
    <section className="flex flex-col gap-[22px]">
      <PageHead
        title="Menyimak"
        // The page's one Gegi: listening, or sad when today's audio failed.
        actions={<Gegi mood={isError ? "sedih" : "menyimak"} size={96} />}
        lead={
          <span className="max-md:hidden">
            Satu percakapan dan satu pesan suara baru setiap hari.{" "}
            {levelName(level)} · Minggu {week} · {tujuanLabel(goal)}
          </span>
        }
      />
      <div className="flex flex-col gap-[22px] @min-[60rem]:flex-row @min-[60rem]:items-start @min-[60rem]:gap-10">
        <div className="flex min-w-0 flex-1 flex-col gap-7 @max-[60rem]:contents">
          <section className="flex flex-col gap-2.5 @max-[60rem]:order-1">
            <h2 className={H2}>
              Hari ini{" "}
              <span className="font-semibold text-ink-2">
                · {dateLabel(today)}
              </span>
            </h2>
            {todayCard}
          </section>
          {earlier.length > 0 && (
            <section className="flex flex-col @max-[60rem]:order-3">
              <h2 className={classNames(H2, "mb-0.5")}>
                Sebelumnya minggu ini
              </h2>
              {earlier.map((g, k) => (
                <React.Fragment key={g.day}>
                  <h3
                    className={classNames(
                      "m-0 pb-1 text-[13px] font-bold text-ink-2",
                      k ? "pt-3.5" : "pt-3",
                    )}
                  >
                    {dailyLabel(g.day) === "Kemarin"
                      ? `Kemarin · ${dateLabel(g.day)}`
                      : dateLabel(g.day)}
                  </h3>
                  {g.items.map((i) => (
                    <Row key={i.id} item={i} score={scores[i.id]} />
                  ))}
                </React.Fragment>
              ))}
            </section>
          )}
        </div>
        <div className="flex flex-col gap-6 @max-[60rem]:contents @min-[60rem]:w-[380px] @min-[60rem]:shrink-0">
          {weekCard}
        </div>
      </div>
    </section>
  );
};

export default ListeningHome;
