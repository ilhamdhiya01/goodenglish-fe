"use client";

import React from "react";
import { LuChevronDown } from "react-icons/lu";

import TenseIntro from "@/components/features/vocab/TenseIntro/TenseIntro";
import { quizTitleOf } from "@/components/features/vocab/VocabToolbar/VocabToolbar";
import SwitchRow from "@/components/shared/patterns/switch-row";
import Pill from "@/components/ui/pill";
import SectionLabel from "@/components/ui/section-label";
import Sheet from "@/components/ui/sheet";
import { tujuanLabel } from "@/const/tujuan.constant";
import { TYPES } from "@/const/vocab-types.constant";
import type { Week } from "@/lib/types/vocab.types";
import { useTujuan } from "@/stores/usePlanStore";
import { useQuizStore } from "@/stores/useQuizStore";
import {
  GOAL_TYPE,
  MINE_TYPE,
  SHARED_TYPE,
  useVocabUiStore,
} from "@/stores/useVocabUiStore";

const ROW = "border-b-2 border-line last:border-b-0 flat:border-b";
const SEG =
  "justify-center max-md:min-h-12 max-md:rounded-md max-md:text-[15px]";

// Phone Kosakata › "Mode & jenis": what Tes cepat asks from, the learning
// modes, the word-type filter and this week's tense focus, in one sheet
// (the toolbar's two sheets and the cover's pills on wider screens).
const VocabFilterSheet = ({
  counts,
  d,
  onClose,
}: {
  counts: Record<string, number>;
  d?: Week;
  onClose: () => void;
}) => {
  const scope = useQuizStore((s) => s.scope);
  const setScope = useQuizStore((s) => s.setScope);
  const type = useVocabUiStore((s) => s.type);
  const quiz = useVocabUiStore((s) => s.quiz);
  const flip = useVocabUiStore((s) => s.flip);
  const hideKnown = useVocabUiStore((s) => s.hideKnown);
  const ui = useVocabUiStore.getState;
  const goalLabel = tujuanLabel(useTujuan());
  const types: [string, string][] = [
    ["all", "Semua"],
    // No goal pill while the packs are not loaded (offline).
    ...(counts[GOAL_TYPE] > 0
      ? [[GOAL_TYPE, goalLabel] as [string, string]]
      : []),
    ...Object.keys(TYPES).map((k) => [k, TYPES[k].label] as [string, string]),
    ...(counts[SHARED_TYPE] > 0
      ? [[SHARED_TYPE, "Dari bacaan"] as [string, string]]
      : []),
    [MINE_TYPE, "Kataku"],
  ];

  return (
    <Sheet label="Mode & jenis" onClose={onClose}>
      <div className="flex flex-col gap-[18px] pb-1">
        <div className="flex flex-col gap-2">
          <SectionLabel>Soal Tes cepat</SectionLabel>
          <div className="grid grid-cols-2 gap-2">
            <Pill
              on={scope === "week"}
              onClick={() => setScope("week")}
              className={SEG}
            >
              Minggu ini
            </Pill>
            <Pill
              on={scope === "all"}
              onClick={() => setScope("all")}
              className={SEG}
            >
              Semua minggu
            </Pill>
          </div>
        </div>

        <div className="flex flex-col">
          <SectionLabel>Mode belajar</SectionLabel>
          <SwitchRow
            className={ROW}
            on={quiz}
            title={quizTitleOf(flip)}
            sub="Tebak dulu, lalu buka"
            onChange={(on) => ui().setQuiz(on)}
          />
          <SwitchRow
            className={ROW}
            on={flip}
            title={flip ? "Indo → Inggris" : "Inggris → Indo"}
            sub="Ketuk untuk membalik arah"
            onChange={(on) => ui().setFlip(on)}
          />
          <SwitchRow
            className={ROW}
            on={hideKnown}
            title="Sembunyikan yang hafal"
            onChange={(on) => ui().setHideKnown(on)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <SectionLabel>Jenis kata</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {types.map(([k, label]) => (
              <Pill
                key={k}
                on={type === k}
                check
                onClick={() => ui().setType(k)}
              >
                {label} · {counts[k] || 0}
              </Pill>
            ))}
          </div>
        </div>

        {d && (
          <details className="group border-t-2 border-line flat:border-t">
            <summary className="box-content! flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-2 focus-ring">
              <span className="flex flex-col">
                <span className="text-[15px] leading-[22px] font-bold text-ink">
                  Fokus tense minggu ini
                </span>
                <span className="text-[13px] leading-[18px] text-ink-2">
                  {d.tense?.name}
                </span>
              </span>
              <LuChevronDown
                aria-hidden
                size={18}
                className="shrink-0 text-ink-2 transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="flex flex-col gap-3 pb-2">
              <TenseIntro d={d} />
            </div>
          </details>
        )}
      </div>
    </Sheet>
  );
};

export default VocabFilterSheet;
