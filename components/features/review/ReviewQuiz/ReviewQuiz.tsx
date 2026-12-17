"use client";

import classNames from "classnames";
import React, { useState } from "react";

import AnswerOption from "@/components/shared/patterns/answer-option";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import {
  ERROR_GROUP_CATEGORY,
  ERROR_GROUP_RULE,
  FALLBACK_CATEGORY,
} from "@/const/mistake-categories.constant";
import { PILOT } from "@/const/pilot.constant";
import { VOCAB_ERRORS } from "@/lib/content";
import { buildReviewQuiz, type QuizQ } from "@/lib/helpers/review-quiz.helper";
import { speak } from "@/lib/helpers/speech.helper";
import { laporAktivitas } from "@/lib/rencana/lapor";
import type { ErrorGroup } from "@/lib/types/scenario.types";
import type { LevelId } from "@/lib/types/session.types";
import { useLevelStore } from "@/stores/useLevelStore";
import { addMistake, useMistakeStore } from "@/stores/useMistakeStore";
import { usePlanStore } from "@/stores/usePlanStore";

// 5 "mana yang benar" questions from Buku kesalahanku (or Kesalahan umum
// when it's empty). On a day with nothing due it stands in for Ulang
// (`replaces`) and finishing it ticks that block; opened from Friday's
// "Kata" step it comes first and ticks that step. Opening it alone never
// ticks anything.
const build = (level: string): QuizQ[] =>
  buildReviewQuiz(
    useMistakeStore.getState().items,
    VOCAB_ERRORS as ErrorGroup[],
    level,
    PILOT.b1QuizSize,
  );

const ReviewQuiz = ({
  replaces = true,
  onDone,
}: {
  /** No card due: the quiz stands in for Ulang. */
  replaces?: boolean;
  onDone?: () => void;
}) => {
  const level = useLevelStore((s) => s.level);
  const [qs, setQs] = useState<QuizQ[]>(() => build(level));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const [done, setDone] = useState(false);
  // Another level picked (top bar): that level's questions, from the start.
  // A finished quiz stays finished (the block is ticked).
  const [shownLevel, setShownLevel] = useState(level);
  if (shownLevel !== level) {
    setShownLevel(level);
    if (!done) {
      setQs(build(level));
      setI(0);
      setPicked(null);
      setRight(0);
    }
  }
  const q = qs[i];

  if (!qs.length) return null;

  if (done)
    return (
      <Card tone="greenBg" className="gap-1.5">
        <span role="status" className="text-[15px] font-semibold text-ink">
          ✓ Kuis selesai: {right}/{qs.length} benar.{" "}
          {replaces
            ? "Blok Ulang hari ini tercentang."
            : "Kartu Ulang hari ini menyusul di bawah."}
        </span>
      </Card>
    );

  const choose = (o: string) => {
    if (picked) return;
    setPicked(o);
    const ok = o === q.right;
    if (ok) {
      setRight((n) => n + 1);
      speak(q.right);
    } else if (q.cat) {
      // Catalogue items become the learner's own mistakes, like Kesalahan umum.
      addMistake({
        source: "Kuis Kesalahan umum",
        wrong: o,
        correct: q.right,
        explanation_id: q.why,
        category: ERROR_GROUP_CATEGORY[q.cat] ?? FALLBACK_CATEGORY,
        rule: ERROR_GROUP_RULE[q.cat],
        level: level as LevelId,
        refId: q.cat,
      });
    }
  };
  const next = () => {
    if (i + 1 >= qs.length) {
      usePlanStore.getState().markQuizDone();
      laporAktivitas("kuis_kesalahan_selesai", {
        skor: right,
        total: qs.length,
        data: { pengganti: replaces },
      });
      setDone(true);
      onDone?.();
      return;
    }
    setI(i + 1);
    setPicked(null);
  };

  return (
    // Phones (mock HP): no box; the result in a tinted box and the next
    // button in the bar at the bottom.
    <Card plain className="gap-3">
      <SectionLabel>
        {replaces ? "Kuis pengganti ulang" : "Kuis Buku kesalahanku"} · soal{" "}
        {i + 1} dari {qs.length}
      </SectionLabel>
      <span className="text-[15px] leading-[22px] font-semibold text-ink max-md:text-xl max-md:leading-[26px] flat:font-extrabold">
        Mana kalimat yang benar?
      </span>
      <div className="flex flex-col gap-2.5">
        {q.opts.map((o, k) => (
          <AnswerOption
            key={o}
            letter={String.fromCharCode(65 + k)}
            onClick={() => choose(o)}
            disabled={!!picked}
            state={
              !picked
                ? "idle"
                : o === q.right
                  ? "correct"
                  : o === picked
                    ? "wrong"
                    : "dimmed"
            }
          >
            {o}
          </AnswerOption>
        ))}
      </div>
      {picked && (
        <div
          className={classNames(
            "flex flex-col gap-2.5 border-t-2 border-dashed border-line pt-3.5 max-md:gap-1 max-md:rounded-lg max-md:border-0 max-md:px-3.5 max-md:py-3",
            picked === q.right ? "max-md:bg-ok-bg" : "max-md:bg-bad-bg",
          )}
        >
          <span
            role="status"
            className={classNames(
              "flex items-center gap-2 text-[15px] font-semibold",
              picked === q.right ? "text-ok" : "text-bad",
            )}
          >
            {picked === q.right ? "✓ Benar." : "✕ Yang benar: " + q.right}
            <SpeakButton size="sm" text={q.right} />
          </span>
          {!!q.why && (
            <span className="text-sm leading-5 text-ink-2 max-md:text-ink">
              {q.why}
            </span>
          )}
          <ActionBar>
            <Button
              variant="green"
              className="max-md:min-h-13 max-md:rounded-lg max-md:text-base max-md:font-extrabold md:self-start"
              onClick={next}
            >
              {i + 1 >= qs.length ? "Selesai" : "Soal berikutnya →"}
            </Button>
          </ActionBar>
        </div>
      )}
    </Card>
  );
};

export default ReviewQuiz;
