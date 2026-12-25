"use client";

import classNames from "classnames";
import Link from "next/link";
import React, { useState } from "react";

import {
  dayLong,
  dayShort,
  Heatmap,
  WeeklyBars,
  WeeklyLine,
} from "@/components/shared/charts";
import MenuRow from "@/components/shared/patterns/menu-row";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import Tabs from "@/components/ui/tabs";
import { levelName } from "@/const/levels.constant";
import type { ProgressReport as Report } from "@/lib/helpers/progress-report.helper";
import { dayOf } from "@/lib/helpers/storage.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { SECTION_LABEL, type SectionId } from "@/lib/types/exam.types";

const Stat = ({ value, label }: { value: React.ReactNode; label: string }) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-[26px] leading-8 font-bold text-ink tabular-nums">
      {value}
    </span>
    <span className="text-[13px] leading-[17px] font-semibold text-ink-2">
      {label}
    </span>
  </div>
);

// Section titles sit under the page's h2, or right under the admin page's
// h1 when shown in a dialog.
const HeadingLevel = React.createContext<"h2" | "h3">("h3");

const Section = ({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children: React.ReactNode;
}) => {
  const level = React.useContext(HeadingLevel);
  const cls = "m-0 text-base font-bold text-ink";
  return (
    <Card className="gap-3">
      <div className="flex flex-col gap-0.5">
        {level === "h2" ? (
          <h2 className={cls}>{title}</h2>
        ) : (
          <h3 className={cls}>{title}</h3>
        )}
        {sub && (
          <span className="text-[13px] font-medium text-ink-2">{sub}</span>
        )}
      </div>
      {children}
    </Card>
  );
};

const CTA =
  "inline-flex min-h-9 shrink-0 items-center rounded-lg border-2 border-control px-3 text-[13px] font-semibold text-accent-edge focus-ring hover:bg-sunken";

const META = "shrink-0 text-[13px] font-bold text-ink-2";

// Phone: a labelled bar row (Kategori terbanyak, Menit per skill).
const BarRow = ({
  label,
  pct,
  value,
}: {
  label: string;
  pct: number;
  value: string;
}) => (
  <li className="flex min-h-8 items-center gap-2.5">
    <span className="w-[84px] shrink-0 font-bold text-ink">{label}</span>
    <span
      aria-hidden
      className="h-2 flex-1 overflow-hidden rounded-full bg-sunken"
    >
      <span className="block h-full bg-accent" style={{ width: `${pct}%` }} />
    </span>
    <span className={classNames(META, "w-[72px] text-right tabular-nums")}>
      {value}
    </span>
  </li>
);

const examLine = (a: Report["exams"][number]) =>
  (Object.keys(a.sections) as SectionId[])
    .map(
      (k) =>
        `${SECTION_LABEL[k]} ${a.sections[k]!.right}/${a.sections[k]!.total}`,
    )
    .join(" · ");

type Part = "sum" | "detail" | "history";

// The phone's report (mock HP): the same parts in three tabs, as rows.
const PhoneReport = ({ report: r }: { report: Report }) => {
  const [part, setPart] = useState<Part>("sum");
  const sinceNote =
    r.since !== null && r.since > r.today - 7 * 12
      ? `Menit, review, dan kata hafal mulai dicatat sejak ${dayLong(r.since)}.`
      : null;
  const exams = r.exams.slice(0, 10);
  const none = (
    <span className="text-sm leading-5 text-ink-2">
      Belum ada data di sini. Terus berlatih, nanti muncul sendiri.
    </span>
  );
  const hasDetail =
    r.grammar.length > 0 || !!r.learned || !!r.retention || !!r.skills;
  const hasHistory =
    r.checkpoints.length > 0 || exams.length > 0 || !!r.placement;

  return (
    <div className="flex flex-col gap-3.5">
      <Tabs
        label="Bagian Progres"
        value={part}
        onChange={setPart}
        items={[
          { id: "sum", label: "Ringkasan" },
          { id: "detail", label: "Rincian" },
          { id: "history", label: "Riwayat" },
        ]}
      />

      {part === "sum" && (
        <>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                [r.summary.streak, "hari berturut-turut (streak)"],
                [r.summary.minutes7d ?? "–", "menit belajar, 7 hari terakhir"],
                [r.summary.known, "kata hafal (semua level)"],
                [r.summary.dueToday, "kartu Ulang tersisa hari ini"],
              ] as const
            ).map(([value, label]) => (
              <div
                key={label}
                className="flex flex-col rounded-lg bg-sunken px-3.5 py-3"
              >
                <span className="text-[26px] leading-8 font-extrabold text-ink tabular-nums">
                  {value}
                </span>
                <span className="text-[13px] leading-[18px] font-semibold text-ink-2">
                  {label}
                </span>
              </div>
            ))}
          </div>
          {sinceNote && (
            <span className="text-[13px] leading-[18px] text-ink-2">
              {sinceNote}
            </span>
          )}
          {r.focus.length > 0 && (
            <div className="flex flex-col">
              <h3 className="m-0 flex">
                <SectionLabel>Fokus minggu ini</SectionLabel>
              </h3>
              {r.focus.map((f) => (
                <MenuRow
                  key={f.title}
                  title={f.title}
                  sub={f.reason}
                  href={f.href}
                />
              ))}
            </div>
          )}
          {r.calendar && (
            <div className="flex flex-col gap-2.5">
              <h3 className="m-0 flex">
                <SectionLabel>
                  Kalender aktivitas · 12 minggu terakhir
                </SectionLabel>
              </h3>
              <Heatmap
                days={r.calendar}
                title={`Kalender aktivitas 12 minggu: ${r.calendar.filter((d) => d.blocks > 0).length} hari dengan blok Rencana selesai`}
              />
            </div>
          )}
        </>
      )}

      {part === "detail" &&
        (hasDetail ? (
          <>
            {r.grammar.length > 0 && (
              <div className="flex flex-col">
                <h3 className="m-0 flex">
                  <SectionLabel>
                    Akurasi per topik grammar · ketuk untuk berlatih
                  </SectionLabel>
                </h3>
                {r.grammar.map((g) => (
                  <Link
                    key={g.topic}
                    href={g.href}
                    className="flex flex-col gap-1.5 py-2.5 text-ink no-underline focus-ring"
                  >
                    <span className="flex justify-between gap-2 font-bold">
                      <span>
                        <span className="sr-only">Latih </span>
                        {g.label}
                      </span>
                      <span className="text-ink-2 tabular-nums">
                        {g.pct}% · {g.seen} soal
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="h-2 overflow-hidden rounded-full bg-sunken"
                    >
                      <span
                        className="block h-full bg-accent"
                        style={{ width: `${Math.max(3, g.pct)}%` }}
                      />
                    </span>
                  </Link>
                ))}
              </div>
            )}
            {r.learned && (
              <div className="flex flex-col gap-1.5">
                <h3 className="m-0 flex">
                  <SectionLabel>Kata hafal per minggu · 12 minggu</SectionLabel>
                </h3>
                <WeeklyBars
                  points={r.learned}
                  unit="kata"
                  title={`Kata hafal per minggu, minggu ini ${r.learned.at(-1)?.value ?? 0} kata`}
                />
              </div>
            )}
            {r.retention && (
              <div className="flex flex-col gap-1.5">
                <h3 className="m-0 flex">
                  <SectionLabel>
                    Retensi Ulang · % jawaban Ingat per minggu
                  </SectionLabel>
                </h3>
                <WeeklyLine
                  points={r.retention.map((x) => ({
                    week: x.week,
                    pct: x.pct,
                    note: `${x.reviews} review`,
                  }))}
                  title="Retensi Ulang per minggu"
                />
              </div>
            )}
            {r.skills && (
              <div className="flex flex-col gap-1">
                <h3 className="m-0 flex">
                  <SectionLabel>Menit belajar per skill · 7 hari</SectionLabel>
                </h3>
                <ul className="m-0 flex list-none flex-col p-0">
                  {r.skills.map((x) => {
                    const max = Math.max(1, ...r.skills!.map((y) => y.minutes));
                    return (
                      <BarRow
                        key={x.id}
                        label={x.label}
                        pct={
                          x.minutes ? Math.max(3, (x.minutes / max) * 100) : 0
                        }
                        value={`${x.minutes} menit`}
                      />
                    );
                  })}
                </ul>
                {r.skillNotes.map((n) => (
                  <span
                    key={n}
                    className="text-[13px] leading-[18px] text-ink-2"
                  >
                    {n}
                  </span>
                ))}
              </div>
            )}
          </>
        ) : (
          none
        ))}

      {part === "history" &&
        (hasHistory ? (
          <>
            {exams.length > 0 && (
              <div className="flex flex-col">
                <h3 className="m-0 flex">
                  <SectionLabel>Ujian akhir level</SectionLabel>
                </h3>
                {exams.map((a) => (
                  <MenuRow
                    key={a.id}
                    title={`${levelName(a.level)} · ${dayLong(dayOf(Date.parse(a.date)))}`}
                    sub={examLine(a)}
                    trailing={
                      <span
                        className={classNames(
                          "shrink-0 text-[13px] font-extrabold",
                          a.passed ? "text-ok" : "text-bad",
                        )}
                      >
                        {a.pct}% · {a.passed ? "lulus" : "belum lulus"}
                      </span>
                    }
                  />
                ))}
              </div>
            )}
            {r.checkpoints.length > 0 && (
              <div className="flex flex-col">
                <h3 className="m-0 flex">
                  <SectionLabel>Checkpoint mingguan</SectionLabel>
                </h3>
                {r.checkpoints.slice(0, 12).map((c) => (
                  <MenuRow
                    key={`${c.level}|${c.week}`}
                    title={`${levelName(c.level)} · minggu ${c.week}`}
                    sub={`Tes cepat ${c.quizBest === null ? "belum dicoba" : `${c.quizBest}/${c.quizTotal ?? 20}`} · rekaman ${c.rec ? "✓" : "–"} · main peran ${c.roleplayMin} menit`}
                    trailing={
                      <span
                        className={classNames(
                          META,
                          c.passed && "font-extrabold text-ok",
                        )}
                      >
                        {c.passed ? "Lolos" : "Belum lolos"}
                      </span>
                    }
                  />
                ))}
                <span className="pt-1 text-xs text-ink-2">
                  Syarat akurasi Bertanya tidak dicatat per minggu, jadi tidak
                  ikut dihitung di riwayat ini.
                </span>
              </div>
            )}
            {r.placement && (
              <div className="flex flex-col">
                <h3 className="m-0 flex">
                  <SectionLabel>Tes penempatan</SectionLabel>
                </h3>
                <MenuRow
                  title={dayLong(dayOf(Date.parse(r.placement.date)))}
                  sub={
                    r.placement.status === "skipped" || !r.placement.recommended
                      ? "Dilewati (pilih level sendiri)"
                      : `Hasil: ${levelName(r.placement.recommended.level)} minggu ${r.placement.recommended.week}`
                  }
                  trailing={null}
                />
              </div>
            )}
          </>
        ) : (
          none
        ))}
    </div>
  );
};

// "Progres": the report built by buildProgressReport, top to bottom.
// Sections without data are left out. `readOnly` (admin) hides the
// practice buttons.
const ProgressReport = ({
  report: r,
  readOnly = false,
  headingLevel = "h3",
}: {
  report: Report;
  readOnly?: boolean;
  headingLevel?: "h2" | "h3";
}) => {
  // Phone, the learner's own page (mock HP): tabs. The admin's read-only
  // copy keeps the full list.
  const phone = useMediaQuery("(width < 43.75rem)");
  if (phone && !readOnly) return <PhoneReport report={r} />;
  const sinceNote =
    r.since !== null && r.since > r.today - 7 * 12
      ? `Menit, review, dan kata hafal mulai dicatat sejak ${dayLong(r.since)}.`
      : null;
  const exams = r.exams.slice(0, 10);
  return (
    <HeadingLevel.Provider value={headingLevel}>
      <div className="flex flex-col gap-4">
        <Card className="gap-4">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            <Stat
              value={r.summary.streak}
              label="hari berturut-turut (streak)"
            />
            <Stat
              value={r.summary.minutes7d ?? "–"}
              label="menit belajar, 7 hari terakhir"
            />
            <Stat value={r.summary.known} label="kata hafal (semua level)" />
            <Stat
              value={r.summary.dueToday}
              label="kartu Ulang tersisa hari ini"
            />
          </div>
          {sinceNote && (
            <span className="text-[13px] font-medium text-ink-2">
              {sinceNote}
            </span>
          )}
        </Card>

        {!readOnly && r.focus.length > 0 && (
          <Section
            title="Fokus minggu ini"
            sub="Disusun otomatis dari latihanmu"
          >
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {r.focus.map((f) => (
                <li
                  key={f.title}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-sunken px-3 py-2.5"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-[15px] font-semibold text-ink">
                      {f.title}
                    </span>
                    <span className="text-[13px] leading-[18px] text-ink-2">
                      {f.reason}
                    </span>
                  </span>
                  <Link href={f.href} className={CTA}>
                    {f.cta}
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {r.calendar && (
          <Section
            title="Kalender aktivitas"
            sub="12 minggu terakhir · warna = jumlah blok Rencana yang selesai hari itu (0–3)"
          >
            <Heatmap
              days={r.calendar}
              title={`Kalender aktivitas 12 minggu: ${r.calendar.filter((d) => d.blocks > 0).length} hari dengan blok Rencana selesai`}
            />
          </Section>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {r.learned && (
            <Section
              title="Kata hafal per minggu"
              sub="Kata yang ditandai hafal · 12 minggu terakhir"
            >
              <WeeklyBars
                points={r.learned}
                unit="kata"
                title={`Kata hafal per minggu, minggu ini ${r.learned.at(-1)?.value ?? 0} kata`}
              />
            </Section>
          )}
          {r.retention && (
            <Section
              title="Retensi Ulang"
              sub="% jawaban Ingat per minggu · 12 minggu terakhir"
            >
              <WeeklyLine
                points={r.retention.map((x) => ({
                  week: x.week,
                  pct: x.pct,
                  note: `${x.reviews} review`,
                }))}
                title="Retensi Ulang per minggu"
                detail={
                  <span className="text-[13px] font-medium text-ink-2">
                    Jumlah review:{" "}
                    {r.retention
                      .filter((x) => x.reviews)
                      .slice(-4)
                      .map((x) => `${dayShort(x.week)}: ${x.reviews}`)
                      .join(" · ")}
                  </span>
                }
              />
            </Section>
          )}
        </div>

        {r.grammar.length > 0 && (
          <Section
            title="Akurasi per topik grammar"
            sub="Semua jawaban latihan Grammar · dari yang terendah"
          >
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {r.grammar.map((g) => (
                <li
                  key={g.topic}
                  className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-2.5 sm:grid-cols-[minmax(0,11rem)_1fr_auto_auto]"
                >
                  <span className="truncate text-[14px] font-semibold text-ink">
                    {g.label}
                  </span>
                  <span className="h-2.5 rounded-full bg-empty" aria-hidden>
                    <span
                      className="block h-full rounded-full bg-accent"
                      style={{ width: `${Math.max(3, g.pct)}%` }}
                    />
                  </span>
                  <span className="text-[13px] font-semibold text-ink tabular-nums">
                    {g.pct}%{" "}
                    <span className="font-medium text-ink-2">
                      ({g.seen} soal)
                    </span>
                  </span>
                  {!readOnly && (
                    <Link
                      href={g.href}
                      className={`${CTA} col-span-3 justify-self-start sm:col-span-1`}
                      aria-label={`Latih ${g.label}`}
                    >
                      Latih
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {r.skills && (
          <Section
            title="Keseimbangan skill"
            sub="Menit belajar aktif per skill · 7 hari terakhir"
          >
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {r.skills.map((s) => {
                const max = Math.max(1, ...r.skills!.map((x) => x.minutes));
                return (
                  <li
                    key={s.id}
                    className="grid grid-cols-[6rem_1fr_auto] items-center gap-2.5"
                  >
                    <span className="text-[14px] font-semibold text-ink">
                      {s.label}
                    </span>
                    <span className="h-2.5 rounded-full bg-empty" aria-hidden>
                      <span
                        className="block h-full rounded-full bg-accent"
                        style={{
                          width: `${s.minutes ? Math.max(3, (s.minutes / max) * 100) : 0}%`,
                        }}
                      />
                    </span>
                    <span className="text-[13px] font-semibold text-ink tabular-nums">
                      {s.minutes} menit
                    </span>
                  </li>
                );
              })}
            </ul>
            {r.skillNotes.map((n) => (
              <span key={n} className="text-[13px] font-medium text-ink-2">
                {n}
              </span>
            ))}
          </Section>
        )}

        {(r.checkpoints.length > 0 || exams.length > 0 || r.placement) && (
          <Section title="Riwayat checkpoint dan ujian">
            {r.placement && (
              <span className="text-[14px] font-medium text-ink">
                Tes penempatan {dayLong(dayOf(Date.parse(r.placement.date)))}:{" "}
                {r.placement.status === "skipped" || !r.placement.recommended
                  ? "dilewati (pilih level sendiri)"
                  : `${levelName(r.placement.recommended.level)} minggu ${r.placement.recommended.week}`}
              </span>
            )}
            {exams.length > 0 && (
              <div className="flex flex-col gap-1">
                <SectionLabel>Ujian akhir level</SectionLabel>
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                  {exams.map((a) => (
                    <li key={a.id} className="text-[14px] font-medium text-ink">
                      {dayLong(dayOf(Date.parse(a.date)))} ·{" "}
                      {levelName(a.level)} ·{" "}
                      <b className={a.passed ? "text-ok" : "text-bad"}>
                        {a.passed ? "Lulus" : "Belum lulus"} {a.pct}%
                      </b>{" "}
                      <span className="text-ink-2">
                        (
                        {(Object.keys(a.sections) as SectionId[])
                          .map(
                            (k) =>
                              `${SECTION_LABEL[k]} ${a.sections[k]!.right}/${a.sections[k]!.total}`,
                          )
                          .join(", ")}
                        )
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {r.checkpoints.length > 0 && (
              <div className="flex flex-col gap-1">
                <SectionLabel>Checkpoint mingguan</SectionLabel>
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                  {r.checkpoints.slice(0, 12).map((c) => (
                    <li
                      key={`${c.level}|${c.week}`}
                      className="text-[14px] font-medium text-ink"
                    >
                      {levelName(c.level)} minggu {c.week} ·{" "}
                      <b className={c.passed ? "text-ok" : "text-ink-2"}>
                        {c.passed ? "Lolos" : "Belum lolos"}
                      </b>{" "}
                      <span className="text-ink-2">
                        (Tes cepat{" "}
                        {c.quizBest === null
                          ? "belum dicoba"
                          : `${c.quizBest}/${c.quizTotal ?? 20}`}
                        , rekaman {c.rec ? "✓" : "–"}, main peran{" "}
                        {c.roleplayMin} menit)
                      </span>
                    </li>
                  ))}
                </ul>
                <span className="text-[12px] text-ink-2">
                  Syarat akurasi Bertanya tidak dicatat per minggu, jadi tidak
                  ikut dihitung di riwayat ini.
                </span>
              </div>
            )}
          </Section>
        )}
      </div>
    </HeadingLevel.Provider>
  );
};

export default ProgressReport;
