"use client";

import classNames from "classnames";
import Link from "next/link";
import React, { useMemo, useState } from "react";

import AnswerOption from "@/components/shared/patterns/answer-option";
import MenuRow from "@/components/shared/patterns/menu-row";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FocusHeader from "@/components/ui/focus-header";
import PlayPulse from "@/components/ui/play-pulse";
import ProgressBar from "@/components/ui/progress-bar";
import SectionLabel from "@/components/ui/section-label";
import SpeakerIcon from "@/components/ui/speaker-icon";
import {
  buildPairQuestions,
  carrierText,
  PAIR_SPEED,
  type PairQuestion,
  resultsBySound,
  soundGroups,
} from "@/lib/helpers/minimal-pairs.helper";
import { speak, stopSpeaking } from "@/lib/helpers/speech.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useShellData } from "@/lib/hooks/useShellData";
import { useSpeaking } from "@/lib/hooks/useSpeaking";
import { unlockedStage, useListeningStore } from "@/stores/useListeningStore";

import PlayButtons from "../PlayButtons";
import SetResult from "../SetResult";
import StagePicker from "../StagePicker";

const PER_SET = 20;
const SLOW = 0.6;

const STAGES = [
  {
    n: 1,
    label: "Agak pelan",
    desc: 'Dalam kalimat "Say ___ again.", agak pelan',
  },
  { n: 2, label: "Normal", desc: 'Dalam kalimat "Say ___ again.", normal' },
  { n: 3, label: "Kata saja", desc: "Hanya katanya, kecepatan normal" },
];

// "Menyimak › Bunyi mirip": hear one word of a minimal pair (ship / sip),
// pick which one it was. Results per sound, with a way back to Pelafalan.
// The speaker on a word button: its waves move while that word plays.
const PairSpeaker = ({ text }: { text: string }) => (
  <SpeakerIcon size={18} playing={useSpeaking(text)} />
);

const MinimalPairsTab = () => {
  const { level, week } = useShellData();
  const listening = useListeningStore();
  const groups = useMemo(() => soundGroups(), []);
  const unlocked = unlockedStage(listening, "bunyi");
  const [stage, setStage] = useState(unlocked);
  const [qs, setQs] = useState<PairQuestion[] | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [plays, setPlays] = useState(0);
  const [answers, setAnswers] = useState<{ sound: string; right: boolean }[]>(
    [],
  );
  const [outcome, setOutcome] = useState<{ unlocked: boolean } | null>(null);
  // Phone: a screen of its own while a set runs (mock HP).
  const phone = useMediaQuery("(width < 43.75rem)");
  const playing = useSpeaking(
    qs?.[i] ? carrierText(qs[i].answer, stage) : undefined,
  );

  const start = (st: number) => {
    stopSpeaking();
    setStage(st);
    setQs(buildPairQuestions(groups, PER_SET, Date.now() % 2147483647));
    setI(0);
    setPicked(null);
    setPlays(0);
    setAnswers([]);
    setOutcome(null);
  };

  const cur = qs?.[i];
  const play = (slow: boolean, q = cur) => {
    if (!q) return;
    speak(carrierText(q.answer, stage), {
      speed: slow ? SLOW : PAIR_SPEED[stage],
    });
    setPlays((p) => p + 1);
  };

  const choose = (word: string) => {
    if (!cur || picked) return;
    const right = word === cur.answer;
    setPicked(word);
    setAnswers((a) => [...a, { sound: cur.sound, right }]);
    listening.countPair(cur.pair.id, right);
  };

  const next = () => {
    if (!qs) return;
    if (i + 1 < qs.length) {
      setI(i + 1);
      setPicked(null);
      setPlays(1);
      // Inside the click, so the browser lets the audio start.
      play(false, qs[i + 1]);
      return;
    }
    stopSpeaking();
    const right = answers.filter((a) => a.right).length;
    setOutcome(
      listening.finishSet({
        tab: "bunyi",
        stage,
        score: right,
        total: answers.length,
        questions: answers.length,
        level,
        week,
      }),
    );
  };

  if (!qs) {
    return (
      <div className="flex flex-col gap-4">
        <StagePicker
          stages={STAGES}
          unlocked={unlocked}
          current={stage}
          onPick={setStage}
        />
        <Card plain className="gap-3">
          <span className="text-sm leading-5 text-ink-2 max-md:text-[13px] max-md:leading-[18px]">
            {PER_SET} soal dari {groups.length} bunyi yang sering tertukar (mis.
            ship / sip, think / sink). Dengarkan, lalu pilih kata yang kamu
            dengar.
          </span>
          <ActionBar>
            <Button
              variant="green"
              size={phone ? "lg" : "md"}
              className="self-start"
              onClick={() => start(stage)}
            >
              Mulai tahap {stage}
            </Button>
          </ActionBar>
        </Card>
      </div>
    );
  }

  if (outcome) {
    const bySound = resultsBySound(groups, answers);
    const right = answers.filter((a) => a.right).length;
    return (
      <SetResult
        score={right}
        total={answers.length}
        detail={`${right} dari ${answers.length} benar`}
        stage={stage}
        unlocked={outcome.unlocked}
        onAgain={() => start(stage)}
        onNext={outcome.unlocked ? () => start(stage + 1) : undefined}
        onBack={() => setQs(null)}
        title="Hasil set · Bunyi mirip"
      >
        {phone ? (
          <>
            <div className="flex flex-col">
              <SectionLabel>Per bunyi</SectionLabel>
              {bySound.map((s) => (
                <MenuRow
                  key={s.sound}
                  title={s.sym}
                  sub={`${s.right}/${s.total}`}
                  trailing={
                    s.needsWork ? (
                      <span className="shrink-0 text-[13px] font-bold text-ink-2">
                        Perlu latihan
                      </span>
                    ) : null
                  }
                />
              ))}
            </div>
            {bySound.some((s) => s.needsWork) && (
              <Link
                href="/pronunciation?bagian=sounds"
                className="inline-flex min-h-11 items-center self-start text-sm font-bold text-accent-edge underline focus-ring"
              >
                Perlu latihan → Pelafalan
              </Link>
            )}
          </>
        ) : (
          <Card className="gap-2">
            <SectionLabel>Per bunyi</SectionLabel>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {bySound.map((s) => (
                <li
                  key={s.sound}
                  className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-line pt-2 first:border-t-0 first:pt-0"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="text-[15px] font-bold text-ink">
                      {s.sym}
                    </span>
                    <span className="text-[13px] font-medium text-ink-2">
                      {s.sound}
                    </span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span
                      className={classNames(
                        "text-sm font-bold tabular-nums",
                        s.needsWork ? "text-bad" : "text-ok",
                      )}
                    >
                      {s.right}/{s.total}
                    </span>
                    {s.needsWork && (
                      <Link
                        href="/pronunciation?bagian=sounds"
                        className="inline-flex min-h-11 items-center rounded-md text-[13px] font-semibold text-accent-edge underline focus-ring"
                      >
                        Perlu latihan → Pelafalan
                      </Link>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </SetResult>
    );
  }

  if (!cur) return null;

  if (phone)
    return (
      <div data-listen-running className="flex flex-col gap-4">
        <FocusHeader
          title={`Bunyi mirip · Tahap ${stage}`}
          onBack={() => setQs(null)}
          right={
            <span className="shrink-0 text-[13px] font-bold text-ink-2">
              Soal {i + 1} / {qs.length}
            </span>
          }
          className="max-md:mb-0.5"
        />
        <ProgressBar
          pct={((i + 1) / qs.length) * 100}
          name={`Soal ${i + 1} dari ${qs.length}`}
        />
        <div className="flex flex-col items-center gap-2">
          <span className="flex size-36 items-center justify-center">
            <PlayPulse
              playing={playing}
              label={plays ? "Putar lagi" : "Putar"}
              onClick={() => play(false)}
              size={72}
            />
          </span>
          <div className="flex gap-2">
            <Button onClick={() => play(false)}>
              {plays ? "Putar lagi" : "Putar"}
            </Button>
            <Button disabled={!plays} onClick={() => play(true)}>
              Pelan
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          <span className="text-[13px] font-extrabold text-ink-2">
            Kata mana yang kamu dengar?
          </span>
          <div className="flex gap-2.5">
            {cur.options.map((w) => {
              const state = !picked
                ? "idle"
                : w === cur.answer
                  ? "correct"
                  : w === picked
                    ? "wrong"
                    : "dimmed";
              return (
                <button
                  key={w}
                  type="button"
                  data-word={w}
                  disabled={!plays || !!picked}
                  onClick={() => choose(w)}
                  className={classNames(
                    "flex min-h-[88px] flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-[16px] border-2 p-3 text-ink focus-ring disabled:cursor-default flat:border",
                    state === "correct"
                      ? "border-ok-line bg-ok-bg"
                      : state === "wrong"
                        ? "border-bad-line bg-bad-bg"
                        : "border-control bg-surface flat:border-line",
                    state === "dimmed" && "text-ink-3",
                  )}
                >
                  <span className="text-[22px] font-extrabold">{w}</span>
                  {state === "correct" && (
                    <span className="text-xs font-extrabold text-ok">
                      Benar
                    </span>
                  )}
                  {state === "wrong" && (
                    <span className="text-xs font-extrabold text-bad">
                      Pilihanmu
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
        {picked && (
          <div className="flex flex-col gap-2" role="status">
            <span className="text-[13px] font-extrabold text-ink-2">
              Bandingkan bunyinya
            </span>
            <div className="flex gap-2">
              {[cur.pair.a, cur.pair.b].map((w) => (
                <Button
                  key={w}
                  className="flex-1 justify-between!"
                  onClick={() =>
                    speak(carrierText(w, stage), { speed: PAIR_SPEED[stage] })
                  }
                >
                  {w}
                  <span className="text-accent">
                    <PairSpeaker text={carrierText(w, stage)} />
                  </span>
                </Button>
              ))}
            </div>
            <ActionBar>
              <Button variant="green" size="lg" onClick={next}>
                {i + 1 < qs.length ? "Lanjut" : "Lihat hasil"}
              </Button>
            </ActionBar>
          </div>
        )}
      </div>
    );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SectionLabel tone="green">
          Tahap {stage} · soal {i + 1}/{qs.length}
        </SectionLabel>
        <Button size="sm" onClick={() => setQs(null)}>
          Ganti tahap
        </Button>
      </div>
      <Card pad="lg" className="gap-4">
        <PlayButtons
          plays={plays}
          onPlay={() => play(false)}
          onSlow={() => play(true)}
        />
        <span className="text-sm font-semibold text-ink-2">
          Kata mana yang kamu dengar?
        </span>
        <div className="grid grid-cols-2 gap-3">
          {cur.options.map((w, oi) => (
            <AnswerOption
              key={w}
              data-word={w}
              letter={oi ? "B" : "A"}
              disabled={!plays || !!picked}
              state={
                !picked
                  ? "idle"
                  : w === cur.answer
                    ? "correct"
                    : w === picked
                      ? "wrong"
                      : "dimmed"
              }
              onClick={() => choose(w)}
            >
              <span className="text-lg">{w}</span>
            </AnswerOption>
          ))}
        </div>
        {picked && (
          <div className="flex flex-wrap items-center gap-2" role="status">
            <span className="text-sm font-semibold text-ink-2">
              Bandingkan:
            </span>
            {[cur.pair.a, cur.pair.b].map((w) => (
              <Button
                key={w}
                size="sm"
                onClick={() =>
                  speak(carrierText(w, stage), { speed: PAIR_SPEED[stage] })
                }
              >
                {w}
              </Button>
            ))}
            <Button variant="green" className="ml-auto" onClick={next}>
              {i + 1 < qs.length ? "Lanjut" : "Lihat hasil"}
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};

export default MinimalPairsTab;
