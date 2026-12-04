"use client";

import classNames from "classnames";
import React, { useId, useMemo, useRef, useState } from "react";

import WordMarks from "@/components/shared/patterns/word-marks";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FocusHeader from "@/components/ui/focus-header";
import { FIELD_CLASS, FIELD_PHONE } from "@/components/ui/input/Input";
import PlayPulse from "@/components/ui/play-pulse";
import ProgressBar from "@/components/ui/progress-bar";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import TextButton from "@/components/ui/text-button";
import { VOCAB_SCEN } from "@/lib/content";
import {
  checkDictation,
  type DictationCheck,
  explainMarks,
} from "@/lib/helpers/dictation.helper";
import {
  DICTATION_PER_SET,
  dictationPool,
  type DictationSentence,
  dictationSpeed,
  type DictationStage,
  pickDictation,
  STAGE_RULES,
} from "@/lib/helpers/listening.helper";
import { speak, stopSpeaking } from "@/lib/helpers/speech.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useShellData } from "@/lib/hooks/useShellData";
import { useSpeaking } from "@/lib/hooks/useSpeaking";
import type { Scenario } from "@/lib/types/scenario.types";
import type { LevelId } from "@/lib/types/session.types";
import { unlockedStage, useListeningStore } from "@/stores/useListeningStore";
import { addMistake } from "@/stores/useMistakeStore";

import PlayButtons from "../PlayButtons";
import SetResult from "../SetResult";
import StagePicker from "../StagePicker";

const STAGES = [
  { n: 1, label: "Pendek", desc: STAGE_RULES[1] },
  { n: 2, label: "Sedang", desc: STAGE_RULES[2] },
  { n: 3, label: "Panjang & cepat", desc: STAGE_RULES[3] },
];
const SLOW = 0.6;

interface Done {
  sentence: DictationSentence;
  check: DictationCheck;
  typed: string;
}

// "Menyimak › Dikte": hear a sentence, type it, see it marked word by word.
const DictationTab = () => {
  const { level, week, data } = useShellData();
  const listening = useListeningStore();
  const unlocked = unlockedStage(listening, "dikte");
  const [stage, setStage] = useState<DictationStage>(
    unlocked as DictationStage,
  );
  const [set, setSet] = useState<DictationSentence[] | null>(null);
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [check, setCheck] = useState<DictationCheck | null>(null);
  const [retried, setRetried] = useState(false);
  const [plays, setPlays] = useState(0);
  const [replays, setReplays] = useState(0);
  const [done, setDone] = useState<Done[]>([]);
  const [outcome, setOutcome] = useState<{ unlocked: boolean } | null>(null);
  const boxRef = useRef<HTMLInputElement>(null);
  // Phone: a screen of its own while a set runs (mock HP).
  const phone = useMediaQuery("(width < 43.75rem)");
  const playing = useSpeaking(set?.[i]?.text);
  const formId = useId();

  const pool = useMemo(
    () => dictationPool(data, VOCAB_SCEN as Scenario[], level, week),
    [data, level, week],
  );

  const start = (st: DictationStage) => {
    stopSpeaking();
    setStage(st);
    setSet(
      pickDictation(
        pool,
        st,
        listening.seen,
        Date.now() % 2147483647,
        undefined,
        week,
      ),
    );
    setI(0);
    setTyped("");
    setCheck(null);
    setRetried(false);
    setPlays(0);
    setReplays(0);
    setDone([]);
    setOutcome(null);
  };

  const cur = set?.[i];
  // The answer stays hidden until the one retry is used (or given up).
  const hidden = !!check && check.score < 100 && !retried;
  const play = (slow: boolean) => {
    if (!cur) return;
    speak(cur.text, { speed: slow ? SLOW : dictationSpeed(stage, cur) });
    if (plays > 0) setReplays((r) => r + 1);
    setPlays((p) => p + 1);
    boxRef.current?.focus();
  };

  const submit = () => {
    if (!cur || !typed.trim() || check) return;
    setCheck(checkDictation(cur.text, typed));
  };
  // The one retry: type it again.
  const retry = () => {
    setRetried(true);
    setCheck(null);
    setTyped("");
    boxRef.current?.focus();
  };

  const next = () => {
    if (!cur || !check || !set) return;
    const all = [...done, { sentence: cur, check, typed }];
    if (check.score < 100) {
      addMistake({
        source: "Dikte",
        wrong: typed.trim(),
        correct: cur.text,
        explanation_id: explainMarks(check.marks),
        category: "menyimak",
        level: level as LevelId,
      });
    }
    stopSpeaking();
    setDone(all);
    setTyped("");
    setCheck(null);
    setRetried(false);
    setPlays(0);
    if (i + 1 < set.length) {
      setI(i + 1);
      return;
    }
    const score = all.reduce((n, d) => n + d.check.correct, 0);
    const total = all.reduce((n, d) => n + d.check.total, 0);
    listening.markSeen(all.map((d) => d.sentence.id));
    setOutcome(
      listening.finishSet({
        tab: "dikte",
        stage,
        score,
        total,
        questions: all.length,
        level,
        week,
        replays,
      }),
    );
  };

  if (!set) {
    return (
      <div className="flex flex-col gap-4">
        <StagePicker
          stages={STAGES}
          unlocked={unlocked}
          current={stage}
          onPick={(n) => setStage(n as DictationStage)}
        />
        <Card plain className="gap-3">
          <span className="text-sm leading-5 text-ink-2 max-md:text-[13px] max-md:leading-[18px]">
            {DICTATION_PER_SET} kalimat dari contoh Kosakata minggu 1–{week} dan
            dialog Skenario levelmu. Dengarkan, lalu tulis persis yang kamu
            dengar. Boleh diputar ulang sesukamu.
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
    const perfect = done.filter((d) => d.check.score === 100).length;
    return (
      <SetResult
        score={done.reduce((n, d) => n + d.check.correct, 0)}
        total={done.reduce((n, d) => n + d.check.total, 0)}
        detail={`${perfect} dari ${done.length} kalimat sempurna · diputar ulang ${replays}×`}
        stage={stage}
        unlocked={outcome.unlocked}
        onAgain={() => start(stage)}
        onNext={
          outcome.unlocked
            ? () => start((stage + 1) as DictationStage)
            : undefined
        }
        onBack={() => setSet(null)}
      >
        {/* Phone: rows, the sentence first. */}
        <ol className="m-0 flex list-none flex-col gap-2 p-0 max-md:gap-0">
          {done.map((d) => (
            <li
              key={d.sentence.id}
              className="flex items-start gap-3 rounded-xl border-2 border-line bg-surface px-3.5 py-2.5 max-md:min-h-[52px] max-md:items-center max-md:gap-2.5 max-md:rounded-none max-md:border-x-0 max-md:border-t-0 max-md:bg-transparent max-md:px-0 max-md:py-0 flat:border-0 flat:border-b"
            >
              <span
                className={classNames(
                  "w-12 shrink-0 pt-0.5 text-sm font-bold tabular-nums max-md:order-1 max-md:w-auto max-md:pt-0 max-md:text-[13px]",
                  d.check.score === 100 ? "text-ok" : "text-ink-2",
                )}
              >
                {d.check.score}%
              </span>
              <span className="min-w-0 flex-1 text-[15px] leading-5 font-semibold text-ink max-md:text-sm">
                {d.sentence.text}
              </span>
              <SpeakButton
                text={d.sentence.text}
                size={30}
                icon={14}
                className="max-md:order-2"
              />
            </li>
          ))}
        </ol>
      </SetResult>
    );
  }

  if (!cur) return null;
  const answer = (
    <div className="flex items-start gap-2 rounded-lg bg-sunken px-3 py-2">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[15px] leading-[21px] font-semibold text-ink">
          {cur.text}
        </span>
        {cur.meaning && (
          <span className="text-[13px] leading-[18px] text-ink-2">
            {cur.meaning}
          </span>
        )}
      </div>
      <SpeakButton text={cur.text} size={30} icon={14} />
    </div>
  );
  const hint = (
    <span className="text-[14px] font-medium text-ink-2 max-md:text-[13px] max-md:leading-[18px] max-md:font-normal">
      Kata yang merah salah, ___ = ada yang terlewat. Dengar lagi lalu coba
      sekali lagi.
    </span>
  );

  if (phone)
    return (
      <div data-listen-running className="flex flex-col gap-4">
        <FocusHeader
          title={`Dikte · Tahap ${stage}`}
          onBack={() => setSet(null)}
          right={
            <TextButton
              className="min-h-11 shrink-0"
              onClick={() => setSet(null)}
            >
              Ganti tahap
            </TextButton>
          }
          className="max-md:mb-0.5"
        />
        <div className="flex justify-between text-[13px] font-bold text-ink-2">
          <span>
            Kalimat {i + 1} / {set.length}
          </span>
          {!check && plays > 1 && (
            <span className="tabular-nums">diputar ulang {plays - 1}×</span>
          )}
        </div>
        <ProgressBar
          pct={((i + 1) / set.length) * 100}
          name={`Kalimat ${i + 1} dari ${set.length}`}
        />
        {!check ? (
          <>
            <div className="flex flex-col items-center gap-2">
              <span className="flex size-44 items-center justify-center">
                <PlayPulse
                  playing={playing}
                  label={plays ? "Putar lagi" : "Putar"}
                  onClick={() => play(false)}
                  size={88}
                />
              </span>
              <span
                className={classNames(
                  "text-[13px] font-extrabold text-accent-edge",
                  !playing && "invisible",
                )}
              >
                Sedang diputar
              </span>
              <div className="flex gap-2 pt-2">
                <Button onClick={() => play(false)}>
                  {plays ? "Putar lagi" : "Putar"}
                </Button>
                <Button disabled={!plays} onClick={() => play(true)}>
                  Pelan
                </Button>
              </div>
            </div>
            <form
              id={formId}
              className="flex flex-col gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
            >
              <label
                htmlFor={`${formId}-box`}
                className="text-[13px] font-extrabold text-ink-2"
              >
                Tulis yang kamu dengar
              </label>
              <input
                id={`${formId}-box`}
                ref={boxRef}
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder={
                  plays ? "Tulis yang kamu dengar…" : "Tekan Putar dulu"
                }
                className={classNames(FIELD_CLASS, FIELD_PHONE)}
              />
              <span className="text-[13px] leading-[18px] text-ink-2">
                Huruf besar, tanda baca, singkatan (I&apos;m = I am) dan angka
                (5 = five) tidak dihitung salah.
              </span>
            </form>
            <ActionBar>
              <Button
                type="submit"
                form={formId}
                variant="green"
                size="lg"
                disabled={!typed.trim()}
              >
                Periksa
              </Button>
            </ActionBar>
          </>
        ) : (
          <div className="flex flex-col gap-4" role="status">
            <div className="flex items-baseline gap-2.5">
              <span
                className={classNames(
                  "text-4xl leading-[44px] font-extrabold tabular-nums",
                  check.score === 100 ? "text-ok" : "text-ink",
                )}
              >
                {check.score}%
              </span>
              <span className="font-bold text-ink-2">
                {check.correct} dari {check.total} kata benar
              </span>
            </div>
            <div className="flex flex-col gap-3 rounded-[18px] border-2 border-line bg-surface p-4 flat:border">
              <WordMarks marks={check.marks} hideAnswer={hidden} chips />
              {hidden ? hint : answer}
            </div>
            <ActionBar>
              {hidden ? (
                <div className="flex gap-2">
                  <Button
                    size="lg"
                    className="flex-1"
                    onClick={() => setRetried(true)}
                  >
                    Lihat jawaban
                  </Button>
                  <Button
                    variant="green"
                    size="lg"
                    className="flex-1"
                    onClick={retry}
                  >
                    Coba lagi
                  </Button>
                </div>
              ) : (
                <Button variant="green" size="lg" onClick={next}>
                  {i + 1 < set.length ? "Lanjut" : "Lihat hasil"}
                </Button>
              )}
            </ActionBar>
          </div>
        )}
      </div>
    );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SectionLabel tone="green">
          Tahap {stage} · kalimat {i + 1}/{set.length}
        </SectionLabel>
        <Button size="sm" onClick={() => setSet(null)}>
          Ganti tahap
        </Button>
      </div>
      <Card pad="lg" className="gap-4">
        <PlayButtons
          plays={plays}
          onPlay={() => play(false)}
          onSlow={() => play(true)}
        />
        <form
          className="flex flex-col gap-2 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <input
            ref={boxRef}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            readOnly={!!check}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="Tulis yang kamu dengar"
            placeholder={plays ? "Tulis yang kamu dengar…" : "Tekan Putar dulu"}
            className={classNames(FIELD_CLASS, "flex-1")}
          />
          <Button
            type="submit"
            variant="green"
            disabled={!typed.trim() || !!check}
          >
            Periksa
          </Button>
        </form>

        {check && (
          <div className="flex flex-col gap-3" role="status">
            <div className="flex items-baseline gap-2">
              <span
                className={classNames(
                  "text-xl font-bold tabular-nums",
                  check.score === 100 ? "text-ok" : "text-ink",
                )}
              >
                {check.score}%
              </span>
              <span className="text-[13px] font-semibold text-ink-2">
                {check.correct} dari {check.total} kata benar
              </span>
            </div>
            {/* Before the one retry (pilot urutan 7) only where the mistakes
                are is shown, not the sentence. */}
            <WordMarks marks={check.marks} hideAnswer={hidden} />
            {hidden ? hint : answer}
            <div className="flex flex-wrap gap-2">
              {hidden ? (
                <>
                  <Button variant="green" onClick={retry}>
                    Coba lagi
                  </Button>
                  <Button onClick={() => setRetried(true)}>
                    Lihat jawaban
                  </Button>
                </>
              ) : (
                <Button variant="green" onClick={next}>
                  {i + 1 < set.length ? "Lanjut" : "Lihat hasil"}
                </Button>
              )}
            </div>
          </div>
        )}
      </Card>
      <span className="text-[13px] font-medium text-ink-3">
        Huruf besar, tanda baca, singkatan (I&apos;m = I am) dan angka (5 =
        five) tidak dihitung salah.
      </span>
    </div>
  );
};

export default DictationTab;
