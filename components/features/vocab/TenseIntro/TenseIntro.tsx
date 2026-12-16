"use client";

import classNames from "classnames";
import React from "react";

import Correction from "@/components/shared/patterns/correction";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import { idOf } from "@/lib/content";
import { useExId } from "@/lib/hooks/useExId";
import type { Week } from "@/lib/types/vocab.types";

// The week's grammar focus: what it is for, the formula, one example per
// row, then the one thing to watch and the typical mistake. In the right
// column on wide screens; folded into a "Fokus tense" row under the cover on
// smaller ones. (Its conjunctions are word cards in the list: Jenis › Kata
// sambung.)
// `compact` (wider screens: the Kosakata aside and the folded row): the
// label and name on one line, smaller text and less room; phones keep the
// roomier look in "Mode & jenis".
const TenseIntro = React.memo(
  ({ d, compact = false }: { d: Week; compact?: boolean }) => {
    useExId();
    const trap = d.tense?.trap;
    const c = compact;
    return (
      <>
        <Card
          tone="note"
          pad={c ? "sm" : "md"}
          className={c ? "gap-2" : "gap-3"}
        >
          {c ? (
            <span className="flex flex-wrap items-baseline gap-x-2">
              <SectionLabel className="text-[11px]!">Fokus tense</SectionLabel>
              <span className="text-[14px] leading-5 font-bold text-ink">
                {d.tense?.name}
              </span>
            </span>
          ) : (
            <>
              <SectionLabel>Fokus tense</SectionLabel>
              <span className="font-display text-base leading-[22px] font-semibold text-ink">
                {d.tense?.name}
              </span>
            </>
          )}
          <span
            className={classNames(
              "text-ink-2",
              c ? "text-[12.5px] leading-[18px]" : "text-sm leading-5",
            )}
          >
            {d.tense?.use}
          </span>
          {!!d.tense?.rule && (
            <div
              className={classNames(
                "rounded-md bg-rumus font-semibold text-ink [border:var(--rumus-border)_solid_var(--color-ink)]",
                c
                  ? "px-2.5 py-1.5 text-[12.5px] leading-[18px]"
                  : "px-3 py-2 text-sm leading-5",
              )}
            >
              <span
                className={classNames(
                  "font-semibold text-accent-edge",
                  c ? "mr-1.5 text-[11px]" : "block text-xs",
                )}
              >
                Rumus
              </span>
              {/* A rule with two halves ("will … · going to …"): one per line. */}
              {d.tense.rule.split(" · ").map((r) => (
                <span key={r} className={c ? "" : "block"}>
                  {c && r !== d.tense!.rule!.split(" · ")[0] ? " · " : ""}
                  {r}
                </span>
              ))}
            </div>
          )}
          <div className={classNames("flex flex-col", c ? "gap-1.5" : "gap-2")}>
            {(d.tense?.form || []).map(([sign, text], i) => {
              // + − ? sit beside the sentence; a word label ("should have",
              // "latar") goes above it.
              const mark = sign.length === 1;
              return (
                <div key={i} className="flex flex-col">
                  {!mark && (
                    <span className="text-xs font-semibold text-accent-edge">
                      {sign}
                    </span>
                  )}
                  <div className="flex items-baseline gap-2">
                    {mark && (
                      <span className="w-4 shrink-0 text-sm font-bold text-accent-edge">
                        {sign}
                      </span>
                    )}
                    <span
                      className={classNames(
                        "min-w-0 font-semibold text-ink",
                        c ? "text-[13px] leading-[18px]" : "text-sm",
                      )}
                    >
                      {text}
                    </span>
                  </div>
                  {!!idOf(text) && (
                    <span
                      className={classNames(
                        "font-medium text-ink-2",
                        c ? "text-[11.5px] leading-4" : "text-xs",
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
            <span
              className={classNames(
                "text-ink-2",
                c ? "text-[12.5px] leading-[18px]" : "text-sm leading-5",
              )}
            >
              <span className="font-semibold text-ink">Penanda waktu: </span>
              {d.tense.markers}
            </span>
          )}
          <div
            className={classNames(
              "rounded-md bg-sunken text-ink-2",
              c
                ? "px-2.5 py-2 text-[12.5px] leading-[18px]"
                : "px-3 py-3 text-sm leading-5",
            )}
          >
            {d.tense?.tip}
          </div>
          {trap && (
            <Correction
              wrong={trap[0]}
              right={trap[1]}
              why={trap[2]}
              className={
                c
                  ? "gap-0.5 [&>div]:text-[13px] [&>div]:leading-[18px] [&>span]:text-[12px] [&>span]:leading-4"
                  : undefined
              }
            />
          )}
        </Card>
      </>
    );
  },
);

TenseIntro.displayName = "TenseIntro";

export default TenseIntro;
