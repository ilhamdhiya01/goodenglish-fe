"use client";

import classNames from "classnames";
import React, { useState } from "react";

import BankPractice from "@/components/features/grammar/BankPractice/BankPractice";
import GrammarDetail from "@/components/features/grammar/GrammarDetail/GrammarDetail";
import Correction from "@/components/shared/patterns/correction";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import { DETAIL } from "@/const/grammar.constant";
import { CORE_COUNT, TENSES } from "@/const/tenses.constant";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useShellData } from "@/lib/hooks/useShellData";
import type { TenseCard } from "@/lib/types/grammar.types";

// "Future: will / going to", "Past simple (was / were, V2)" → "future",
// "past simple": how a week's focus is matched to one of the eight.
const base = (name: string) => name.toLowerCase().split(/[:(]/)[0].trim();

const Ex = ({ en, id }: { en: string; id?: string }) => (
  <div className="flex min-w-0 flex-col gap-0.5">
    <div className="flex items-center gap-2">
      <span className="text-[15px] leading-[22px] font-semibold text-ink">
        {en}
      </span>
      <SpeakButton size="sm" text={en} />
    </div>
    {!!id && <span className="text-[13px] text-ink-2">{id}</span>}
  </div>
);

const SIGN: [string, string][] = [
  ["+", "Positif"],
  ["−", "Negatif"],
  ["?", "Tanya"],
];

// The open tense: the same five blocks for every tense.
const Open = ({ t }: { t: TenseCard }) => (
  <section
    id="tense-open"
    aria-label={t.name}
    className="flex scroll-mt-28 flex-col gap-4 rounded-xl border-2 border-line px-5 py-4 max-md:rounded-none max-md:border-x-0 max-md:border-b-0 max-md:px-3 max-md:py-4"
  >
    <h3 className="m-0 text-lg leading-6 font-bold text-ink">{t.name}</h3>

    <div className="flex flex-col gap-0.5 rounded-lg bg-ok-bg px-3.5 py-2.5">
      <SectionLabel tone="ok">Intinya</SectionLabel>
      <span className="text-[15px] leading-[22px] font-semibold text-pretty text-ink">
        {t.inti}
      </span>
    </div>

    <div className="flex flex-col gap-1">
      <SectionLabel>Dipakai untuk</SectionLabel>
      <div className="divide-y divide-line">
        {t.uses.map(([what, markers, en, id]) => (
          <div
            key={what}
            className="grid gap-x-4 gap-y-1.5 py-2.5 md:grid-cols-[180px_minmax(0,1fr)]"
          >
            <div className="flex flex-col gap-1">
              <span className="text-[15px] font-bold text-ink">{what}</span>
              {!!markers && (
                <>
                  <span className="text-xs font-medium text-ink-2">
                    Biasanya ada kata:
                  </span>
                  <span className="flex flex-wrap gap-1">
                    {markers.split(", ").map((m) => (
                      <span
                        key={m}
                        className="rounded-md border border-line px-1.5 text-[12.5px] font-semibold text-ink-2"
                      >
                        {m}
                      </span>
                    ))}
                  </span>
                </>
              )}
            </div>
            <Ex en={en} id={id} />
          </div>
        ))}
      </div>
    </div>

    <div className="flex flex-col gap-1">
      <SectionLabel>Rumus</SectionLabel>
      <div className="divide-y divide-line">
        {t.forms.map(([f, en], i) => (
          <div
            key={i}
            className="grid grid-cols-[22px_minmax(0,1fr)] items-center gap-x-3 gap-y-1 py-2 md:grid-cols-[22px_minmax(0,1fr)_minmax(0,1fr)]"
          >
            <span
              role="img"
              aria-label={SIGN[i][1]}
              className="grid size-[22px] place-items-center rounded-full bg-sunken text-sm font-extrabold text-accent-edge"
            >
              {SIGN[i][0]}
            </span>
            <span className="text-sm font-bold text-ink">{f}</span>
            <div className="max-md:col-start-2">
              <Ex en={en} />
            </div>
          </div>
        ))}
      </div>
      <span className="text-[13px] leading-[19px] text-pretty text-ink-2">
        {t.note}
      </span>
    </div>

    <div className="flex flex-col gap-1.5">
      <SectionLabel>Bandingkan</SectionLabel>
      <div className="grid gap-x-5 gap-y-2 rounded-lg border border-dashed border-line px-3 py-2.5 md:grid-cols-2">
        <Ex en={t.cmp[0]} id={t.cmp[1]} />
        <Ex en={t.cmp[2]} id={t.cmp[3]} />
      </div>
    </div>

    <div className="flex flex-col gap-1.5">
      <SectionLabel>Jebakan tense ini</SectionLabel>
      <div className="grid gap-2 md:grid-cols-2">
        {t.traps.map(([w, r, why]) => (
          <Correction
            key={w}
            wrong={w}
            right={r}
            speak={r}
            why={why}
            className="rounded-lg bg-bad-bg px-3 py-2.5"
          />
        ))}
      </div>
    </div>
  </section>
);

const GROUPS: [string, number, number][] = [
  ["Mulai dari sini · empat yang paling sering dipakai", 0, CORE_COUNT],
  ["Setelah itu", CORE_COUNT, TENSES.length],
];

// Sub-tab "Tense": the eight tenses as a list of their everyday Indonesian
// equivalents; the one picked opens below the list and the page scrolls to
// it (phones: it opens under its row, and the row scrolls to the top).
const TenseGuide = React.memo(() => {
  const { week, data } = useShellData();
  const phone = useMediaQuery("(width < 43.75rem)");
  const focus = data.V[week]?.tense?.name;
  const now = focus
    ? TENSES.findIndex((t) => base(t.name) === base(focus))
    : -1;
  const [open, setOpen] = useState(Math.max(now, 0));

  return (
    <>
      <GrammarDetail
        d={DETAIL.tense}
        practice
        explain={
          <>
            <SectionLabel>
              Penjelasan · {TENSES.length} tense · pilih satu untuk dibuka
            </SectionLabel>
            <div className="overflow-hidden rounded-lg border-2 border-line max-md:rounded-none max-md:border-x-0">
              {GROUPS.map(([g, from, to]) => (
                <React.Fragment key={g}>
                  <div className="border-t border-line bg-sunken px-3.5 py-1.5 text-xs font-bold text-ink-3 first:border-t-0">
                    {g}
                  </div>
                  {TENSES.slice(from, to).map((t, j) => {
                    const i = from + j;
                    const on = open === i;
                    return (
                      <React.Fragment key={t.name}>
                        <button
                          type="button"
                          aria-expanded={on}
                          onClick={(e) => {
                            const row = e.currentTarget;
                            setOpen(i);
                            // After the commit, so the new card is there.
                            requestAnimationFrame(() =>
                              (phone
                                ? row
                                : document.getElementById("tense-open")
                              )?.scrollIntoView({
                                behavior: "smooth",
                                block: "start",
                              }),
                            );
                          }}
                          className={classNames(
                            "grid min-h-12 w-full cursor-pointer scroll-mt-28 items-center gap-x-3 gap-y-0.5 border-t border-l-[3px] border-t-line py-2 pr-3.5 pl-3 text-left focus-ring md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
                            on
                              ? "border-l-accent bg-accent-tint"
                              : "border-l-transparent hover:bg-sunken",
                          )}
                        >
                          <span className="flex flex-wrap items-center gap-x-2 text-[15px] font-bold text-ink">
                            {t.name}
                            {i === now && (
                              <span className="text-xs font-semibold text-accent-edge">
                                minggu ini
                              </span>
                            )}
                          </span>
                          <span className="text-sm text-ink-2 md:text-[15px] md:text-ink">
                            {t.k}
                          </span>
                        </button>
                        {phone && on && <Open t={t} />}
                      </React.Fragment>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
            {!phone && <Open t={TENSES[open]} />}
          </>
        }
      />
      <BankPractice topic="tense" />
    </>
  );
});

TenseGuide.displayName = "TenseGuide";

export default TenseGuide;
