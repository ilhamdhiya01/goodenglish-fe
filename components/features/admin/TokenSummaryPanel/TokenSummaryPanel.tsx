"use client";

import React, { useMemo } from "react";

import ProgressReport from "@/components/features/progress/ProgressReport";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import TextButton from "@/components/ui/text-button";
import { categoryOf } from "@/const/mistake-categories.constant";
import { formatDateTime } from "@/lib/helpers/date.helper";
import { buildProgressReport } from "@/lib/helpers/progress-report.helper";
import { today } from "@/lib/helpers/storage.helper";
import { useTokenProgress } from "@/lib/hooks/admin/useTokenProgress";
import { useTokenSummary } from "@/lib/hooks/admin/useTokenSummary";
import type { RoleplayWeek } from "@/lib/types/admin.types";
import type { MenuId } from "@/lib/types/session.types";

interface TokenSummaryPanelProps {
  id: string;
  label: string;
  /** The token's menus: skills it can't open are left out of the report. */
  menus?: MenuId[];
  onClose: () => void;
}

const Stat = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col gap-1">
    <span className="text-[28px] leading-none font-bold text-ink tabular-nums">
      {value}
    </span>
    <SectionLabel>{label}</SectionLabel>
  </div>
);

// "17 Nov": the Monday a week starts on.
const weekLabel = (ymd: string) =>
  new Date(`${ymd}T00:00:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
  });

// Main peran per calendar week (Monday–Sunday, WIB), newest first.
const RoleplayWeeks = ({ weeks }: { weeks: RoleplayWeek[] }) => (
  <div className="flex flex-col">
    <SectionLabel className="pb-1.5">Main peran per minggu</SectionLabel>
    {weeks.every((w) => w.sessions === 0) ? (
      <span className="text-[14px] font-medium text-ink-2">
        Belum ada sesi main peran dalam {weeks.length} minggu terakhir.
      </span>
    ) : (
      <table className="w-full border-collapse text-left text-[14px]">
        <thead>
          <tr className="border-b-2 border-line text-xs font-semibold text-ink-3">
            <th scope="col" className="py-1.5 pr-3">
              Minggu mulai
            </th>
            <th scope="col" className="py-1.5 pr-3 text-right">
              Sesi
            </th>
            <th scope="col" className="py-1.5 text-right">
              Menit
            </th>
          </tr>
        </thead>
        <tbody>
          {weeks.map((w) => (
            <tr key={w.weekStart} className="border-b-2 border-line">
              <td className="py-1.5 pr-3 font-semibold text-ink">
                {weekLabel(w.weekStart)}
              </td>
              <td className="py-1.5 pr-3 text-right font-semibold tabular-nums">
                {w.sessions}
              </td>
              <td className="py-1.5 text-right font-semibold tabular-nums">
                {w.minutes}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);

const TokenSummaryPanel = React.memo(
  ({ id, label, menus, onClose }: TokenSummaryPanelProps) => {
    const { summary, isLoading } = useTokenSummary(id);
    const { progress, isError: progressError } = useTokenProgress(id);
    const report = useMemo(
      () =>
        progress
          ? buildProgressReport(progress, { today: today(), menus })
          : null,
      [progress, menus],
    );

    return (
      <Card tone="line" pad="lg" className="gap-4">
        <div className="flex items-center justify-between gap-3">
          <SectionLabel tone="green">Progres · {label}</SectionLabel>
          <TextButton className="hit-44" onClick={onClose}>
            Tutup
          </TextButton>
        </div>
        {report ? (
          <ProgressReport report={report} readOnly headingLevel="h2" />
        ) : progressError ? (
          <span className="text-[13px] font-semibold text-bad">
            Progres gagal dimuat.
          </span>
        ) : null}
        {isLoading || !summary ? (
          <span className="text-[13px] font-semibold text-ink-2">Memuat…</span>
        ) : (
          <>
            <SectionLabel className="border-t-2 border-line pt-4">
              Data tersimpan
            </SectionLabel>
            <div className="grid grid-cols-2 gap-x-8 gap-y-5 md:flex md:flex-wrap">
              <Stat value={summary.knownCount} label="Kata hafal" />
              <Stat value={summary.srsCount} label="Dijadwalkan ulang" />
              <Stat value={summary.ownSentenceCount} label="Kalimatku" />
              <Stat
                value={
                  summary.customWordCount - (summary.personalWordCount ?? 0)
                }
                label="Kataku"
              />
              {summary.personalWordCount !== undefined && (
                <Stat
                  value={summary.personalWordCount}
                  label="Kartu pribadi (Bacaan)"
                />
              )}
              {summary.mistakeActiveCount !== undefined && (
                <Stat
                  value={summary.mistakeActiveCount}
                  label="Kesalahan aktif"
                />
              )}
              {summary.mistakeMasteredCount !== undefined && (
                <Stat
                  value={summary.mistakeMasteredCount}
                  label="Kesalahan dikuasai"
                />
              )}
              {summary.readingDoneCount !== undefined && (
                <Stat value={summary.readingDoneCount} label="Bacaan selesai" />
              )}
            </div>
            {!!summary.topMistakeCategories?.length && (
              <span className="text-[14px] font-medium text-ink-2">
                Kesalahan terbanyak:{" "}
                {summary.topMistakeCategories
                  .map((c) => `${categoryOf(c.id).label} (${c.count})`)
                  .join(", ")}
              </span>
            )}
            <span className="text-[14px] font-medium text-ink-2">
              Terakhir menyimpan progres:{" "}
              {summary.lastProgressAt
                ? formatDateTime(summary.lastProgressAt)
                : "belum pernah"}
            </span>
            {summary.roleplayWeeks && (
              <RoleplayWeeks weeks={summary.roleplayWeeks} />
            )}
            <div className="flex flex-col">
              <SectionLabel className="pb-1.5">Perangkat</SectionLabel>
              {summary.sessions.length === 0 && (
                <span className="text-[14px] font-medium text-ink-2">
                  Belum pernah dipakai.
                </span>
              )}
              {summary.sessions.map((s) => (
                <div
                  key={s.id}
                  className="flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-0.5 border-t-2 border-line py-2 text-[14px]"
                >
                  <span
                    className="max-w-[60ch] truncate font-semibold text-ink"
                    title={s.deviceLabel}
                  >
                    {s.deviceLabel}
                  </span>
                  <span className="text-[13px] font-medium text-ink-2">
                    <span
                      className={
                        s.active ? "font-semibold text-ok" : "font-semibold"
                      }
                    >
                      <span aria-hidden>{s.active ? "● " : "○ "}</span>
                      {s.active ? "aktif" : "keluar"}
                    </span>{" "}
                    · terakhir {formatDateTime(s.lastSeenAt)}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </Card>
    );
  },
);

TokenSummaryPanel.displayName = "TokenSummaryPanel";

export default TokenSummaryPanel;
