"use client";

import classNames from "classnames";
import Link from "next/link";
import React, { useMemo, useState } from "react";

import MenuRow from "@/components/shared/patterns/menu-row";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FocusHeader from "@/components/ui/focus-header";
import PlayPulse from "@/components/ui/play-pulse";
import ProgressBar from "@/components/ui/progress-bar";
import SectionLabel from "@/components/ui/section-label";
import { lastStageScores } from "@/lib/helpers/listening.helper";
import {
  buildPairQuestions,
  carrierText,
  PAIR_SPEED,
  type PairQuestion,
  resultsBySound,
  soundGroups,
} from "@/lib/helpers/minimal-pairs.helper";
import { speak, speakAll, stopSpeaking } from "@/lib/helpers/speech.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useShellData } from "@/lib/hooks/useShellData";
import { usePreparing, useSpeaking } from "@/lib/hooks/useSpeaking";
import { unlockedStage, useListeningStore } from "@/stores/useListeningStore";

import ListenDeck, { VoiceStage } from "../ListenDeck";
import SetResult from "../SetResult";
import StageOrbit from "../StageOrbit";
import WordPair from "../WordPair";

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

// "Pelafalan › Bunyi mirip": hear one word of a minimal pair (ship / sip),
// pick which one it was. Results per sound, with a way back to Pelafalan.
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
  const preparing = usePreparing(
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
  const say = (w: string) => carrierText(w, stage);
  // Both words, one after the other, in the order shown.
  const hearBoth = () => {
    if (!cur) return;
    void speakAll(
      cur.options.map((w) => ({ text: say(w), speed: PAIR_SPEED[stage] })),
    );
  };
  const hear = (w: string) => speak(say(w), { speed: PAIR_SPEED[stage] });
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
      <StageOrbit
        stages={STAGES}
        unlocked={unlocked}
        current={stage}
        scores={lastStageScores(listening.results, "bunyi")}
        meta={`${PER_SET} soal per set`}
        onPick={setStage}
        onStart={start}
      />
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
                Perlu latihan → Bunyi sulit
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
                        Perlu latihan → Bunyi sulit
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
  const verdict =
    picked === cur.answer
      ? `Tepat, yang diputar ${cur.answer}.`
      : `Yang diputar ${cur.answer}, bukan ${picked}.`;
  const sym = groups.find((g) => g.name === cur.sound)?.sym;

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
          <WordPair
            words={cur.options}
            answer={cur.answer}
            picked={picked}
            disabled={!plays}
            sayText={say}
            onPick={choose}
            onHear={hear}
          />
        </div>
        {picked && (
          <div className="flex flex-col gap-3" role="status">
            <span className="font-bold text-ink">{verdict}</span>
            <Button onClick={hearBoth}>Dengar bedanya</Button>
            <ActionBar>
              <Button variant="green" size="lg" onClick={next}>
                {i + 1 < qs.length ? "Lanjut" : "Lihat hasil"}
              </Button>
            </ActionBar>
          </div>
        )}
      </div>
    );

  // Wider screens (mock Menyimak): voice on the left, the two words on the
  // right. After answering, the replay buttons give way to "Dengar
  // bedanya" and "Lanjut" in the same place.
  return (
    <ListenDeck
      label={`Tahap ${stage} · soal ${i + 1}/${qs.length}`}
      onChangeStage={() => setQs(null)}
      stage={
        <VoiceStage
          playing={playing}
          preparing={preparing}
          label={plays ? "Putar lagi" : "Putar"}
          onPlay={() => play(false)}
          status={
            picked
              ? say(cur.answer)
              : stage >= 3
                ? "Satu kata"
                : "Say ___ again."
          }
        >
          {!picked ? (
            <>
              <Button variant="green" onClick={() => play(false)}>
                {plays ? "Dengar lagi" : "Putar"}
              </Button>
              <Button disabled={!plays} onClick={() => play(true)}>
                Lebih pelan
              </Button>
            </>
          ) : (
            <>
              <Button onClick={hearBoth}>Dengar bedanya</Button>
              <Button variant="green" onClick={next}>
                {i + 1 < qs.length ? "Lanjut" : "Lihat hasil"}
              </Button>
            </>
          )}
        </VoiceStage>
      }
      sheetClassName="justify-center"
      sheet={
        <>
          <span className="text-[21px] leading-7 font-extrabold text-ink">
            Kata mana yang kamu dengar?
          </span>
          <WordPair
            words={cur.options}
            answer={cur.answer}
            picked={picked}
            disabled={!plays}
            sayText={say}
            onPick={choose}
            onHear={hear}
          />
          {picked && (
            <div role="status" className="flex flex-col gap-0.5">
              <span className="text-base font-bold text-ink">{verdict}</span>
              {sym && (
                <span className="text-[13px] font-semibold text-ink-2">
                  Bunyi {sym}
                </span>
              )}
            </div>
          )}
        </>
      }
      foot={
        <span className="text-center text-[13px] font-medium text-ink-3">
          Garis bawah menandai huruf yang membedakan bunyinya.
        </span>
      }
    />
  );
};

export default MinimalPairsTab;
