"use client";

import Link from "next/link";
import React from "react";

import BankPractice from "@/components/features/grammar/BankPractice/BankPractice";
import GrammarDetail from "@/components/features/grammar/GrammarDetail/GrammarDetail";
import Marked from "@/components/features/grammar/Marked/Marked";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import { DETAIL, DO_DRILL, DO_ROWS } from "@/const/grammar.constant";

// One quick drill for the tab: the be-or-do rows, then two in the past (did).
const BEDO = { ...DETAIL.bedo, drill: [...DETAIL.bedo.drill, ...DO_DRILL] };

// Sub-tab "Kata bantu": be vs do, one verb in six forms (where do / does /
// did show up), a link to the full helper list in Bertanya, then latihan soal.
const AuxGuide = React.memo(() => {
  return (
    <>
      <GrammarDetail
        d={BEDO}
        practice
        pairs={
          <Card pad="lg" section className="gap-4">
            <div className="flex flex-col gap-1">
              <SectionLabel tone="green">
                Satu kata kerja, enam bentuk · di sini do / does / did muncul
              </SectionLabel>
              <span className="text-sm leading-5 text-pretty text-ink-2">
                Dengan kata kerja biasa, <b>be</b> tidak dipakai. Kalimat
                negatif memakai <b>do / does / did + not</b>, dan kata kerjanya
                kembali ke bentuk dasar. Kalimat tanya dibahas di bagian{" "}
                <b>Bertanya</b>.
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              {DO_ROWS.map(([sent, tense], i) => (
                <div
                  key={i}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-3 py-2.5 odd:bg-sunken"
                >
                  <span className="text-[17px] leading-6 font-semibold wrap-anywhere text-ink">
                    <Marked s={sent} />
                  </span>
                  <div className="flex flex-wrap items-center justify-end gap-2.5">
                    <span className="text-right text-[13px] font-semibold text-ink-2">
                      {tense}
                    </span>
                    <SpeakButton text={sent.replace(/<\/?b>/g, "")} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        }
      />

      <Link
        href="/grammar/ask"
        className="self-start text-[15px] font-semibold text-link underline decoration-link-line decoration-2 underline-offset-[3px] focus-ring"
      >
        Kata bantu lengkap (be, do, have, modal) ada di Bertanya →
      </Link>
      <BankPractice topic="bedo" />
    </>
  );
});

AuxGuide.displayName = "AuxGuide";

export default AuxGuide;
