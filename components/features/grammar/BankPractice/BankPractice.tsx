"use client";

import classNames from "classnames";
import { useSearchParams } from "next/navigation";
import React, { useContext, useEffect, useMemo, useState } from "react";

import { Ask } from "@/components/features/ask";
import { newPracticeSession } from "@/components/features/ask/AskPractice/AskPractice";
import { GrammarNavContext } from "@/components/features/grammar/GrammarNav/GrammarNav";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import PhoneScreen from "@/components/ui/phone-screen";
import ProgressBar from "@/components/ui/progress-bar";
import SectionLabel from "@/components/ui/section-label";
import TextButton from "@/components/ui/text-button";
import { PRACTICE_CATEGORY } from "@/const/mistake-categories.constant";
import {
  loadBank,
  PRACTICE,
  type PracticeTopic,
} from "@/const/practice-sets.constant";
import {
  bankGen,
  type BankItem,
  practiceBegun,
} from "@/lib/helpers/bank-practice.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import type { PracticeStage } from "@/lib/types/ask-practice.types";
import { useAskPracticeStore } from "@/stores/useAskPracticeStore";
import { usePracticeSessionStore } from "@/stores/usePracticeSessionStore";

import SetLevel from "./SetLevel";

const STAGES: [PracticeStage, string, string][] = [
  [
    "mc",
    "1 · Pilihan ganda",
    "Tahap 1. Pilih kalimat yang benar; opsi salahnya adalah kesalahan khas. Lanjut ke tahap 2 saat akurasi ≥ 80%.",
  ],
  [
    "order",
    "2 · Susun kata",
    "Tahap 2. Lihat artinya, lalu susun kalimat Inggrisnya dari kartu kata. Hati-hati: ada beberapa kartu pengecoh yang tidak dipakai.",
  ],
  [
    "type",
    "3 · Ketik isian",
    "Tahap 3. Ketik isi bagian kosong saja. Kata dalam kurung diubah ke bentuk yang tepat. Tulis — kalau tidak perlu kata apa pun. Huruf besar dan singkatan (I've, don't) tidak dihitung salah.",
  ],
];

// Latihan soal dari bank tertulis untuk satu sub-tab: pilih set, lalu latihan tiga tahap.
const BankPractice = React.memo(({ topic }: { topic: PracticeTopic }) => {
  const { intro, sets } = PRACTICE[topic];
  const [bank, setBank] = useState<BankItem[] | null>(null);
  // Set terakhir yang dipilih per topik diingat (store), supaya kembali ke sub-tab ini membuka set & sesi yang sama.
  const saved = usePracticeSessionStore((s) => s.sets[topic]);
  const setTopicSet = usePracticeSessionStore((s) => s.setTopicSet);
  const set = sets.some((x) => x[0] === saved) ? saved! : sets[0][0];
  const setSet = (id: string) => setTopicSet(topic, id);
  const stats = useAskPracticeStore((s) => s.stats);
  const phone = useMediaQuery("(width < 43.75rem)");
  const [open, setOpen] = useState(false);
  // Phone: tapping a set opens its questions as a second screen (back
  // returns to the sets). No set is "selected" there; one that is in
  // progress says so.
  const [playing, setPlaying] = useState(false);
  const sessions = usePracticeSessionStore((s) => s.sessions);
  const P = sessions[set]?.P;
  const begun = (id: string) => practiceBegun(sessions[id]?.P);
  const setSession = usePracticeSessionStore((s) => s.setSession);
  // A set without a session starts one, in the stage last used for it.
  const openSet = (id: string) => {
    if (!gen) return;
    const cur = sessions[id];
    if (!cur?.P) {
      const stage = cur?.stage ?? "mc";
      setSession(
        id,
        stage,
        newPracticeSession(gen, id, stage, stats[id]?.done || {}),
      );
    }
    setSet(id);
    setOpen(true);
    setPlaying(true);
  };
  const inProgress = sets.find((x) => begun(x[0]));
  const nav = useContext(GrammarNavContext);

  useEffect(() => {
    let alive = true;
    setBank(null);
    loadBank(topic).then((m) => alive && setBank(m.default as BankItem[]));
    return () => {
      alive = false;
    };
  }, [topic, sets]);

  const gen = useMemo(() => (bank ? bankGen(bank) : null), [bank]);
  // A Rencana link ("?latihan", "&set=bedo2") picks its set (else the last
  // one); phones also open the set's screen. The practice there takes the
  // stage from the link.
  const params = useSearchParams();
  const latihan = params.get("latihan");
  const linkSet = params.get("set");
  useEffect(() => {
    if (latihan === null || !gen) return;
    const target = sets.some((x) => x[0] === linkSet) ? linkSet! : set;
    if (phone) openSet(target);
    else setSet(target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phone, latihan, linkSet, gen]);
  const total = (id: string) => (bank || []).filter((b) => b.set === id).length;
  const meta = sets.find((s) => s[0] === set) || sets[0];

  const practice = gen ? (
    <Ask.AskPractice
      key={set}
      rule={set}
      ruleNo={meta[1]}
      mistakeCategory={PRACTICE_CATEGORY[topic]}
      gen={gen}
      title={`${total(set)} soal di set ini, 20 per sesi, yang sudah kamu jawab benar tidak diulang`}
      stages={STAGES}
      placeholder="Ketik isian bagian kosong, lalu Enter…"
      bar={phone ? { setPlaying } : undefined}
    />
  ) : (
    <span className="text-[13px] font-semibold text-ink-2">Memuat soal…</span>
  );

  // The set list, its note and the practice, in the page (wider screens).
  const body = (
    <>
      {/* The question bank: one row per set with its progress. */}
      <div className="grid gap-2 md:grid-cols-2">
        {sets.map(([id, no, label]) => {
          const done = Object.keys(stats[id]?.done || {}).length;
          const tot = total(id);
          const on = set === id;
          return (
            <button
              type="button"
              key={id}
              aria-pressed={on}
              onClick={() => setSet(id)}
              className={classNames(
                "flex cursor-pointer flex-col gap-2 rounded-lg border-2 px-3.5 py-2.5 text-left focus-ring",
                on
                  ? "border-accent-line bg-accent-tint"
                  : "border-line bg-surface hover:bg-sunken",
              )}
            >
              <span
                className={classNames(
                  "text-sm font-semibold",
                  on ? "text-accent-edge" : "text-ink",
                )}
              >
                {no} · {label}
              </span>
              <SetLevel id={id} />
              {bank && (
                <ProgressBar
                  pct={tot ? (done / tot) * 100 : 0}
                  label={`${done}/${tot}`}
                  name={`${no} · ${label}: ${done} dari ${tot} selesai`}
                  className="[&>[role=progressbar]]:h-2"
                />
              )}
            </button>
          );
        })}
      </div>
      <span className="text-[14px] leading-[19px] text-ink-2">
        <b className="font-semibold text-ink">{meta[2]}.</b> {meta[3]}
      </span>
      {practice}
    </>
  );

  if (phone)
    return (
      <>
        <ActionBar>
          {inProgress ? (
            <>
              <Button
                variant="green"
                size="lg"
                data-guide="latihan-soal"
                onClick={() => openSet(inProgress[0])}
              >
                Lanjutkan latihan · {inProgress[1]}
              </Button>
              <TextButton
                className="min-h-11 self-center"
                onClick={() => setOpen(true)}
              >
                Semua set
              </TextButton>
            </>
          ) : (
            <Button
              variant="green"
              size="lg"
              data-guide="latihan-soal"
              onClick={() => setOpen(true)}
            >
              Latihan soal · {sets.length} set
            </Button>
          )}
        </ActionBar>
        {open && (
          <PhoneScreen
            title={
              playing
                ? `${meta[1]} · ${meta[2]}`
                : `Latihan soal · ${nav?.label ?? ""}`
            }
            right={
              playing &&
              P &&
              !P.finished && (
                <span className="shrink-0 text-[13px] font-bold text-ink-2">
                  Soal {P.i + 1} / {P.qs.length}
                </span>
              )
            }
            onBack={() => (playing ? setPlaying(false) : setOpen(false))}
            scrollKey={
              playing && P ? `${set}-${P.stage}-${P.i}-${P.finished}` : ""
            }
          >
            {playing ? (
              practice
            ) : (
              <>
                <span className="text-[13px] leading-[18px] text-ink-2">
                  {intro}
                </span>
                <div className="flex flex-col gap-2">
                  {sets.map(([id, no, label, desc]) => {
                    const done = Object.keys(stats[id]?.done || {}).length;
                    const tot = total(id);
                    const run = begun(id) ? sessions[id].P : null;
                    return (
                      <button
                        type="button"
                        key={id}
                        // Until the questions are loaded.
                        disabled={!gen}
                        onClick={() => openSet(id)}
                        className="flex cursor-pointer flex-col gap-2 rounded-lg border-2 border-line bg-surface px-3.5 py-3 text-left focus-ring flat:border"
                      >
                        <span className="flex justify-between gap-3 text-[15px] font-extrabold text-ink">
                          {no} · {label}
                          {bank && (
                            <span className="shrink-0 text-[13px] font-bold text-ink-2">
                              {done}/{tot}
                            </span>
                          )}
                        </span>
                        <SetLevel id={id} />
                        <span className="-mt-1 text-[13px] leading-[18px] text-ink-2">
                          {desc}
                        </span>
                        {bank && (
                          <ProgressBar
                            pct={tot ? (done / tot) * 100 : 0}
                            name={`${no} · ${label}: ${done} dari ${tot} selesai`}
                          />
                        )}
                        {run && (
                          <span className="text-[13px] font-extrabold text-accent-edge">
                            Lanjut · soal {run.i + 1} dari {run.qs.length} ·{" "}
                            {STAGES.find((x) => x[0] === run.stage)![1].replace(
                              /^\d · /,
                              "",
                            )}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </PhoneScreen>
        )}
      </>
    );
  return (
    <Card id="latihan-soal" pad="lg" className="scroll-mt-28 gap-4">
      <div className="flex flex-col gap-1">
        <SectionLabel tone="green">
          Latihan soal · {sets.length} set
        </SectionLabel>
        <span className="text-sm leading-5 text-pretty text-ink-2">
          {intro}
        </span>
      </div>
      {body}
    </Card>
  );
});

BankPractice.displayName = "BankPractice";

export default BankPractice;
