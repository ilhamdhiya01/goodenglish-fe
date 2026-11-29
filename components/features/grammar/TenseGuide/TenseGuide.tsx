"use client";

import classNames from "classnames";
import React, { useState } from "react";

import BankPractice from "@/components/features/grammar/BankPractice/BankPractice";
import GrammarDetail from "@/components/features/grammar/GrammarDetail/GrammarDetail";
import Rich from "@/components/shared/rich";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import {
  CORE_TENSES,
  DETAIL,
  PRESENT_EXTRA,
  TENSE_TIPS,
} from "@/const/grammar.constant";
import { idOf } from "@/lib/content";
import { formulaOf } from "@/lib/helpers/grammar-detail.helper";
import { speak } from "@/lib/helpers/speech.helper";
import { useShellData } from "@/lib/hooks/useShellData";
import type { Tense } from "@/lib/types/vocab.types";

const COL =
  "minmax(140px,1fr) minmax(180px,1.4fr) minmax(200px,1.6fr) minmax(200px,1.6fr)";

// Sub-tab "Memilih tense": 3 pertanyaan → detail → tabel semua tense level ini.
// The tab opens with the three questions; the time markers are its steps.
const TENSE = {
  ...DETAIL.tense,
  title: "Memilih tense dalam 3 pertanyaan",
  idea: "Saat mau bicara, jangan pikirkan nama tense. Tanya diri sendiri tiga hal ini, lalu cek penanda waktunya.",
};

const TenseGuide = React.memo(() => {
  const { level, data } = useShellData();
  const [showAll, setShowAll] = useState(false);

  const core = CORE_TENSES[level] || CORE_TENSES.pre;
  const isCore = (name: string) =>
    core.some((c) => name.toLowerCase().includes(c));
  const tips = TENSE_TIPS[level] || TENSE_TIPS.pre;
  const toRow = (week: string, t: Tense, exId: string[] = []) => ({
    week,
    name: t.name,
    use: t.use,
    rule: t.rule,
    // A week's tense has one example sentence per form row and no separate
    // list: those rows are the speakable examples. Only the added present
    // tenses (PRESENT_EXTRA) carry both.
    form: t.ex ? t.form.map((f) => f[0] + "  " + f[1]).join("\n") : "",
    exList: t.ex ?? t.form.map((f) => f[1]),
    exId,
  });
  const rows = Object.keys(data.V)
    .sort((a, b) => +a - +b)
    .filter((w) => data.V[w].tense)
    .map((w) => toRow(w, data.V[w].tense!));
  // Present tense yang belum ada di level ini disisipkan tepat setelah pasangannya
  // (simple → continuous → perfect → perfect continuous); kalau pasangannya tak ada, taruh di akhir.
  const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
  PRESENT_EXTRA.forEach((t, i) => {
    if (rows.some((r) => same(r.name, t.name))) return;
    const prev = i === 0 ? "Present Simple" : PRESENT_EXTRA[i - 1].name;
    const at = rows.findIndex((r) => same(r.name, prev));
    rows.splice(at < 0 ? rows.length : at + 1, 0, toRow("", t, t.exId));
  });

  return (
    <>
      <GrammarDetail
        d={TENSE}
        practice
        reference={
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3.5">
            {tips.map(([h, b]) => (
              <Card key={h} pad="lg" className="gap-2">
                <span className="text-[15px] leading-[22px] font-extrabold text-accent-edge">
                  {h}
                </span>
                <span className="text-[15px] leading-[22px] text-ink">
                  <Rich text={b} boldClassName="font-extrabold" />
                </span>
              </Card>
            ))}
          </div>
        }
      />

      <Card tone="ink" className="gap-2">
        <SectionLabel tone="green">
          {core.length} TENSE INI DULU · PALING SERING DIPAKAI SAAT NGOBROL
        </SectionLabel>
        <span className="text-[15px] leading-[22px] text-pretty text-ink">
          Kuasai yang ditandai hijau di tabel sampai otomatis:{" "}
          <b className="font-extrabold">
            {rows
              .filter((r) => isCore(r.name))
              .map((r) => r.name)
              .join(" · ") || core.join(" · ")}
          </b>
          . Tense lain pelajari saat sudah lancar — bukan karena tidak penting,
          tapi karena jarang dipakai dalam obrolan dan hanya menambah beban di
          awal.
        </span>
      </Card>

      <div className="overflow-x-auto rounded-xl border-2 border-line bg-surface">
        <div className="min-w-[720px]">
          <div
            className="grid border-b-2 border-line text-[12.5px] font-extrabold tracking-[0.07em] text-ink-3 uppercase"
            style={{ gridTemplateColumns: COL }}
          >
            <span className="sticky left-0 z-[1] bg-surface px-4 py-2.5">
              TENSE
            </span>
            <span className="px-4 py-2.5">DIPAKAI UNTUK</span>
            <span className="px-4 py-2.5">POLA</span>
            <span className="px-4 py-2.5">CONTOH</span>
          </div>
          {rows
            .filter((r) => showAll || isCore(r.name) || !r.week)
            .map((t) => {
              const c = isCore(t.name);
              return (
                <div
                  key={t.week || t.name}
                  className={classNames(
                    "grid border-b-2 border-line text-sm leading-5",
                    c ? "bg-surface" : "bg-sunken",
                  )}
                  style={{ gridTemplateColumns: COL }}
                >
                  <span
                    className={classNames(
                      "sticky left-0 z-[1] border-l-4 px-4 py-3.5 font-extrabold text-ink",
                      c
                        ? "border-ok bg-surface"
                        : "border-transparent bg-sunken",
                    )}
                  >
                    {t.name}
                    <span className="mt-0.5 block text-xs font-bold tracking-[0.04em] text-ink-2">
                      {t.week ? "MINGGU " + t.week : "TAMBAHAN"}
                      {c ? " · INTI" : ""}
                    </span>
                  </span>
                  <span className="px-4 py-3.5 font-semibold text-ink-2">
                    {t.use}
                  </span>
                  <div className="flex flex-col gap-2 px-4 py-3.5">
                    {(() => {
                      // No symbolic formula for this name (inversion, cleft,
                      // …): the card's own one-line rule.
                      const f = formulaOf(t.name) ?? (t.rule ? [t.rule] : null);
                      const low = t.name.toLowerCase();
                      return f ? (
                        <div className="flex flex-col gap-1 rounded-md bg-accent-tint px-2.5 py-2">
                          {f.map((x, k) => (
                            <span
                              key={k}
                              className="text-[13px] leading-[18px] font-bold text-ink"
                            >
                              <span className="mr-1.5 font-extrabold text-accent-edge">
                                {f.length > 1 &&
                                f.length <= 3 &&
                                !low.includes("conditional") &&
                                !low.includes("wish") &&
                                !low.includes("comparative")
                                  ? ["+", "−", "?"][k]
                                  : "·"}
                              </span>
                              {x}
                            </span>
                          ))}
                        </div>
                      ) : null;
                    })()}
                    {!!t.form && (
                      <span className="text-[13px] leading-[19px] font-bold whitespace-pre-line text-ink-2">
                        {t.form}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5 px-4 py-3.5">
                    {t.exList.map((e, i) => (
                      <div key={i} className="flex flex-col gap-px">
                        <div className="flex items-center gap-2">
                          <span className="text-[15px] leading-[22px] font-bold text-ink">
                            {e}
                          </span>
                          <SpeakButton
                            size={28}
                            icon={13}
                            onClick={() => speak(e)}
                          />
                        </div>
                        {!!(idOf(e) || t.exId[i]) && (
                          <span className="text-[13px] text-ink-2">
                            {idOf(e) || t.exId[i]}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          {rows.some((r) => !isCore(r.name) && r.week) && (
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="min-h-11 w-full cursor-pointer border-none bg-transparent px-4 py-3 text-center text-[13.5px] font-extrabold text-accent-edge focus-ring transition-colors hover:bg-sunken"
            >
              {showAll
                ? "Sembunyikan tense lanjutan ↑"
                : "Tampilkan " +
                  rows.filter((r) => !isCore(r.name) && r.week).length +
                  " tense lanjutan ↓"}
            </button>
          )}
        </div>
      </div>
      <BankPractice topic="tense" />
    </>
  );
});

TenseGuide.displayName = "TenseGuide";

export default TenseGuide;
