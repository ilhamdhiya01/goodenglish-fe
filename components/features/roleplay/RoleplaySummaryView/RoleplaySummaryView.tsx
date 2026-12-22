import classNames from "classnames";
import React from "react";

import Gegi from "@/components/brand/Gegi";
import Correction from "@/components/shared/patterns/correction";
import WordTile from "@/components/shared/patterns/word-tile";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import { categoryTitle, formatDuration } from "@/lib/helpers/roleplay.helper";
import { speak } from "@/lib/helpers/speech.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import type {
  RoleplayLine,
  RoleplaySummary,
  ScenarioRoleplay,
} from "@/lib/types/roleplay.types";

import MissionSteps from "../MissionSteps";

interface RoleplaySummaryViewProps {
  summary: RoleplaySummary;
  steps?: ScenarioRoleplay["steps"];
  transcript?: RoleplayLine[];
  /** Buttons under the summary ("Ulangi skenario ini", …). */
  actions?: React.ReactNode;
  className?: string;
}

const Stat = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex min-h-[34px] items-center gap-1 rounded-full border-2 border-line bg-surface px-3.5 text-[13px] font-semibold whitespace-nowrap text-ink-2">
    {children}
  </span>
);

// Phone (mock HP): a small grey tag.
const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-[6px] bg-sunken px-2 py-0.5 text-xs font-bold text-ink-2">
    {children}
  </span>
);

const Transcript = ({
  transcript,
  className,
}: {
  transcript: RoleplayLine[];
  className: string;
}) => (
  <details className={className}>
    <summary className="min-h-11 cursor-pointer content-center text-sm font-semibold text-ink focus-ring max-md:font-bold max-md:text-accent-edge max-md:underline">
      Lihat transkrip ({transcript.length} baris)
    </summary>
    <ol className="m-0 mt-2 flex list-none flex-col gap-2 p-0">
      {transcript.map((l, i) => (
        <li key={i} className="flex gap-2 text-[14px] leading-5">
          <span className="w-12 shrink-0 text-xs font-semibold text-ink-3">
            {l.role === "ai" ? "AI" : "Kamu"}
          </span>
          <span
            className={
              l.role === "ai" ? "text-ink-2" : "font-semibold text-ink"
            }
          >
            {l.text}
          </span>
        </li>
      ))}
    </ol>
  </details>
);

// The phone's review (mock HP): the same parts as rows, no cards.
const PhoneSummary = ({
  summary,
  steps,
  transcript,
  actions,
  className,
}: RoleplaySummaryViewProps) => (
  <div className={classNames("flex flex-col gap-3", className)}>
    <Gegi
      mood={summary.missionComplete ? "bangga" : "senang"}
      size={96}
      className="self-center"
    />
    <div
      className={classNames(
        "flex flex-col gap-0.5 rounded-lg px-3.5 py-3",
        summary.missionComplete ? "bg-ok-bg" : "bg-sunken",
      )}
    >
      <span
        className={classNames(
          "font-extrabold",
          summary.missionComplete ? "text-ok" : "text-ink",
        )}
      >
        {summary.missionComplete ? "✓ Misi tercapai" : "Misi belum tercapai"}
      </span>
      <span className="text-sm leading-5 text-ink">{summary.summary}</span>
    </div>
    <div className="flex flex-wrap gap-2">
      <Tag>Durasi {formatDuration(summary.durationSec)}</Tag>
      <Tag>{summary.userTurns} giliran bicara</Tag>
    </div>
    {steps && (
      <div className="flex flex-col gap-2">
        <SectionLabel>Langkah misi</SectionLabel>
        <MissionSteps steps={steps} done={summary.stepsDone} />
      </div>
    )}
    <div className="flex flex-col">
      <SectionLabel>Koreksi</SectionLabel>
      {summary.corrections.length ? (
        summary.corrections.map((c, i) => (
          <div
            key={i}
            className="flex flex-col gap-0.5 border-b-2 border-line py-3 flat:border-b"
          >
            <span className="text-sm text-bad line-through">
              <span className="sr-only">Salah: </span>
              {c.original}
            </span>
            <span className="flex items-center justify-between gap-2">
              <span className="font-extrabold text-ink">{c.corrected}</span>
              <SpeakButton text={c.corrected} size="lg" />
            </span>
            <span className="text-[13px] leading-[18px] text-ink-2">
              {c.explanation} · {categoryTitle(c.category)}
            </span>
          </div>
        ))
      ) : (
        <span className="pt-1 text-sm text-ink-2">
          Tidak ada kesalahan penting di percakapan ini. Mantap!
        </span>
      )}
    </div>
    <div className="flex flex-col gap-1.5">
      <SectionLabel>Lebih natural</SectionLabel>
      {summary.moreNatural.length ? (
        summary.moreNatural.map((n, i) => (
          <div key={i} className="flex flex-col">
            <span className="text-sm text-ink-2">{n.original}</span>
            <span className="flex items-center justify-between gap-2">
              <span className="font-bold text-ink">→ {n.natural}</span>
              <SpeakButton text={n.natural} size="lg" />
            </span>
          </div>
        ))
      ) : (
        <span className="text-sm text-ink-2">
          Kalimatmu sudah terdengar wajar.
        </span>
      )}
    </div>
    {summary.keyPhrasesUsed.length > 0 && (
      <div className="flex flex-col gap-2">
        <SectionLabel>Frasa kunci yang kamu pakai</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {summary.keyPhrasesUsed.map((p) => (
            <WordTile
              key={p}
              title={`Dengarkan "${p}"`}
              className="min-h-10 rounded-full text-sm"
              onClick={() => speak(p)}
            >
              {p}
            </WordTile>
          ))}
        </div>
      </div>
    )}
    {transcript && transcript.length > 0 && (
      <Transcript transcript={transcript} className="" />
    )}
    {actions}
  </div>
);

// The end-of-session review: the only place mistakes are shown. No score —
// mission, duration and turns, then corrections, "more natural" and the
// key phrases that were used.
const RoleplaySummaryView = (props: RoleplaySummaryViewProps) => {
  const phone = useMediaQuery("(width < 43.75rem)");
  return phone ? <PhoneSummary {...props} /> : <WideSummary {...props} />;
};

const WideSummary = ({
  summary,
  steps,
  transcript,
  actions,
  className,
}: RoleplaySummaryViewProps) => (
  <div className={classNames("flex flex-col gap-4", className)}>
    <Card
      tone={summary.missionComplete ? "greenBg" : "line"}
      pad="lg"
      className="flex-row items-start gap-4"
    >
      <Gegi
        mood={summary.missionComplete ? "bangga" : "senang"}
        className="shrink-0"
      />
      <div className="flex min-w-0 flex-col gap-2">
        <SectionLabel tone={summary.missionComplete ? "ok" : "muted"}>
          {summary.missionComplete ? "✓ Misi tercapai" : "Misi belum tercapai"}
        </SectionLabel>
        <p className="m-0 text-base leading-[22px] font-semibold text-ink">
          {summary.summary}
        </p>
        <div className="flex flex-wrap gap-2">
          <Stat>
            Durasi{" "}
            <b className="text-ink tabular-nums">
              {formatDuration(summary.durationSec)}
            </b>
          </Stat>
          <Stat>
            <b className="text-ink tabular-nums">{summary.userTurns}</b> giliran
            bicara
          </Stat>
        </div>
      </div>
    </Card>

    {steps && (
      <Card className="gap-3">
        <SectionLabel>Langkah misi</SectionLabel>
        <MissionSteps steps={steps} done={summary.stepsDone} />
      </Card>
    )}

    <Card className="gap-3">
      <div className="flex flex-col gap-1">
        <SectionLabel tone="green">Koreksi</SectionLabel>
        <span className="text-[14px] leading-[19px] text-ink-2">
          Yang paling penting dulu. Dengarkan versi benarnya, lalu ucapkan
          ulang.
        </span>
      </div>
      {summary.corrections.length ? (
        <ol className="m-0 flex list-none flex-col gap-3 p-0">
          {summary.corrections.map((c, i) => (
            <li
              key={i}
              className="flex flex-col gap-1.5 border-t-2 border-dashed border-line pt-3 first:border-t-0 first:pt-0"
            >
              <Correction
                wrong={c.original}
                right={c.corrected}
                speak={c.corrected}
                why={c.explanation}
              />
              <span className="pl-6 text-xs font-semibold text-ink-3">
                {categoryTitle(c.category)}
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <span className="text-sm font-semibold text-ink-2">
          Tidak ada kesalahan penting di percakapan ini. Mantap!
        </span>
      )}
    </Card>

    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="gap-3">
        <SectionLabel>Lebih natural</SectionLabel>
        {summary.moreNatural.length ? (
          summary.moreNatural.map((n, i) => (
            <div key={i} className="flex flex-col gap-1">
              <span className="text-[14px] leading-5 text-ink-2">
                {n.original}
              </span>
              <span className="flex items-center gap-2 text-[15px] leading-[22px] font-semibold text-ink">
                <span aria-hidden>→</span>
                <span className="min-w-0">{n.natural}</span>
                <SpeakButton text={n.natural} size="sm" />
              </span>
            </div>
          ))
        ) : (
          <span className="text-[14px] font-medium text-ink-2">
            Kalimatmu sudah terdengar wajar.
          </span>
        )}
      </Card>
      <Card className="gap-3">
        <SectionLabel>Frasa kunci yang kamu pakai</SectionLabel>
        {summary.keyPhrasesUsed.length ? (
          <div className="flex flex-wrap gap-2">
            {summary.keyPhrasesUsed.map((p) => (
              <WordTile
                key={p}
                title={`Dengarkan "${p}"`}
                onClick={() => speak(p)}
              >
                {p}
              </WordTile>
            ))}
          </div>
        ) : (
          <span className="text-[14px] font-medium text-ink-2">
            Belum ada. Coba selipkan satu frasa kunci di sesi berikutnya.
          </span>
        )}
      </Card>
    </div>

    {transcript && transcript.length > 0 && (
      <Transcript
        transcript={transcript}
        className="rounded-xl border-2 border-line bg-surface px-4 py-3"
      />
    )}

    {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
  </div>
);

export default RoleplaySummaryView;
