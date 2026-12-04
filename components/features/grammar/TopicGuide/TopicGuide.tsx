"use client";

import React from "react";

import BankPractice from "@/components/features/grammar/BankPractice/BankPractice";
import GrammarDetail from "@/components/features/grammar/GrammarDetail/GrammarDetail";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import type { PracticeTopic } from "@/const/practice-sets.constant";
import type { Detail, LookupTable } from "@/lib/types/grammar.types";

// A sub-tab made of the usual parts only: a lookup table, the dissected
// topic, and its practice bank.
const TopicGuide = React.memo(
  ({
    d,
    table,
    topic,
  }: {
    d: Detail;
    table: LookupTable;
    topic: PracticeTopic;
  }) => {
    return (
      <>
        <GrammarDetail
          d={d}
          practice
          reference={
            <Card pad="lg" section className="gap-4">
              <div className="flex flex-col gap-1">
                <SectionLabel tone="green">{table.title}</SectionLabel>
                <span className="text-sm leading-5 text-pretty text-ink-2">
                  {table.note}
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                {table.rows.map(([head, ...cells], i) => (
                  <div
                    key={i}
                    className="grid grid-cols-[minmax(0,1fr)] gap-2 rounded-lg px-3 py-2.5 odd:bg-sunken md:grid-cols-[130px_repeat(var(--cols),minmax(0,1fr))] md:gap-3"
                    style={
                      { "--cols": table.cols.length } as React.CSSProperties
                    }
                  >
                    <span className="text-[14px] font-semibold text-ink">
                      {head}
                    </span>
                    {cells.map((v, j) => (
                      <div key={j} className="flex min-w-0 flex-col gap-0.5">
                        <span className="text-xs font-semibold text-accent-edge">
                          {table.cols[j]}
                        </span>
                        <span className="text-[15px] leading-[22px] font-semibold text-pretty text-ink">
                          {v}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </Card>
          }
        />
        <BankPractice topic={topic} />
      </>
    );
  },
);

TopicGuide.displayName = "TopicGuide";

export default TopicGuide;
