"use client";

import classNames from "classnames";
import React, { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

import DrillGrid from "@/components/features/grammar/DrillGrid/DrillGrid";
import { GrammarHead } from "@/components/features/grammar/GrammarNav/GrammarNav";
import Correction from "@/components/shared/patterns/correction";
import Card from "@/components/ui/card";
import Lead from "@/components/ui/lead";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import Tabs from "@/components/ui/tabs";
import type { Detail, DetailStep } from "@/lib/types/grammar.types";
import { useLevelStore } from "@/stores/useLevelStore";

// Phones: the speaker at the right end of the example (mock HP).
const Ex = ({ en, id }: { en: string; id: string }) => (
  <div className="flex flex-col gap-0.5 max-md:relative max-md:pr-11">
    <div className="flex items-center gap-2">
      <span className="text-[15px] leading-[22px] font-semibold text-ink">
        {en}
      </span>
      <SpeakButton
        size="sm"
        text={en}
        className="max-md:absolute max-md:top-1/2 max-md:right-0 max-md:-translate-y-1/2"
      />
    </div>
    {!!id && <span className="text-[13px] text-ink-2">{id}</span>}
  </div>
);

const NO =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold max-md:size-7 max-md:text-[13px] max-md:font-extrabold";

// Phones (mock HP): rows that fold open one at a time, the first open; wider
// screens show every step as a card.
export const Steps = ({
  steps,
  from = 0,
  extra,
}: {
  steps: DetailStep[];
  /** Number of the steps before these (the advanced ones count on). */
  from?: number;
  extra?: Record<number, React.ReactNode>;
}) => {
  const [openAt, setOpenAt] = useState(0);
  return (
    <ol className="m-0 flex list-none flex-col gap-3 p-0 max-md:gap-0">
      {steps.map((s, i) => {
        const no = classNames(
          NO,
          from + i === 0 ? "bg-accent text-on-accent" : "bg-chip text-ink-2",
        );
        return (
          <li
            key={i}
            className="grid grid-cols-[auto_minmax(0,1fr)] gap-3.5 rounded-lg border-2 border-line px-4 py-3.5 max-md:block max-md:rounded-none max-md:border-x-0 max-md:border-t-0 max-md:px-0 max-md:py-0 max-md:last:border-b-0 flat:border-b"
          >
            <span aria-hidden className={classNames(no, "max-md:hidden")}>
              {from + i + 1}
            </span>
            <button
              type="button"
              aria-expanded={openAt === i}
              onClick={() => setOpenAt(openAt === i ? -1 : i)}
              className="box-content! flex min-h-11 w-full cursor-pointer items-center gap-3 py-2.5 text-left focus-ring md:hidden"
            >
              <span aria-hidden className={no}>
                {from + i + 1}
              </span>
              <span className="min-w-0 flex-1 text-[15px] leading-[22px] font-bold text-ink">
                {s.t}
              </span>
              <LuChevronDown
                aria-hidden
                size={18}
                className={classNames(
                  "shrink-0 text-ink-2 transition-transform",
                  openAt === i && "rotate-180",
                )}
              />
            </button>
            <div
              className={classNames(
                "flex min-w-0 flex-col gap-2 max-md:pb-4 max-md:pl-10",
                openAt !== i && "max-md:hidden",
              )}
            >
              <span className="text-base leading-[22px] font-semibold text-ink max-md:hidden">
                {s.t}
              </span>
              <span className="text-sm leading-5 text-pretty text-ink-2">
                {s.b}
              </span>
              <div className="flex flex-col gap-2 border-t-2 border-dashed border-line pt-2.5 max-md:border-0 max-md:pt-1">
                {extra?.[i] ??
                  s.ex.map(([en, id], j) => <Ex key={j} en={en} id={id} />)}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export const Traps = ({ traps }: { traps: Detail["traps"] }) => (
  <Card tone="redBg" plain className="gap-3">
    <SectionLabel tone="red" className="max-md:hidden">
      ✕ Jebakan
    </SectionLabel>
    <div className="grid gap-3 max-md:gap-0 md:grid-cols-2">
      {traps.map(([w, r, why], i) => (
        <Correction
          key={i}
          wrong={w}
          right={r}
          speak={r}
          why={why}
          className="max-md:border-b-2 max-md:border-line max-md:py-3 flat:border-b"
        />
      ))}
    </div>
  </Card>
);

// A card whose body opens from its header.
export const Fold = ({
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
  <Card id={id} pad="lg" section className="scroll-mt-28 gap-4 max-md:pt-2.5!">
    <button
      type="button"
      aria-expanded={open}
      onClick={onToggle}
      className="flex cursor-pointer items-center justify-between gap-3 text-left focus-ring max-md:min-h-11"
    >
      <span className="text-base leading-[22px] font-semibold text-ink max-md:text-[15px] max-md:font-bold">
        {title}
      </span>
      <span className="shrink-0 text-[13px] font-semibold text-ink-3 max-md:hidden">
        {note} {open ? "▴" : "▾"}
      </span>
      <LuChevronDown
        aria-hidden
        size={18}
        className={classNames(
          "shrink-0 text-ink-2 transition-transform md:hidden",
          open && "rotate-180",
        )}
      />
    </button>
    {open && children}
  </Card>
);

// "Lompat ke": an underlined row like the layout's tabs (they jump down the
// page, so none is marked).
export const JUMP =
  "-mb-px border-b-2 border-transparent py-2 text-[13.5px] font-semibold whitespace-nowrap text-ink-2 no-underline focus-ring hover:border-line hover:text-ink";

interface Props {
  d: Detail;
  /** A table or picture to look things up in, shown before the steps. */
  reference?: React.ReactNode;
  /** Takes the place of the steps inside "Penjelasan" (label included). */
  explain?: React.ReactNode;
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
  ({
    d,
    reference,
    explain,
    stepExtra,
    pairs,
    advancedExtra,
    practice,
  }: Props) => {
    const level = useLevelStore((s) => s.level);
    const [advOpen, setAdvOpen] = useState(
      level === "inter" || level === "upper" || level === "adv",
    );
    const [drillOpen, setDrillOpen] = useState(false);
    // Phones: Penjelasan and Jebakan as two tabs (the jump links wider).
    const [tab, setTab] = useState<"penjelasan" | "jebakan">("penjelasan");
    const onTab = (t: typeof tab) => tab !== t && "max-md:hidden";
    const adv = d.advanced;

    return (
      <>
        <div className="flex flex-col gap-3">
          <div className="flex max-w-[760px] flex-col gap-1.5">
            <GrammarHead title={<PageHeading>{d.title}</PageHeading>} />
            <Lead className="max-md:hidden">{d.idea}</Lead>
          </div>
          <Card
            tone="greenBg"
            className="gap-1 self-start max-md:self-stretch max-md:border-transparent"
          >
            <SectionLabel tone="ok">Intinya</SectionLabel>
            <span className="text-base leading-[22px] font-semibold text-pretty text-ink">
              {d.summary}
            </span>
          </Card>
          <Tabs
            label="Bagian materi"
            items={[
              { id: "penjelasan", label: "Penjelasan" },
              { id: "jebakan", label: "Jebakan" },
            ]}
            value={tab}
            onChange={setTab}
            className="md:hidden"
          />
          <nav
            aria-label="Lompat ke"
            className="flex gap-5 overflow-x-auto border-b border-line max-md:hidden"
          >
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

        <div className={classNames("md:contents", onTab("penjelasan"))}>
          {reference}
        </div>

        <Card
          id="penjelasan"
          pad="lg"
          plain
          className={classNames("scroll-mt-28 gap-4", onTab("penjelasan"))}
        >
          {explain ?? (
            <>
              <SectionLabel>Penjelasan · {d.steps.length} langkah</SectionLabel>
              <Steps steps={d.steps} extra={stepExtra} />
            </>
          )}
        </Card>

        <div className={classNames("md:contents", onTab("penjelasan"))}>
          {pairs}
        </div>

        <div
          id="jebakan"
          className={classNames("scroll-mt-28", onTab("jebakan"))}
        >
          <Traps traps={d.traps} />
        </div>

        {adv && (
          <Fold
            id="lanjutan"
            title={`Lanjutan · ${adv.title}`}
            note="untuk level B1 ke atas"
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
