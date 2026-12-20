"use client";

import classNames from "classnames";
import React, { useEffect, useState } from "react";

import AskPractice, {
  newPracticeSession,
} from "@/components/features/ask/AskPractice/AskPractice";
import DrillGrid from "@/components/features/grammar/DrillGrid/DrillGrid";
import {
  Steps,
  Traps,
} from "@/components/features/grammar/GrammarDetail/GrammarDetail";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import PhoneScreen from "@/components/ui/phone-screen";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import Tabs from "@/components/ui/tabs";
import TextButton from "@/components/ui/text-button";
import { ASK_GEN, idOf } from "@/lib/content";
import { practiceBegun } from "@/lib/helpers/bank-practice.helper";
import { useAskPracticeStore } from "@/stores/useAskPracticeStore";
import { usePracticeSessionStore } from "@/stores/usePracticeSessionStore";

import { Pair, type Rule } from "./Pair";

interface AskData {
  cheat: string[][];
  auxCheat: string[][];
  examiner: string[][];
}

// An open rule under its row, like an open tense: the formula, the idea,
// the steps (rows that fold), the one-line summary and the quick drill.
const Open = ({ r }: { r: Rule }) => (
  <section
    aria-label={r.title}
    className="flex flex-col gap-4 border-t border-line px-3 py-4"
  >
    <span className="self-start rounded-md bg-sunken px-2.5 py-1.5 text-[13px] font-semibold wrap-anywhere text-ink">
      {r.formula}
    </span>
    <p className="m-0 text-sm leading-5 text-pretty text-ink-2">{r.idea}</p>
    <Steps
      steps={r.steps}
      extra={Object.fromEntries(
        r.steps.map((st, i) => [
          i,
          st.ex.map(([a, b], j) => <Pair key={j} a={a} b={b} />),
        ]),
      )}
    />
    <div className="flex flex-col gap-0.5 rounded-lg bg-ok-bg px-3.5 py-2.5">
      <SectionLabel tone="ok">Ringkasan</SectionLabel>
      <span className="text-[15px] leading-[22px] font-semibold text-pretty text-ink">
        {r.summary}
      </span>
    </div>
    <DrillGrid
      label={`Latihan cepat ${r.no} · ubah, ucapkan, lalu buka`}
      rows={r.drill}
      showIds
    />
  </section>
);

// Bertanya on phones, in the layout of the other topics: Intinya, the tabs
// Penjelasan / Jebakan, the rules as rows that open under themselves, and
// "Latihan soal" in the bar at the bottom, opening its own screen.
const AskPhone = ({
  data: D,
  rules,
  link,
}: {
  data: AskData;
  rules: Rule[];
  /** The rule a Rencana link ("?latihan") opens the practice of. */
  link: string | null;
}) => {
  const [tab, setTab] = useState<"penjelasan" | "jebakan">("penjelasan");
  const cur = usePracticeSessionStore((s) => s.sets.ask) || "";
  const setTopicSet = usePracticeSessionStore((s) => s.setTopicSet);
  const sessions = usePracticeSessionStore((s) => s.sessions);
  const setSession = usePracticeSessionStore((s) => s.setSession);
  const stats = useAskPracticeStore((s) => s.stats);
  const [openId, setOpenId] = useState<string | null>(
    rules.some((r) => r.id === cur) ? cur : (rules[0]?.id ?? null),
  );
  // A Rencana link opens straight on its rule's practice.
  const [screen, setScreen] = useState(link !== null);
  const [playing, setPlaying] = useState(link !== null);
  const begun = (id: string) => practiceBegun(sessions[id]?.P);

  // A rule without a session starts one, in the stage last used for it.
  const startRule = (id: string) => {
    const s = sessions[id];
    if (ASK_GEN && !s?.P) {
      const stage = s?.stage ?? "mc";
      setSession(
        id,
        stage,
        newPracticeSession(ASK_GEN, id, stage, stats[id]?.done || {}),
      );
    }
    setTopicSet("ask", id);
  };
  const openPractice = (id: string) => {
    if (!ASK_GEN) return;
    startRule(id);
    setScreen(true);
    setPlaying(true);
  };
  useEffect(() => {
    if (link) startRule(link);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [link]);

  // Tapping a row (or a cheat sheet line) opens that rule and brings its
  // row to the top.
  const show = (id: string, row?: HTMLElement | null) => {
    setTab("penjelasan");
    setOpenId(id);
    requestAnimationFrame(() =>
      (row ?? document.getElementById(`rumus-${id}`))?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      }),
    );
  };

  const R = rules.find((r) => r.id === cur);
  const P = sessions[cur]?.P;
  const inProgress = rules.find((r) => begun(r.id));

  return (
    <>
      <div className="flex flex-col gap-3">
        <Card tone="greenBg" className="gap-1 self-stretch border-transparent">
          <SectionLabel tone="ok">Intinya</SectionLabel>
          <span className="text-base leading-[22px] font-semibold text-pretty text-ink">
            Sudah ada kata bantu (be / have / modal)? Pindahkan ke depan. Belum
            ada? Tambahkan do / does / did.
          </span>
        </Card>
        <Tabs
          label="Bagian materi"
          items={[
            { id: "penjelasan", label: "Penjelasan" },
            { id: "jebakan", label: "Jebakan" },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>

      {tab === "penjelasan" ? (
        <>
          <Card id="penjelasan" pad="lg" plain className="gap-4">
            <SectionLabel>
              Penjelasan · {rules.length} rumus · pilih satu untuk dibuka
            </SectionLabel>
            <div className="border-y border-line">
              {rules.map((r) => {
                const on = openId === r.id;
                return (
                  <React.Fragment key={r.id}>
                    <button
                      type="button"
                      id={`rumus-${r.id}`}
                      aria-expanded={on}
                      onClick={(e) =>
                        on ? setOpenId(null) : show(r.id, e.currentTarget)
                      }
                      className={classNames(
                        "grid min-h-12 w-full cursor-pointer scroll-mt-28 gap-y-0.5 border-t border-l-[3px] border-t-line py-2 pr-3.5 pl-3 text-left focus-ring first:border-t-0",
                        on
                          ? "border-l-accent bg-accent-tint"
                          : "border-l-transparent",
                      )}
                    >
                      <span className="text-[15px] font-bold text-ink">
                        {r.title}
                      </span>
                      <span className="text-sm text-ink-2">{r.short}</span>
                    </button>
                    {on && <Open r={r} />}
                  </React.Fragment>
                );
              })}
            </div>
          </Card>

          <Card section className="gap-1">
            <SectionLabel tone="green">
              Cheat sheet · simpan di kepala
            </SectionLabel>
            <span className="text-[13px] font-medium text-ink-2">
              S = subjek · V = kata kerja · ketuk baris untuk dibedah
            </span>
            <div className="divide-y divide-line">
              {D.cheat.map(([n, name, f, ex]) => (
                <div
                  key={n}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2.5"
                >
                  <button
                    type="button"
                    onClick={() => show("r" + n)}
                    className="grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-center gap-3 py-3 text-left focus-ring"
                  >
                    <span className="w-[22px] text-xl font-bold text-accent-edge tabular-nums">
                      {n}
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="text-[13px] font-semibold text-ink-2">
                        {name}
                      </span>
                      <span className="text-[13px] font-semibold wrap-anywhere text-ink">
                        {f}
                      </span>
                      <span className="text-[15px] leading-[22px] font-semibold text-ink">
                        {ex}
                      </span>
                      <span className="text-[13px] text-ink-2">{idOf(ex)}</span>
                    </span>
                  </button>
                  <SpeakButton size="sm" text={ex} />
                </div>
              ))}
              {D.auxCheat.map(([fam, list, act]) => (
                <div
                  key={fam}
                  className="flex items-baseline gap-2.5 py-2 text-[13px]"
                >
                  <span className="w-12 flex-none font-bold text-accent-edge">
                    {fam}
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="font-semibold wrap-anywhere text-ink">
                      {list}
                    </span>
                    <span className="text-ink-2">{act}</span>
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card section>
            <div className="flex flex-col gap-1">
              <span className="text-[15px] leading-[22px] font-bold text-ink">
                Minta diulang atau diperjelas
              </span>
              <span className="text-[13px] font-medium text-ink-2">
                Kalau belum menangkap maksud lawan bicara, tanya balik dengan
                sopan (Rumus 4). Ini wajar dan lebih baik daripada menebak.
              </span>
            </div>
            {D.examiner.map(([en, id], i) => (
              <div
                key={i}
                className="flex flex-col gap-0.5 border-t border-line pt-2.5"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[15px] leading-[22px] font-semibold text-ink">
                    {en}
                  </span>
                  <SpeakButton size="sm" text={en} />
                </div>
                <span className="text-[13px] text-ink-2">{id}</span>
              </div>
            ))}
          </Card>
        </>
      ) : (
        <div id="jebakan" className="flex flex-col gap-5">
          {rules.map((r) => (
            <div key={r.id} className="flex flex-col gap-1">
              <SectionLabel tone="red">
                {r.no} · {r.title}
              </SectionLabel>
              <Traps traps={r.traps as [string, string, string][]} />
            </div>
          ))}
        </div>
      )}

      <ActionBar>
        {inProgress ? (
          <>
            <Button
              variant="green"
              size="lg"
              data-guide="latihan-soal"
              onClick={() => openPractice(inProgress.id)}
            >
              Lanjutkan latihan · {inProgress.no}
            </Button>
            <TextButton
              className="min-h-11 self-center"
              onClick={() => {
                setPlaying(false);
                setScreen(true);
              }}
            >
              Semua rumus
            </TextButton>
          </>
        ) : (
          <Button
            variant="green"
            size="lg"
            data-guide="latihan-soal"
            onClick={() => {
              setPlaying(false);
              setScreen(true);
            }}
          >
            Latihan soal · {rules.length} rumus
          </Button>
        )}
      </ActionBar>

      {screen && (
        <PhoneScreen
          title={
            playing && R ? `Bertanya · ${R.no}` : "Latihan soal · Bertanya"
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
          onBack={() => (playing ? setPlaying(false) : setScreen(false))}
          scrollKey={
            playing && P ? `${cur}-${P.stage}-${P.i}-${P.finished}` : ""
          }
        >
          {playing && R ? (
            <AskPractice
              key={R.id}
              rule={R.id}
              ruleNo={R.no}
              bar={{ setPlaying }}
            />
          ) : (
            <>
              <span className="text-[13px] leading-[18px] text-ink-2">
                Soal dibuat otomatis, 20 per set, tidak mengulang yang sudah
                kamu jawab benar. Pilih rumusnya.
              </span>
              <div className="flex flex-col gap-2">
                {rules.map((r) => {
                  const run = begun(r.id) ? sessions[r.id].P : null;
                  return (
                    <button
                      type="button"
                      key={r.id}
                      disabled={!ASK_GEN}
                      onClick={() => openPractice(r.id)}
                      className="flex cursor-pointer flex-col gap-1.5 rounded-lg border-2 border-line bg-surface px-3.5 py-3 text-left focus-ring flat:border"
                    >
                      <span className="text-[15px] font-extrabold text-ink">
                        {r.no} · {r.title}
                      </span>
                      <span className="text-[13px] leading-[18px] text-ink-2">
                        {r.short}
                      </span>
                      {run && (
                        <span className="text-[13px] font-extrabold text-accent-edge">
                          Lanjut · soal {run.i + 1} dari {run.qs.length}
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
};

export default AskPhone;
