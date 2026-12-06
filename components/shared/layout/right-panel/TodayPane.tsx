"use client";

import classNames from "classnames";
import Link from "next/link";
import React from "react";
import {
  LuAlignLeft,
  LuBookOpen,
  LuHeadphones,
  LuMessageSquare,
} from "react-icons/lu";

import { CheckpointTail } from "@/components/features/plan/CheckpointCard/CheckpointCard";
import { Tests } from "@/components/features/tests";
import type { CheckpointId } from "@/const/rencana.config";
import { useShellData } from "@/lib/hooks/useShellData";
import { useRencana } from "@/lib/rencana/useRencana";
import { useLevelStore } from "@/stores/useLevelStore";

import { useNavItems } from "../nav/useNavItems";

// Each requirement as a ball with the icon of its menu (the orbit balls'
// look, orb-ball), in the pastel of that menu.
const MARK: Record<CheckpointId, { icon: typeof LuBookOpen; ball: string }> = {
  kosakata: { icon: LuBookOpen, ball: "#8fa8d9" },
  grammar: { icon: LuAlignLeft, ball: "#e2b35c" },
  menyimak: { icon: LuHeadphones, ball: "#e48fa6" },
  tugas: { icon: LuMessageSquare, ball: "#e8a06a" },
};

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

// "Hari ini" in the right panel: this week's checkpoint (the four
// requirements every day; the summary, passed or not, and moving on from
// Saturday to Monday), the level exam, and today's numbers. The numbers'
// "Hari ini" leads to the next step of the day.
const TodayPane = () => {
  const { hari, checkpoint: cp, streak, minggu } = useRencana();
  const weeks = useShellData().data.plan.length;
  const setWeek = useLevelStore((s) => s.setWeek);
  const due = useNavItems().items.find((n) => n.id === "review")?.badge ?? 0;
  const ok = cp.syarat.filter((s) => s.ok).length;
  const next = hari.berikutnya;
  const nextHref = next
    ? next.tautan.startsWith("#")
      ? `/plan${next.tautan}`
      : next.tautan
    : "/plan";

  return (
    <div className="flex min-h-full flex-col">
      <section
        aria-labelledby="panel-checkpoint"
        className="flex flex-col gap-3 px-4 pt-4"
      >
        <Label>
          <span id="panel-checkpoint">Checkpoint minggu {minggu.minggu}</span>
          <span className="tracking-normal normal-case">
            {ok}/{cp.syarat.length} lulus
          </span>
        </Label>
        <div aria-hidden className="flex gap-1">
          {cp.syarat.map((s) => (
            <i
              key={s.id}
              className={classNames(
                "h-[5px] flex-1 rounded-full",
                s.ok ? "bg-ok" : "bg-empty",
              )}
            />
          ))}
        </div>
        <ul className="m-0 -mx-2 flex list-none flex-col p-0">
          {cp.syarat.map((s) => {
            const { icon: Icon, ball } = MARK[s.id];
            return (
              <li key={s.id}>
                <Link
                  href={s.tautan}
                  title={s.ket}
                  className="group flex items-center gap-2.5 rounded-md px-2 py-2 text-ink no-underline focus-ring hover:bg-sunken"
                >
                  <span
                    aria-hidden
                    style={{ "--ball": ball } as React.CSSProperties}
                    className="relative flex size-8 shrink-0 items-center justify-center rounded-full text-white orb-ball"
                  >
                    <Icon size={15} />
                    {s.ok && (
                      <span className="absolute -right-1 -bottom-1 flex size-3.5 items-center justify-center rounded-full bg-ok text-[9px] font-black text-white ring-2 ring-chrome">
                        ✓
                      </span>
                    )}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-[13px] leading-tight font-bold">
                      {s.judul}
                      {s.wajib ? " (wajib)" : ""}
                      <span className="sr-only">
                        {s.ok ? ": terpenuhi" : ": belum"}
                      </span>
                    </span>
                    <span className="text-[11.5px] leading-snug font-medium text-ink-2">
                      {s.isi}
                    </span>
                  </span>
                  <span
                    className={classNames(
                      "shrink-0 text-[11.5px] font-bold",
                      s.ok ? "text-ok" : "text-ink-3",
                    )}
                  >
                    {s.ok ? "lulus" : "belum"}
                  </span>
                  <span aria-hidden className="font-extrabold text-ink-3">
                    ›
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        {cp.tampil && (
          <div className="flex flex-col gap-3">
            <CheckpointTail
              cp={cp}
              adaBerikutnya={minggu.minggu < weeks}
              onPindah={() => setWeek(minggu.minggu + 1)}
            />
          </div>
        )}
      </section>

      <section className="px-4 pt-5 pb-4">
        <Tests.ExamCard bare />
      </section>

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
