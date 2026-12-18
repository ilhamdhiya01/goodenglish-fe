"use client";

import classNames from "classnames";
import Link from "next/link";
import React from "react";
import {
  LuBookOpen,
  LuHeadphones,
  LuLock,
  LuMessagesSquare,
  LuPuzzle,
} from "react-icons/lu";

import { CheckpointTail } from "@/components/features/plan/CheckpointCard/CheckpointCard";
import { Tests } from "@/components/features/tests";
import { levelName } from "@/const/levels.constant";
import { type CheckpointId, RENCANA } from "@/const/rencana.config";
import {
  EXAM_OPEN_KNOWN,
  EXAM_OPEN_LAST_WEEK_KNOWN,
  examOpen,
  passedAttempt,
} from "@/lib/helpers/exam.helper";
import { useShellData } from "@/lib/hooks/useShellData";
import type { StatusSyarat } from "@/lib/rencana/evaluasi";
import { useRencana } from "@/lib/rencana/useRencana";
import { useExamStore } from "@/stores/useExamStore";
import { useLevelStore } from "@/stores/useLevelStore";

import { useNavItems } from "../nav/useNavItems";

// Each requirement as a ball with its icon (the orbit balls' look,
// orb-ball), in the pastel of the matching Rencana step.
const MARK: Record<CheckpointId, { icon: typeof LuBookOpen; ball: string }> = {
  kosakata: { icon: LuBookOpen, ball: "#8fa8d9" },
  grammar: { icon: LuPuzzle, ball: "#e2b35c" },
  menyimak: { icon: LuHeadphones, ball: "#e48fa6" },
  tugas: { icon: LuMessagesSquare, ball: "#e8a06a" },
};

// One short line per requirement (the full rule is the row's tooltip).
const SHORT: Record<CheckpointId, string> = {
  kosakata: `Tes cepat minimal ${Math.round(RENCANA.tesCepatLulus * 20)}/20`,
  grammar: `Latihan harian lulus ${RENCANA.checkpointLatihanHari} hari`,
  menyimak: `Dikte pertama satu audio minimal ${Math.round(RENCANA.dikteLulus * 100)}%`,
  tugas: "Main peran penuh, misi tercapai",
};

/** On the right of a row: "belum", or what passed it ("87%", "17/20"). */
const statusOf = (s: StatusSyarat) =>
  !s.ok
    ? "belum"
    : (s.ket.match(/\d+%/)?.[0] ?? s.ket.match(/\d+\/\d+/)?.[0] ?? "lulus");

const Label = ({ children }: { children: React.ReactNode }) => (
  <h3 className="m-0 flex justify-between text-[10.5px] font-extrabold tracking-[0.06em] text-ink-3 uppercase">
    {children}
  </h3>
);

const Stat = ({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) => {
  const inner = (
    <>
      <span className="text-[11px] font-semibold text-ink-3">{label}</span>
      <b className="text-[13px] font-bold text-ink">{value}</b>
    </>
  );
  return href ? (
    <Link
      href={href}
      className="flex flex-col rounded-md no-underline focus-ring hover:[&>b]:text-link"
    >
      {inner}
    </Link>
  ) : (
    <span className="flex flex-col">{inner}</span>
  );
};

// "Ujian akhir level": while locked, a grey lock ball, "Masih terkunci", and
// the share of words known on a bar towards the target; once open, waiting
// or passed, the exam card's own text and buttons.
const ExamPart = () => {
  const { level, week, data, examWords } = useShellData();
  const exam = useExamStore();
  const lastWeek = data.plan.length;
  const open = examOpen({
    known: examWords.known,
    total: examWords.total,
    week,
    lastWeek,
  });
  const locked = !open && !passedAttempt(exam, level);
  const pct = examWords.total
    ? Math.round((examWords.known / examWords.total) * 100)
    : 0;
  const target = Math.round(EXAM_OPEN_KNOWN * 100);
  return (
    <section
      aria-labelledby="panel-exam"
      className="flex flex-col gap-3 px-4 pt-5 pb-4 max-md:px-0"
    >
      <Label>
        <span id="panel-exam">Ujian akhir level · {levelName(level)}</span>
      </Label>
      {locked ? (
        <div className="flex gap-3 px-0">
          <span
            aria-hidden
            style={{ "--ball": "#b9b5a8" } as React.CSSProperties}
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-white orb-ball"
          >
            <LuLock size={15} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-px">
            <span className="text-[13.5px] leading-tight font-bold text-ink">
              Masih terkunci
            </span>
            <span className="text-[12px] leading-snug font-medium text-ink-2">
              Terbuka saat {target}% kata level ini hafal, atau di minggu{" "}
              {lastWeek} bila sudah{" "}
              {Math.round(EXAM_OPEN_LAST_WEEK_KNOWN * 100)}% hafal.
            </span>
            <span
              role="progressbar"
              aria-label="Kata level ini yang sudah hafal"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
              className="relative mt-2.5 h-[5px] rounded-full bg-empty"
            >
              <span
                className="absolute inset-y-0 left-0 min-w-[5px] rounded-full bg-accent"
                style={{ width: `${pct}%` }}
              />
              <span
                aria-hidden
                className="absolute -top-[3px] -bottom-[3px] w-0.5 rounded-sm bg-ink-3"
                style={{ left: `${target}%` }}
              />
            </span>
            <span className="mt-1 flex justify-between text-[11px] font-semibold text-ink-3">
              <span>{pct}% hafal</span>
              <span>target {target}%</span>
            </span>
          </span>
        </div>
      ) : (
        <Tests.ExamCard bare />
      )}
    </section>
  );
};

/** This week's checkpoint (the four requirements, the summary of the real
 * task, passed, and moving on: any day of the week) and the level exam. The
 * one view of both: the right panel's "Hari ini", and the Rencana page on
 * phones (which have no panel). */
export const TodayChecks = () => {
  const { checkpoint: cp, minggu } = useRencana();
  const weeks = useShellData().data.plan.length;
  const setWeek = useLevelStore((s) => s.setWeek);
  const ok = cp.syarat.filter((s) => s.ok).length;

  return (
    <>
      <section
        aria-labelledby="panel-checkpoint"
        className="flex flex-col gap-3 px-4 pt-4 max-md:px-0"
      >
        <Label>
          <span id="panel-checkpoint">Checkpoint minggu {minggu.minggu}</span>
          <span className="tracking-normal normal-case">
            {ok}/{cp.syarat.length} lulus
          </span>
        </Label>
        <div aria-hidden className="flex gap-1">
          {/* Fills from the left: how many passed, not which ones. */}
          {cp.syarat.map((s, i) => (
            <i
              key={s.id}
              className={classNames(
                "h-[5px] flex-1 rounded-full",
                i < ok ? "bg-ok" : "bg-empty",
              )}
            />
          ))}
        </div>
        <ul className="m-0 -mx-2 flex list-none flex-col p-0">
          {cp.syarat.map((s) => {
            const { icon: Icon, ball } = MARK[s.id];
            return (
              <li key={s.id}>
                {/* One open at a time (same name). Open: what to do, where
                    it stands, and the way there. */}
                <details name="checkpoint" className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-3 rounded-md px-2 py-2.5 text-ink focus-ring hover:bg-sunken [&::-webkit-details-marker]:hidden">
                    <span
                      aria-hidden
                      style={{ "--ball": ball } as React.CSSProperties}
                      className="relative flex size-9 shrink-0 items-center justify-center rounded-full text-white orb-ball"
                    >
                      <Icon size={16} />
                      {s.ok && (
                        <span className="absolute -right-1 -bottom-1 flex size-4 items-center justify-center rounded-full bg-ok text-[10px] font-black text-white ring-2 ring-chrome">
                          ✓
                        </span>
                      )}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-px">
                      <span className="text-[13.5px] leading-tight font-bold">
                        {s.judul}
                        {s.wajib ? " (wajib)" : ""}
                        <span className="sr-only">
                          {s.ok ? ": terpenuhi" : ": belum"}
                        </span>
                      </span>
                      <span className="text-[12px] leading-snug font-medium text-ink-2">
                        {SHORT[s.id]}
                      </span>
                    </span>
                    <span
                      className={classNames(
                        "shrink-0 text-[12px] font-bold",
                        s.ok ? "text-ok" : "text-ink-3",
                      )}
                    >
                      {statusOf(s)}
                    </span>
                    <span
                      aria-hidden
                      className="font-extrabold text-ink-3 transition-transform group-open:rotate-90"
                    >
                      ›
                    </span>
                  </summary>
                  <div className="flex flex-col gap-1 pr-2 pb-2 pl-14 text-[12.5px] leading-snug font-medium text-ink-2 max-md:text-[13.5px]">
                    <span>{s.isi}</span>
                    <span>
                      Sekarang: <b className="text-ink">{s.ket}</b>
                    </span>
                    <Link
                      href={s.tautan}
                      className="flex items-center self-start font-bold text-link underline decoration-link-line decoration-2 underline-offset-[3px] focus-ring max-md:min-h-11"
                    >
                      {s.ok ? "Buka" : "Kerjakan"} →
                    </Link>
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
        <div className="flex flex-col gap-3">
          <CheckpointTail
            cp={cp}
            adaBerikutnya={minggu.minggu < weeks}
            onPindah={() => setWeek(minggu.minggu + 1)}
          />
        </div>
      </section>

      <ExamPart />
    </>
  );
};

// "Hari ini" in the right panel: the checkpoint and the exam, then today's
// numbers. The numbers' "Hari ini" leads to the next step of the day.
const TodayPane = () => {
  const { hari, streak } = useRencana();
  const due = useNavItems().items.find((n) => n.id === "review")?.badge ?? 0;
  const next = hari.berikutnya;
  const nextHref = next
    ? next.tautan.startsWith("#")
      ? `/plan${next.tautan}`
      : next.tautan
    : "/plan";

  return (
    <div className="flex min-h-full flex-col">
      <TodayChecks />

      <div className="mt-auto grid grid-cols-3 gap-2 border-t border-line px-4 py-3.5">
        <Stat label="Streak" value={`${streak} hari`} />
        <Stat
          label="Hari ini"
          value={`${hari.selesai}/${hari.jumlah} langkah`}
          href={nextHref}
        />
        <Stat label="Jatuh tempo" value={`${due} kartu`} href="/review" />
      </div>
    </div>
  );
};

export default TodayPane;
