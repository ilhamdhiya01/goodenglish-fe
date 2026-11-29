import classNames from "classnames";
import React from "react";

import Correction from "@/components/shared/patterns/correction";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import { idOf } from "@/lib/content";
import type { Week } from "@/lib/types/vocab.types";

// The week's grammar focus: what it is for, the formula, one example per
// row, then the one thing to watch and the typical mistake. In the right
// column on wide screens; folded into a "Fokus tense" row under the cover on
// smaller ones. (Its conjunctions are word cards in the list: Jenis › Kata
// sambung.)
const TenseIntro = React.memo(({ d }: { d: Week }) => {
  const trap = d.tense?.trap;
  return (
    <>
      <Card className="gap-3">
        <SectionLabel>Fokus tense</SectionLabel>
        <span className="text-base leading-[22px] font-extrabold text-ink">
          {d.tense?.name}
        </span>
        <span className="text-sm leading-5 text-ink-2">{d.tense?.use}</span>
        {!!d.tense?.rule && (
          <div className="rounded-md bg-accent-tint px-3 py-2 text-[13.5px] leading-[19px] font-bold text-ink">
            <span className="block text-xs font-extrabold text-accent-edge">
              Rumus
            </span>
            {/* A rule with two halves ("will … · going to …"): one per line. */}
            {d.tense.rule.split(" · ").map((r) => (
              <span key={r} className="block">
                {r}
              </span>
            ))}
          </div>
        )}
        <div className="flex flex-col gap-2">
          {(d.tense?.form || []).map(([sign, text], i) => {
            // + − ? sit beside the sentence; a word label ("should have",
            // "latar") goes above it.
            const mark = sign.length === 1;
            return (
              <div key={i} className="flex flex-col">
                {!mark && (
                  <span className="text-xs font-extrabold text-accent-edge">
                    {sign}
                  </span>
                )}
                <div className="flex items-baseline gap-2.5">
                  {mark && (
                    <span className="w-3.5 shrink-0 text-sm font-black text-accent-edge">
                      {sign}
                    </span>
                  )}
                  <span className="min-w-0 text-sm font-bold text-ink">
                    {text}
                  </span>
                </div>
                {!!idOf(text) && (
                  <span
                    className={classNames(
                      "text-xs font-semibold text-ink-2",
                      mark && "ml-6",
                    )}
                  >
                    {idOf(text)}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        {!!d.tense?.markers && (
          <span className="text-[13.5px] leading-[19px] text-ink-2">
            <span className="font-extrabold text-ink">Penanda waktu: </span>
            {d.tense.markers}
          </span>
        )}
        <div className="rounded-md bg-sunken px-3 py-2.5 text-[13.5px] leading-[19px] text-ink-2">
          {d.tense?.tip}
        </div>
        {trap && <Correction wrong={trap[0]} right={trap[1]} why={trap[2]} />}
      </Card>
    </>
  );
});

TenseIntro.displayName = "TenseIntro";

export default TenseIntro;
