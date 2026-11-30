"use client";

import React, { useState } from "react";

import DrillGrid from "@/components/features/grammar/DrillGrid/DrillGrid";
import Correction from "@/components/shared/patterns/correction";
import Card from "@/components/ui/card";
import Lead from "@/components/ui/lead";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import type { Detail, DetailStep } from "@/lib/types/grammar.types";
import { useLevelStore } from "@/stores/useLevelStore";

const Ex = ({ en, id }: { en: string; id: string }) => (
  <div className="flex flex-col gap-0.5">
    <div className="flex items-center gap-2">
      <span className="text-[15px] leading-[22px] font-semibold text-ink">
        {en}
      </span>
      <SpeakButton size={28} icon={13} text={en} />
    </div>
    {!!id && <span className="text-[13px] text-ink-2">{id}</span>}
  </div>
);

const Steps = ({
  steps,
  from = 0,
  extra,
}: {
  steps: DetailStep[];
  /** Number of the steps before these (the advanced ones count on). */
  from?: number;
  extra?: Record<number, React.ReactNode>;
}) => (
  <ol className="m-0 flex list-none flex-col gap-3 p-0">
    {steps.map((s, i) => (
      <li
        key={i}
        className="grid grid-cols-[auto_minmax(0,1fr)] gap-3.5 rounded-lg border-2 border-line px-4 py-3.5"
      >
        <span
          aria-hidden
          className={
            from + i === 0
              ? "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-on-accent"
              : "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-chip text-sm font-bold text-ink-2"
          }
        >
          {from + i + 1}
        </span>
        <div className="flex min-w-0 flex-col gap-2">
          <span className="text-base leading-[22px] font-semibold text-ink">
            {s.t}
          </span>
          <span className="text-sm leading-5 text-pretty text-ink-2">
            {s.b}
          </span>
          <div className="flex flex-col gap-2 border-t-2 border-dashed border-line pt-2.5">
            {extra?.[i] ??
              s.ex.map(([en, id], j) => <Ex key={j} en={en} id={id} />)}
          </div>
        </div>
      </li>
    ))}
  </ol>
);

const Traps = ({ traps }: { traps: Detail["traps"] }) => (
  <Card tone="redBg" className="gap-3">
    <SectionLabel tone="red">✕ Jebakan</SectionLabel>
    <div className="grid gap-3 md:grid-cols-2">
      {traps.map(([w, r, why], i) => (
        <Correction key={i} wrong={w} right={r} speak={r} why={why} />
      ))}
    </div>
  </Card>
);

// A card whose body opens from its header.
const Fold = ({
  id,
  title,
  note,
  open,
  onToggle,
  children,
}: {
  id?: string;
  title: string;
  note: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) => (
  <Card id={id} pad="lg" className="scroll-mt-28 gap-4">
    <button
      type="button"
      aria-expanded={open}
      onClick={onToggle}
      className="flex cursor-pointer items-center justify-between gap-3 text-left focus-ring"
    >
      <span className="text-base leading-[22px] font-semibold text-ink">
        {title}
      </span>
      <span className="shrink-0 text-[13px] font-semibold text-ink-3">
        {note} {open ? "▴" : "▾"}
      </span>
    </button>
    {open && children}
  </Card>
);

const JUMP =
  "rounded-full border-2 border-line bg-surface px-3 py-1 text-[14px] font-semibold text-accent-edge focus-ring hover:bg-sunken";

interface Props {
  d: Detail;
  /** A table or picture to look things up in, shown before the steps. */
  reference?: React.ReactNode;
  /** A table that takes the place of a step's examples, by step index. */
  stepExtra?: Record<number, React.ReactNode>;
  /** "Sering tertukar", between the steps and the traps. */
  pairs?: React.ReactNode;
  /** Shown inside the advanced part, before its steps. */
  advancedExtra?: React.ReactNode;
  /** The page has "Latihan soal" (id latihan-soal) to jump to. */
  practice?: boolean;
}

// One topic, in the order every Panduan grammar tab follows: title and the
// one-sentence summary → reference → steps → often confused → traps →
// advanced (folded below Menengah) → quick drill (folded). The page's
// "Latihan soal" comes after it.
const GrammarDetail = React.memo(
  ({ d, reference, stepExtra, pairs, advancedExtra, practice }: Props) => {
    const level = useLevelStore((s) => s.level);
    const [advOpen, setAdvOpen] = useState(
      level === "inter" || level === "upper",
    );
    const [drillOpen, setDrillOpen] = useState(false);
    const adv = d.advanced;

    return (
      <>
        <div className="flex flex-col gap-3">
          <div className="flex max-w-[760px] flex-col gap-1.5">
            <PageHeading>{d.title}</PageHeading>
            <Lead>{d.idea}</Lead>
          </div>
          <Card tone="greenBg" className="gap-1 self-start">
            <SectionLabel tone="ok">Intinya</SectionLabel>
            <span className="text-base leading-[22px] font-semibold text-pretty text-ink">
              {d.summary}
            </span>
          </Card>
          <nav aria-label="Lompat ke" className="flex flex-wrap gap-2">
            <a href="#penjelasan" className={JUMP}>
              Penjelasan
            </a>
            <a href="#jebakan" className={JUMP}>
              Jebakan
            </a>
            {adv && (
              <a
                href="#lanjutan"
                className={JUMP}
                onClick={() => setAdvOpen(true)}
              >
                Lanjutan
              </a>
            )}
            {practice && (
              <a
                href="#latihan-soal"
                data-guide="latihan-soal"
                className={JUMP}
              >
                Latihan soal ↓
              </a>
            )}
          </nav>
        </div>

        {reference}

        <Card id="penjelasan" pad="lg" className="scroll-mt-28 gap-4">
          <SectionLabel>Penjelasan · {d.steps.length} langkah</SectionLabel>
          <Steps steps={d.steps} extra={stepExtra} />
        </Card>

        {pairs}

        <div id="jebakan" className="scroll-mt-28">
          <Traps traps={d.traps} />
        </div>

        {adv && (
          <Fold
            id="lanjutan"
            title={`Lanjutan · ${adv.title}`}
            note="untuk level Menengah ke atas"
            open={advOpen}
            onToggle={() => setAdvOpen(!advOpen)}
          >
            {advancedExtra}
            <Steps steps={adv.steps} from={d.steps.length} />
            <Traps traps={adv.traps} />
          </Fold>
        )}

        <Fold
          title="Latihan cepat · ubah, ucapkan, lalu buka"
          note={`${d.drill.length} kalimat`}
          open={drillOpen}
          onToggle={() => setDrillOpen(!drillOpen)}
        >
          <DrillGrid rows={d.drill} />
        </Fold>
      </>
    );
  },
);

GrammarDetail.displayName = "GrammarDetail";

export default GrammarDetail;
