"use client";

import React from "react";

import { Ask } from "@/components/features/ask";
import BankPractice from "@/components/features/grammar/BankPractice/BankPractice";
import GrammarDetail from "@/components/features/grammar/GrammarDetail/GrammarDetail";
import Marked from "@/components/features/grammar/Marked/Marked";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import { DETAIL, DO_DRILL, DO_ROWS } from "@/const/grammar.constant";
import { speak } from "@/lib/helpers/speech.helper";

// One quick drill for the tab: the be-or-do rows, then the do / does / did ones.
const BEDO = { ...DETAIL.bedo, drill: [...DETAIL.bedo.drill, ...DO_DRILL] };

// Sub-tab "Kata bantu": be vs do, one verb in six forms (where do / does /
// did show up), the helper families, then latihan soal.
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
                    <SpeakButton
                      onClick={() => speak(sent.replace(/<\/?b>/g, ""))}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        }
      />

      <Ask.AuxList />
      <BankPractice topic="bedo" />
    </>
  );
});

AuxGuide.displayName = "AuxGuide";

export default AuxGuide;
