"use client";

import classNames from "classnames";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { LuEllipsis, LuSparkles } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import SwitchRow from "@/components/shared/patterns/switch-row";
import TargetMark from "@/components/shared/patterns/target-mark";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import IconButton from "@/components/ui/icon-button";
import Input from "@/components/ui/input";
import PageHeading from "@/components/ui/page-heading";
import Pill from "@/components/ui/pill";
import Sheet from "@/components/ui/sheet";
import SpeakButton from "@/components/ui/speak-button";
import TextButton from "@/components/ui/text-button";
import { LEVELS } from "@/const/levels.constant";
import { RENCANA } from "@/const/rencana.config";
import { GAPS } from "@/const/srs.constant";
import { idOf } from "@/lib/content";
import { resolveItemKey } from "@/lib/helpers/derived.helper";
import { markLetters } from "@/lib/helpers/dictation.helper";
import { tallyOf } from "@/lib/helpers/plan-check.helper";
import { leftToday, nextSrs, type SrsAnswer } from "@/lib/helpers/srs.helper";
import { today } from "@/lib/helpers/storage.helper";
import { dayToDate } from "@/lib/helpers/streak.helper";
import { findTarget } from "@/lib/helpers/target.helper";
import {
  casualOnly,
  formalWord,
  judgeTyped,
  spacedOtherwise,
  type TypedResult,
  viaAlternative,
} from "@/lib/helpers/typed-answer.helper";
import { formsOf, spokenForm } from "@/lib/helpers/verb-forms.helper";
import { aiWordOf } from "@/lib/hooks/ai/useAiChat";
import { useExId } from "@/lib/hooks/useExId";
import { useGradeOnLeave } from "@/lib/hooks/useGradeOnLeave";
import { useJumpToWord } from "@/lib/hooks/useJumpToWord";
import { useNote } from "@/lib/hooks/useNote";
import { useDueMistakes, useShellData } from "@/lib/hooks/useShellData";
import { laporAktivitas } from "@/lib/rencana/lapor";
import { useAccessStore } from "@/stores/useAccessStore";
import { useAiChatStore } from "@/stores/useAiChatStore";
import { useLaporanStore } from "@/stores/useLaporanStore";
import { useMistakeStore } from "@/stores/useMistakeStore";
import { usePlanStore } from "@/stores/usePlanStore";
import { useProgressStore } from "@/stores/useProgressStore";
import { useVocabUiStore } from "@/stores/useVocabUiStore";

import MistakeReviewCard from "../MistakeReviewCard";
import ReviewQuiz from "../ReviewQuiz";

// "Senin, 24 Nov" for a day number (days are UTC midnights, see dayToDate).
const DAY_FMT = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

// Keys that would also act on whatever has focus (a button, a field) are
// left alone, and nothing happens while a dialog or the AI panel is open.
const ignoreKey = (e: KeyboardEvent) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return true;
  const t = e.target as HTMLElement | null;
  if (t?.closest("input, textarea, select, [contenteditable='true']"))
    return true;
  if (e.key === " " && t?.closest("button, a, [role='button']")) return true;
  return !!document.querySelector("[aria-modal='true'], aside[role='dialog']");
};

// Halaman "Ulang hari ini": satu kartu SRS per kata yang jatuh tempo, satu
// kolom. Spasi membuka jawaban, 1 / 2 / 3 menjawab Lupa / Ragu / Ingat; di
// arah Indo → Inggris kata Inggrisnya diketik dan dinilai otomatis.
const ReviewPage = React.memo(() => {
  useExId();
  const { dueKeys, scheduled, doneToday, allLevels, srs, own, known } =
    useShellData();
  const dueMistakes = useDueMistakes();
  const bumpSrs = useProgressStore((s) => s.bumpSrs);
  const gradeMistake = useMistakeStore((s) => s.grade);
  const reviewOn = useMistakeStore((s) => s.reviewOn);
  const setReviewOn = useMistakeStore((s) => s.setReviewOn);
  const flip = useVocabUiStore((s) => s.flip);
  const { jumpToWord } = useJumpToWord();
  const router = useRouter();
  // The quiz is offered while nothing was reviewed today and it isn't done
  // yet (kept on screen once started, until it says "selesai").
  const tally = usePlanStore((s) => s.plan.tally);
  const T0 = today();
  const t = tallyOf(tally, T0);
  // Rencana links here with ?kuis=1 (Friday's "Kata" step): the quiz comes
  // first, the due cards after it (it is that step's task, not Ulang's).
  // Kept on screen once finished, for its result. useSearchParams, not
  // window.location: on an in-app move the address bar changes only after
  // this page has drawn.
  const quizAsked = useSearchParams().get("kuis") === "1";
  const [quizFirst] = useState(() => quizAsked && !t.q1);
  const [quizFirstDone, setQuizFirstDone] = useState(false);
  const cardsWait = quizFirst && !quizFirstDone;
  const quizNow = !t.rev && !t.q1;
  // Kept once it is actually on screen (finishing it counts q1), not from
  // the page opening: cards reviewed first mean there is nothing to replace.
  const [quizShown, setQuizShown] = useState(false);
  const quizOffered = !quizFirst && (quizShown || quizNow);

  // The day stops at the limit; "Ulang … lagi" raises it for today only.
  const [raised, setRaised] = useState({ day: 0, to: 0 });
  const waiting = dueKeys.length + dueMistakes.length;
  const left = leftToday(
    waiting,
    doneToday,
    raised.day === T0 ? raised.to : undefined,
  );

  // The first due card that still exists: a deleted Kataku/personal card
  // must not block the ones behind it.
  const rvKey = useMemo(
    () =>
      left > 0 ? (dueKeys.find((k) => resolveItemKey(allLevels, k)) ?? "") : "",
    [left, dueKeys, allLevels],
  );
  // Word and mistake cards take turns (by how many were answered today);
  // when one kind runs out, the other continues.
  const nextMistake = left > 0 ? (dueMistakes[0] ?? null) : null;
  const mistake =
    !cardsWait && nextMistake && (!rvKey || doneToday % 2 === 1)
      ? nextMistake
      : null;
  const cardId = mistake ? `m:${mistake.id}` : `w:${rvKey}`;
  const hasAi = useAccessStore((s) => !!s.session?.menus.includes("ai"));
  const [revealed, setRevealed] = useState(false);
  // Indo → Inggris word cards: the English word is typed, then rated from
  // the result (see `typing` below).
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<TypedResult | null>(null);
  const [noteOpen, setNoteOpen] = useState(false);
  // Phones: "Sertakan kartu kesalahan" sits behind ⋯ in the head.
  const [options, setOptions] = useState(false);
  // Reset saat kartu berganti atau mode flip dibalik (seperti rvRevealed versi lama).
  // Done during render (React's "reset state when a value changes" pattern)
  // instead of in an effect, so the old card never flashes revealed.
  const [revealedFor, setRevealedFor] = useState(`${cardId}|${flip}`);
  if (revealedFor !== `${cardId}|${flip}`) {
    setRevealedFor(`${cardId}|${flip}`);
    setRevealed(false);
    setTyped("");
    setResult(null);
    setNoteOpen(false);
  }

  const item =
    !cardsWait && rvKey && !mistake ? resolveItemKey(allLevels, rvKey) : null;
  // Rencana: the day's due cards are all answered (once per day).
  const queueEmpty = !rvKey && !nextMistake;
  if (quizNow && queueEmpty && !quizShown) setQuizShown(true);

  useEffect(() => {
    if (!queueEmpty || doneToday === 0) return;
    const T = today();
    const sent = useLaporanStore
      .getState()
      .items.some((l) => l.jenis === "ulang_habis" && l.day === T);
    if (!sent) laporAktivitas("ulang_habis", { data: {} });
  }, [queueEmpty, doneToday]);
  const cur = mistake
    ? mistake.srs
    : rvKey
      ? srs[rvKey] || { st: 0, due: 0 }
      : { st: 0, due: 0 };
  const note = useNote(item?.it[1]);
  const halfGap = Math.max(1, Math.round(GAPS[cur.st] / 2));
  const lvName = item
    ? (LEVELS.find((l) => l[0] === item.lid) || [])[1] || ""
    : "";

  const answers = [
    { how: "forgot" as const, key: "1", title: "✕ Lupa", sub: "ulang besok" },
    {
      how: "hard" as const,
      key: "2",
      title: "Ragu",
      sub: `ulang ${halfGap} hari`,
    },
    {
      how: "good" as const,
      key: "3",
      title: "✓ Ingat",
      sub: `${GAPS[Math.min(cur.st + 1, GAPS.length - 1)]} hari`,
    },
  ];

  const answer = (how: (typeof answers)[number]["how"], typed?: string) => {
    if (mistake) gradeMistake(mistake.id, how, typed);
    else if (rvKey) bumpSrs(rvKey, how);
  };

  // Indo → Inggris word cards are answered by typing the English word; the
  // rating follows from the result instead of being picked: right → Ingat,
  // a slip → Ragu, wrong → Lupa. Other cards keep Buka jawaban + 1/2/3.
  const typing = flip && !!item;
  // Typed the casual word of a formal / casual pair: say so, not a spelling.
  const casual =
    !!item && result === "near" && casualOnly(item.it[1], typed, item.it[3]);
  const typedHow =
    result === "ok" ? "good" : result === "near" ? "hard" : "forgot";
  const check = () => {
    if (!item || !typed.trim()) return;
    setResult(judgeTyped(item.it[1], typed, item.it[3]));
    setRevealed(true);
  };
  // Nothing to type when the word is simply not known: same as wrong (Lupa).
  const dontKnow = () => {
    setTyped("");
    setResult("bad");
    setRevealed(true);
  };
  const settle = useGradeOnLeave(typing && result ? cardId : null, () =>
    answer(typedHow),
  );

  // Space opens the answer; 1 / 2 / 3 = Lupa / Ragu / Ingat once it's open.
  useEffect(() => {
    if (!item && !mistake) return;
    const onKey = (e: KeyboardEvent) => {
      // Typed cards (Indo → Inggris words, every mistake card) are checked
      // and rated from the answer, so no Space / 1 / 2 / 3.
      if (typing || mistake || ignoreKey(e)) return;
      if (e.key === " " && !revealed) {
        e.preventDefault();
        setRevealed(true);
        return;
      }
      const a = revealed && answers.find((x) => x.key === e.key);
      if (a) {
        e.preventDefault();
        answer(a.how);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // The card after this one, for the "Berikutnya" line: same turn-taking
  // as above, one answer later.
  const nextWord = (mistake ? dueKeys : dueKeys.filter((k) => k !== rvKey))
    .map((k) => resolveItemKey(allLevels, k))
    .find((x) => !!x);
  const nextMistakeAfter = mistake ? dueMistakes[1] : dueMistakes[0];
  const upNext =
    nextMistakeAfter && (!nextWord || (doneToday + 1) % 2 === 1)
      ? nextMistakeAfter.wrong
      : nextWord?.it[flip ? 3 : 1];
  const sessionTotal = doneToday + left;
  const dueTomorrow = Object.keys(srs).filter(
    (k) => known[k] && srs[k].due === T0 + 1,
  ).length;

  // Lupa / Ragu / Ingat: the same buttons for word and mistake cards.
  // On a phone the three answers stay above the bottom nav (ActionBar);
  // Lupa is outlined in red there, as in the phone mock.
  const answerButtons = (
    <ActionBar>
      <div className="grid grid-cols-3 gap-2">
        {answers.map((a) => (
          <Button
            key={a.how}
            variant={
              a.how === "forgot"
                ? "danger"
                : a.how === "hard"
                  ? "outline"
                  : "green"
            }
            aria-keyshortcuts={a.key}
            onClick={() => answer(a.how)}
            className={classNames(
              "min-h-[52px] flex-col gap-0 px-2 leading-5 max-md:min-h-14 max-md:rounded-lg",
              a.how === "forgot" &&
                "max-md:border-bad! max-md:bg-surface! max-md:text-bad!",
            )}
          >
            {a.title}
            <span className="text-[12px] font-semibold tracking-normal normal-case">
              {a.sub}
            </span>
          </Button>
        ))}
      </div>
    </ActionBar>
  );
  // Typed answer: one Lanjut that applies the rating the result gave, with
  // when the card comes back.
  const comesBack = (how: SrsAnswer) => {
    const gap = nextSrs(cur, how, T0).gap;
    return how === "forgot"
      ? "Muncul lagi besok, mulai dari awal"
      : gap === 1
        ? "Muncul lagi besok"
        : `Muncul lagi ${DAY_FMT.format(dayToDate(T0 + gap))}`;
  };
  const continueButton = (
    <ActionBar>
      <div className="flex flex-col gap-2">
        <Button
          variant="green"
          size="lg"
          autoFocus
          onClick={() => settle() && answer(typedHow)}
          className="w-full"
        >
          Lanjut
        </Button>
        <span className="text-center text-[13px] font-medium text-ink-3 max-md:text-ink-2">
          {comesBack(typedHow)}
        </span>
      </div>
    </ActionBar>
  );
  const example = item?.it[4] || "";
  const target = item
    ? findTarget(example, item.it[1], formsOf(item.it))
    : null;
  const trap = note?.traps?.find((x) => !!x[1]);
  // The English side of the card: the word, its speaker and /pron/.
  const english = item && (
    <div className="flex flex-wrap items-center gap-3">
      <span className="font-display text-[34px] leading-10 [font-weight:var(--display-weight)] tracking-[-0.015em] wrap-anywhere text-ink max-md:text-4xl max-md:leading-[44px] flat:font-extrabold">
        {item.it[1]}
      </span>
      <SpeakButton text={spokenForm(item.it[1], item.it[2])} />
      {!!item.it[2] && (
        <span className="text-[15px] font-medium text-ink-2 max-md:text-sm max-md:font-normal">
          /{item.it[2]}/
        </span>
      )}
    </div>
  );
  const meaning = item && (
    <span className="font-display text-[34px] leading-10 [font-weight:var(--display-weight)] tracking-[-0.015em] wrap-anywhere text-ink flat:font-extrabold">
      {item.it[3]}
    </span>
  );

  const toVocab = (
    <Button
      variant="green"
      onClick={() => router.push("/vocab")}
      className="max-md:min-h-13 max-md:rounded-lg max-md:text-base max-md:font-extrabold"
    >
      Ke Kosakata minggu ini →
    </Button>
  );

  return (
    <section className="mx-auto flex w-full max-w-[640px] flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-3 max-md:items-center">
          <PageHeading>Ulang hari ini</PageHeading>
          <span className="flex items-center gap-0.5">
            {left > 0 && (
              <span className="text-sm font-semibold text-ink-2 tabular-nums max-md:text-[13px] max-md:font-bold">
                {left} lagi
              </span>
            )}
            <IconButton
              aria-label="Opsi ulang"
              aria-haspopup="dialog"
              data-guide="kartu-kesalahan"
              onClick={() => setOptions(true)}
              className="md:hidden"
            >
              <LuEllipsis aria-hidden size={20} />
            </IconButton>
          </span>
        </div>
        {sessionTotal > 0 && (
          <div
            role="progressbar"
            aria-label="Ulang hari ini"
            aria-valuemin={0}
            aria-valuemax={sessionTotal}
            aria-valuenow={doneToday}
            className="h-1 overflow-hidden rounded-full bg-empty max-md:h-2 flat:bg-sunken"
          >
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-300"
              style={{ width: `${(doneToday / sessionTotal) * 100}%` }}
            />
          </div>
        )}
      </div>

      {/* From Friday's "Kata" step: the quiz first, the due cards below it
          once it's done. */}
      {quizFirst && (
        <ReviewQuiz
          replaces={queueEmpty}
          onDone={() => setQuizFirstDone(true)}
        />
      )}

      {item && (
        <Card
          pad="lg"
          // Phones: a grey card until the answer is open (phone mock).
          className={classNames(
            "gap-5 max-md:gap-3",
            !revealed && "max-md:border-transparent max-md:bg-sunken",
            // Opening the answer turns the card over once (CSS only).
            revealed && "animate-[card-flip_400ms_var(--ease-lompat)]",
          )}
        >
          <span className="text-[13px] font-medium text-ink-3 max-md:text-ink-2">
            {lvName} · minggu {item.w}
          </span>
          {revealed ? (
            <>
              <span className="text-[15px] font-semibold text-ink-2">
                {flip ? item.it[3] : item.it[1]}
              </span>
              {flip ? english : meaning}
              {typing && result && (
                <p
                  role="status"
                  className={classNames(
                    "m-0 text-[15px] font-semibold max-md:rounded-lg max-md:px-3.5 max-md:py-3 max-md:font-bold",
                    result === "bad"
                      ? "text-bad max-md:bg-bad-bg"
                      : result === "near"
                        ? "text-warn max-md:bg-ok-bg max-md:text-ok"
                        : "text-ok max-md:bg-ok-bg",
                  )}
                >
                  {result === "ok"
                    ? "Tepat."
                    : !typed
                      ? "Belum tahu. Ini jawabannya."
                      : casual
                        ? "Hampir, itu versi santainya. Yang formal "
                        : result === "near"
                          ? "Hampir. Kamu menulis "
                          : "Belum tepat. Kamu menulis "}
                  {casual && <b>{formalWord(item.it[1], item.it[3])}.</b>}
                  {result === "ok" &&
                    viaAlternative(item.it[1], typed, item.it[3]) && (
                      <>
                        {" "}
                        Kata kartu ini <b>{item.it[1]}</b>.
                      </>
                    )}
                  {result === "ok" && spacedOtherwise(item.it[1], typed) && (
                    <>
                      {" "}
                      Biasanya ditulis <b>{item.it[1]}</b>.
                    </>
                  )}
                  {result === "near" && !!typed && !casual && (
                    <>
                      {/* The letters to fix: wrong or extra, "_" = missing. */}
                      {markLetters(item.it[1], typed).map((p, i) =>
                        p.bad ? (
                          <span
                            key={i}
                            className="text-bad underline decoration-wavy decoration-2 underline-offset-4"
                          >
                            {p.t}
                          </span>
                        ) : (
                          <span key={i}>{p.t}</span>
                        ),
                      )}
                      .
                    </>
                  )}
                  {result === "bad" && !!typed && (
                    <>
                      <s className="decoration-2">{typed}</s>.
                    </>
                  )}
                </p>
              )}
              {!!example && (
                <div className="flex flex-col gap-0.5">
                  <p className="m-0 text-base leading-6 text-ink">
                    {target ? (
                      <>
                        {example.slice(0, target[0])}
                        <TargetMark>
                          {example.slice(target[0], target[1])}
                        </TargetMark>
                        {example.slice(target[1])}
                      </>
                    ) : (
                      example
                    )}
                  </p>
                  {!!idOf(example) && (
                    <span className="text-sm text-ink-2">{idOf(example)}</span>
                  )}
                </div>
              )}
              {!!own[rvKey] && (
                <p className="m-0 text-sm text-ink-2">
                  Kalimatmu: <b className="text-ink">{own[rvKey]}</b>
                </p>
              )}
              {trap && (
                <p className="m-0 text-sm leading-6 text-ink-2">
                  Jangan:{" "}
                  {trap[0] && (
                    <s className="text-bad decoration-2">{trap[0]}</s>
                  )}{" "}
                  Yang benar: <b className="text-ink">{trap[1]}</b>
                </p>
              )}
              {(note || hasAi) && (
                <div className="flex flex-col gap-2">
                  {/* Penjelasan and Tanya AI share one row. */}
                  <div className="flex items-center gap-4">
                    {note && (
                      <TextButton
                        aria-expanded={noteOpen}
                        onClick={() => setNoteOpen(!noteOpen)}
                      >
                        {noteOpen ? "Tutup penjelasan" : "Penjelasan lengkap"}
                      </TextButton>
                    )}
                    {hasAi && (
                      <TextButton
                        title="Tanya AI soal kata ini"
                        aria-label="Tanya AI soal kata ini"
                        onClick={() =>
                          useAiChatStore
                            .getState()
                            .openWith(aiWordOf(item.it), {})
                        }
                        className="inline-flex items-center"
                      >
                        <LuSparkles aria-hidden size={18} />
                      </TextButton>
                    )}
                  </div>
                  {note && noteOpen && (
                    <>
                      <p className="m-0 text-sm leading-6 text-ink-2">
                        {note.core}
                      </p>
                      {!!note.see?.length && (
                        <div className="flex flex-wrap items-center gap-1.5 text-sm text-ink-2">
                          Lihat juga:
                          {note.see.map((s) => (
                            <Pill
                              key={s}
                              size="sm"
                              onClick={() => jumpToWord(s)}
                            >
                              {s}
                            </Pill>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
              {typing ? continueButton : answerButtons}
            </>
          ) : typing ? (
            <>
              {meaning}
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  check();
                }}
              >
                <Input
                  autoFocus
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder="Ketik kata Inggrisnya"
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-label={`Ketik kata Inggris untuk "${item.it[3]}"`}
                />
                <ActionBar>
                  <Button
                    type="submit"
                    variant="green"
                    disabled={!typed.trim()}
                    className="shrink-0 max-md:min-h-13 max-md:rounded-lg max-md:text-base max-md:font-extrabold"
                  >
                    Cek
                  </Button>
                </ActionBar>
              </form>
              <TextButton onClick={dontKnow} className="self-start">
                Nggak tahu
              </TextButton>
            </>
          ) : (
            <>
              {english}
              <span className="text-sm font-medium text-ink-2">
                Ucapkan artinya dan satu kalimat, lalu buka.
              </span>
              <ActionBar>
                <Button
                  variant="green"
                  size="lg"
                  aria-keyshortcuts="Space"
                  data-guide="buka-jawaban"
                  className="md:w-full"
                  onClick={() => setRevealed(true)}
                >
                  Buka jawaban
                </Button>
              </ActionBar>
            </>
          )}
        </Card>
      )}

      {mistake && (
        <MistakeReviewCard
          key={mistake.id}
          m={mistake}
          revealed={revealed}
          onReveal={() => setRevealed(true)}
          onGrade={answer}
          comesBack={comesBack}
        />
      )}

      {(item || mistake) && left > 1 && !!upNext && (
        <span className="text-[14px] font-medium text-ink-3">
          Berikutnya: {upNext}
        </span>
      )}

      {/* Nothing due and nothing reviewed today: the 5-question quiz. */}
      {queueEmpty && quizOffered && <ReviewQuiz />}

      {/* Hidden while the quiz runs: one next step at a time. */}
      {queueEmpty && !(quizOffered && !t.q1) && (
        <Card
          tone="dashed"
          className="items-center gap-3 px-6 py-9 text-center"
        >
          {/* Nothing due: proud after a session today, happy otherwise;
              nothing scheduled yet: learning first. */}
          <Gegi
            mood={
              doneToday > 0 ? "bangga" : scheduled > 0 ? "senang" : "belajar"
            }
            size={96}
          />
          {doneToday > 0 ? (
            <>
              <span className="text-xl font-bold text-ink flat:font-extrabold">
                Selesai untuk hari ini
              </span>
              <span className="text-[15px] leading-[22px] text-ink-2">
                {doneToday} kartu diulang.{" "}
                {waiting > 0
                  ? `Masih ada ${waiting} kartu yang menunggu, dilanjutkan besok.`
                  : dueTomorrow > 0
                    ? `Besok ada ${Math.min(dueTomorrow, RENCANA.ulangKartu)} kata.`
                    : "Besok belum ada yang jatuh tempo."}
              </span>
            </>
          ) : (
            <span className="text-[15px] leading-[22px] font-medium text-ink-2">
              {scheduled > 0
                ? "Tidak ada yang jatuh tempo hari ini. Lanjut belajar kata baru."
                : "Belum ada kata terjadwal. Tandai 5 kata sebagai hafal hari ini, dan kata itu akan muncul di sini besok."}
            </span>
          )}
          {toVocab}
          {waiting > 0 && (
            <Button
              onClick={() =>
                setRaised({ day: T0, to: doneToday + RENCANA.ulangKartu })
              }
            >
              Ulang {Math.min(waiting, RENCANA.ulangKartu)} lagi
            </Button>
          )}
        </Card>
      )}

      {/* A setting, not part of the card: one row, the whole row toggles.
          Phones: in the head's ⋯ instead. */}
      <button
        type="button"
        role="switch"
        aria-checked={reviewOn}
        data-guide="kartu-kesalahan"
        onClick={() => setReviewOn(!reviewOn)}
        className="flex w-full items-center justify-between gap-4 rounded-xl border-t border-line pt-4 text-left focus-ring max-md:hidden"
      >
        <span className="flex flex-col gap-0.5">
          <span className="text-[15px] font-semibold text-ink">
            Sertakan kartu kesalahan
          </span>
          <span className="text-[13px] font-medium text-ink-3">
            Kalimat yang pernah kamu salah ikut diulang di sini.
          </span>
        </span>
        <span
          aria-hidden
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${reviewOn ? "bg-accent" : "bg-control"}`}
        >
          <span
            className={`absolute top-0.5 left-0.5 size-6 rounded-full bg-surface shadow-sm transition-transform ${reviewOn ? "translate-x-5" : ""}`}
          />
        </span>
      </button>
      {options && (
        <Sheet label="Opsi ulang" onClose={() => setOptions(false)}>
          <SwitchRow
            on={reviewOn}
            title="Sertakan kartu kesalahan"
            sub="Kalimat yang pernah kamu salah ikut diulang di sini."
            onChange={setReviewOn}
            className="mb-2"
          />
        </Sheet>
      )}
    </section>
  );
});

ReviewPage.displayName = "ReviewPage";

export default ReviewPage;
