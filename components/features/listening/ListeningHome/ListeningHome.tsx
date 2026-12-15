"use client";

import classNames from "classnames";
import Link from "next/link";
import React, { useSyncExternalStore } from "react";

import PageHead from "@/components/ui/page-head";
import { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import { levelName } from "@/const/levels.constant";
import { tujuanLabel } from "@/const/tujuan.constant";
import {
  DIKTE_PASS,
  findGaps,
  homeAudio,
  kindLabel,
  stepsOf,
} from "@/lib/helpers/audio-flow.helper";
import { dailyLabel } from "@/lib/helpers/reading.helper";
import { useListeningItems } from "@/lib/hooks/listening/useListening";
import { useShellData } from "@/lib/hooks/useShellData";
import { useRencana } from "@/lib/rencana/useRencana";
import type { ListeningItem } from "@/lib/types/listening.types";
import type { LevelId } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";
import { audioScores, useListeningStore } from "@/stores/useListeningStore";
import { useTujuan } from "@/stores/usePlanStore";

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
    <Chip>Belum</Chip>
  ) : (
    <Chip tone={score >= DIKTE_PASS * 100 ? "ok" : "warn"}>Dikte {score}%</Chip>
  );

const kindOf = (i: ListeningItem) =>
  `${kindLabel(i)}${i.goal ? ` · ${tujuanLabel(i.goal)}` : ""}`;

const Row = ({
  item,
  sub,
  score,
}: {
  item: ListeningItem;
  sub: string;
  score: number | undefined;
}) => (
  <Link
    href={ROUTES.listeningAudio(item.id)}
    className="flex min-h-11 items-center gap-3 border-b border-line py-2.5 no-underline focus-ring"
  >
    <span
      aria-hidden
      className="flex size-9 shrink-0 items-center justify-center rounded-[8px] border border-accent-line bg-accent-wash"
    >
      <svg width="12" height="12" viewBox="0 0 16 16">
        <path d="M4 2.5v11l9-5.5z" className="fill-accent" />
      </svg>
    </span>
    <span className="flex min-w-0 flex-1 flex-col gap-px">
      <span className="text-[15px] font-bold text-ink">{item.title}</span>
      <span className="text-[13px] text-ink-2">{sub}</span>
    </span>
    <ScoreChip score={score} />
  </Link>
);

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

// "Menyimak" home (mock "Menyimak satu audio"): today's audio, the weekly
// checkpoint, this week's audio and earlier ones. Phones: one column in that
// order; from 1100px today's and earlier audio on the left, the checkpoint
// and this week's on the right.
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
  const { hero, weekly, earlier } = homeAudio(items ?? [], week);

  const today = isLoading ? (
    <Center>
      <span
        aria-hidden
        className="size-9 animate-spin rounded-full border-[3px] border-track border-t-accent"
      />
      Menyiapkan audio…
    </Center>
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
    <Center>
      <span className="opacity-50">
        <PulseOrb size={64} />
      </span>
      <span>
        <b className="text-ink">Belum ada audio hari ini.</b>
        <br />
        Biasanya muncul pagi hari. Sementara itu, coba audio minggu ini.
      </span>
    </Center>
  ) : (
    <div className="flex flex-col gap-3 rounded-[14px] border border-accent-line bg-accent-wash p-4 lg:flex-row lg:items-center lg:gap-7 lg:p-6">
      <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
        <span className="rounded-[6px] bg-accent-tint px-2 py-[3px] text-xs font-bold text-accent-edge">
          {kindOf(hero)}
        </span>
        <span className="text-[19px] leading-[1.25] font-bold text-ink lg:text-2xl">
          {hero.title}
        </span>
        <span className="text-sm leading-normal text-ink-2">
          {kindLabel(hero)} singkat, {hero.lines.length}{" "}
          {hero.type === "dialog" ? "pesan" : "kalimat"}. Sekitar 5 menit,{" "}
          {stepsOf(findGaps(hero.lines).length).length} langkah.
        </span>
      </div>
      <div className="flex flex-col items-center gap-3.5 lg:w-60 lg:shrink-0">
        <span className="flex size-[72px] items-center justify-center lg:size-[84px]">
          <span className="lg:scale-[1.1667]">
            <PulseOrb size={72} />
          </span>
        </span>
        <Link
          href={ROUTES.listeningAudio(hero.id)}
          className="flex min-h-12 items-center justify-center gap-2 self-stretch rounded-[10px] bg-accent text-base font-bold text-on-accent no-underline focus-ring"
        >
          <Tri className="fill-on-accent" />
          Mulai dengar
        </Link>
      </div>
    </div>
  );

  const best = syarat?.nilai;
  const checkpoint = syarat && (
    <section className="flex flex-col gap-2 max-lg:order-2">
      <h2 className={H2}>Checkpoint minggu ini</h2>
      <div
        className={classNames(
          "flex items-center gap-2.5 rounded-[12px] px-3.5 py-3",
          syarat.ok
            ? "bg-ok-bg text-ok"
            : best === undefined
              ? "bg-sunken text-ink-2"
              : "bg-warn-bg text-warn",
        )}
      >
        {syarat.ok && (
          <svg aria-hidden width="20" height="20" viewBox="0 0 20 20">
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
        )}
        <div className="flex flex-col">
          <span className="text-base font-bold">
            {syarat.ok
              ? "Lulus"
              : best === undefined
                ? "Belum dikerjakan"
                : "Belum lulus"}
          </span>
          <span className="text-[13px]">
            {best === undefined
              ? `Selesaikan satu audio dengan dikte minimal ${DIKTE_PASS * 100}%.`
              : `Skor dikte terbaik: ${Math.round(best * 100)}% (syarat ${DIKTE_PASS * 100}%)`}
          </span>
        </div>
      </div>
    </section>
  );

  return (
    <section className="flex flex-col gap-[22px]">
      <PageHead
        title="Menyimak"
        lead={
          <span className="max-md:hidden">
            Latih kemampuan menyimak melalui audio pendek. {levelName(level)} ·
            Minggu {week} · {tujuanLabel(goal)}
          </span>
        }
      />
      <div className="flex flex-col gap-[22px] lg:flex-row lg:items-start lg:gap-10">
        <div className="flex min-w-0 flex-1 flex-col gap-6 max-lg:contents">
          <section className="flex flex-col gap-2 max-lg:order-1">
            <h2 className={H2}>Audio hari ini</h2>
            {today}
          </section>
          {earlier.length > 0 && (
            <section className="flex flex-col max-lg:order-4">
              <h2 className={H2}>Audio sebelumnya</h2>
              {earlier.map((i) => (
                <Row
                  key={i.id}
                  item={i}
                  sub={`${i.day ? dailyLabel(i.day) : `Minggu ${i.week}`} · ${kindLabel(i)}`}
                  score={scores[i.id]}
                />
              ))}
            </section>
          )}
        </div>
        <div className="flex flex-col gap-6 max-lg:contents lg:w-[380px] lg:shrink-0">
          {checkpoint}
          {!isLoading && !isError && (
            <section className="flex flex-col max-lg:order-3">
              <h2 className={H2}>Audio minggu ini</h2>
              {weekly.length ? (
                weekly.map((i) => (
                  <Row
                    key={i.id}
                    item={i}
                    sub={kindOf(i)}
                    score={scores[i.id]}
                  />
                ))
              ) : (
                <p className="m-0 border-b border-line py-2.5 text-[13px] text-ink-2">
                  Belum ada audio untuk minggu {week}.
                </p>
              )}
            </section>
          )}
        </div>
      </div>
    </section>
  );
};

export default ListeningHome;
