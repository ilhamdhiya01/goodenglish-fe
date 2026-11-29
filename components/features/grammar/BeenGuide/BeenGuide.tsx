"use client";

import React from "react";

import BankPractice from "@/components/features/grammar/BankPractice/BankPractice";
import GrammarDetail from "@/components/features/grammar/GrammarDetail/GrammarDetail";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import {
  WHB_DETAIL,
  WHB_HAVE,
  WHB_PAIRS,
  WHB_PAIRS_ADV,
  WHB_PAST,
  WHB_TIMELINE,
  WHB_TIMELINE_ADV,
} from "@/const/was-have-been.constant";
import { speak } from "@/lib/helpers/speech.helper";

// Satu jalur garis waktu: sumbu, penanda "titik lampau" (putus-putus) dan
// "sekarang" (garis tegas), lalu batang dari → sampai. Batang yang menyentuh
// sekarang (have) berwarna aksen dengan panah; yang berhenti di masa lampau
// (had / was) netral. Bentuk dan keterangannya selalu tertulis di sebelahnya.
const Track = ({
  from,
  to,
  now,
  past,
}: {
  from: number;
  to: number;
  now: boolean;
  past?: boolean;
}) => (
  <div aria-hidden className="relative h-7">
    <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-ink" />
    {past && (
      <div
        className="absolute inset-y-0 border-l-2 border-dashed border-control"
        style={{ left: WHB_PAST + "%" }}
      />
    )}
    <div className="absolute inset-y-0 right-0 border-l-[3px] border-ink" />
    <div
      className={
        "absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full " +
        (now ? "bg-accent" : "bg-control")
      }
      style={{ left: from + "%", width: Math.max(to - from, 2) + "%" }}
    />
    {now && (
      <div className="absolute top-1/2 right-0 h-0 w-0 -translate-y-1/2 border-y-[7px] border-l-[10px] border-y-transparent border-l-accent" />
    )}
  </div>
);

// The forms on one time axis. `past` also marks the past moment a story is
// told from (only the advanced forms need it).
const Timeline = ({
  rows,
  past,
}: {
  rows: typeof WHB_TIMELINE;
  past?: boolean;
}) => (
  <>
    <div className="flex flex-col gap-1.5">
      {rows.map(([form, ex, from, to, now, note], i) => (
        <div
          key={i}
          className="grid grid-cols-[minmax(0,1fr)] gap-2 rounded-lg px-3 py-2.5 odd:bg-sunken md:grid-cols-[190px_minmax(0,1fr)] md:items-center md:gap-4"
        >
          <div className="flex min-w-0 flex-col gap-0.5">
            <span
              className={
                "text-sm font-black " + (now ? "text-accent-edge" : "text-ink")
              }
            >
              {form}
            </span>
            <span className="text-[13px] leading-[18px] text-ink-2">
              {note}
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <Track from={from} to={to} now={now} past={past} />
            <div className="flex items-center gap-2">
              <span className="text-[15px] leading-[22px] font-bold text-ink">
                {ex}
              </span>
              <SpeakButton size={28} icon={13} onClick={() => speak(ex)} />
            </div>
          </div>
        </div>
      ))}
    </div>
    <div className="grid grid-cols-[minmax(0,1fr)] px-3 md:grid-cols-[190px_minmax(0,1fr)] md:gap-4">
      <span className="hidden md:block" />
      <div className="relative h-5 text-[12px] font-extrabold tracking-[0.06em] text-ink-2">
        <span className="absolute left-0">DULU</span>
        {past && (
          <span
            className="absolute -translate-x-1/2"
            style={{ left: WHB_PAST + "%" }}
          >
            TITIK LAMPAU
          </span>
        )}
        <span className="absolute right-0">SEKARANG</span>
      </div>
    </div>
  </>
);

// Have as "punya" beside have as the helper of "sudah" (steps 2 and 3).
const HaveTable = () => (
  <div className="flex flex-col gap-1.5">
    <div className="hidden grid-cols-[110px_repeat(2,minmax(0,1fr))] gap-3 px-3 md:grid">
      <span />
      <SectionLabel>HAVE = PUNYA</SectionLabel>
      <SectionLabel>HAVE + V3 = SUDAH</SectionLabel>
    </div>
    {WHB_HAVE.map(([own, aux, note], i) => (
      <div
        key={i}
        className="grid grid-cols-[minmax(0,1fr)] gap-2 rounded-lg px-3 py-2.5 odd:bg-sunken md:grid-cols-[110px_repeat(2,minmax(0,1fr))] md:gap-3"
      >
        <span className="text-[13.5px] font-extrabold text-ink">{note}</span>
        {[own, aux].map((s, j) => (
          <div key={j} className="flex min-w-0 items-center gap-2">
            <span className="text-[11.5px] font-extrabold tracking-[0.06em] text-ink-2 md:hidden">
              {j ? "SUDAH" : "PUNYA"}
            </span>
            <span className="text-[15px] leading-[22px] font-bold text-ink">
              {s}
            </span>
            <SpeakButton size={28} icon={13} onClick={() => speak(s)} />
          </div>
        ))}
      </div>
    ))}
  </div>
);

const Pairs = ({ rows }: { rows: typeof WHB_PAIRS }) => (
  <div className="grid gap-3 md:grid-cols-2">
    {rows.map(([a, ai, b, bi], i) => (
      <div
        key={i}
        className="flex flex-col gap-2 rounded-xl border-2 border-line px-4 py-3"
      >
        {[
          [a, ai],
          [b, bi],
        ].map(([en, id], k) => (
          <div key={k} className="flex flex-col gap-px">
            <div className="flex items-center gap-2">
              <span className="text-base leading-[22px] font-bold text-ink">
                {en}
              </span>
              <SpeakButton size={28} icon={13} onClick={() => speak(en)} />
            </div>
            <span className="text-[13px] text-ink-2">{id}</span>
          </div>
        ))}
      </div>
    ))}
  </div>
);

// Sub-tab "Was / Have / Been": the basic forms (was, have, have + V3, have
// been) first; had + V3, had been and the -ing forms are in "Lanjutan".
const BeenGuide = React.memo(() => {
  return (
    <>
      <GrammarDetail
        d={WHB_DETAIL}
        practice
        reference={
          <Card pad="lg" className="gap-4">
            <div className="flex flex-col gap-1">
              <SectionLabel tone="green">
                GARIS WAKTU · DARI KIRI (DULU) KE KANAN (SEKARANG)
              </SectionLabel>
              <span className="text-sm leading-5 text-pretty text-ink-2">
                Garis tegas di kanan adalah <b>sekarang</b>. Batang yang
                menyentuh sekarang (dengan panah) memakai <b>have</b>.
              </span>
            </div>
            <Timeline rows={WHB_TIMELINE} />
          </Card>
        }
        stepExtra={{ 1: <HaveTable /> }}
        pairs={
          <Card pad="lg" className="gap-4">
            <SectionLabel tone="green">
              SERING TERTUKAR · BEDA SATU KATA, BEDA ARTI
            </SectionLabel>
            <Pairs rows={WHB_PAIRS} />
          </Card>
        }
        advancedExtra={
          <>
            <span className="text-sm leading-5 text-pretty text-ink-2">
              Garis putus-putus adalah <b>titik lampau</b> yang sedang
              diceritakan (mis. &quot;waktu aku datang&quot;). Batang yang
              berhenti di titik itu memakai <b>had</b>.
            </span>
            <Timeline rows={WHB_TIMELINE_ADV} past />
            <Pairs rows={WHB_PAIRS_ADV} />
          </>
        }
      />
      <BankPractice topic="whb" />
    </>
  );
});

BeenGuide.displayName = "BeenGuide";

export default BeenGuide;
