"use client";

import classNames from "classnames";
import React, { useId, useState } from "react";

import AnswerOption from "@/components/shared/patterns/answer-option";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import ProgressBar from "@/components/ui/progress-bar";
import SectionLabel from "@/components/ui/section-label";
import TextButton from "@/components/ui/text-button";
import { type Answer, isCorrect } from "@/lib/helpers/reading.helper";
import type { ReadingQuestion } from "@/lib/types/reading.types";

const LETTERS = ["A", "B", "C", "D"];
const PICKED =
  "border-accent-line! bg-accent-tint! text-accent-edge! flat:text-ink!";

interface ReadingQuizProps {
  questions: ReadingQuestion[];
  /** Called once, when the answers are checked. */
  onChecked: (score: number) => void;
  /** Phone: one question per screen, this one (ReadingView keeps the
   * number for its header). Wider screens get them all at once. */
  phone?: {
    current: number;
    onCurrent: (i: number) => void;
    /** "Lihat teksnya lagi": the text, the answers kept. */
    onPeek: () => void;
  };
}

const optionState = (checked: boolean, right: boolean, picked: boolean) =>
  !checked ? "idle" : right ? "correct" : picked ? "wrong" : "dimmed";

/** The question as asked on a phone (no "Benar atau salah:" prefix: the two
 * buttons say it). */
const asked = (q: ReadingQuestion) =>
  q.type === "mcq"
    ? q.question
    : q.type === "true_false"
      ? q.statement
      : q.promptId;

/** The right answer and why, for the phone's result list. */
const answerLine = (q: ReadingQuestion) =>
  q.type === "mcq"
    ? `${q.options[q.answerIndex]} · ${q.explanationId}`
    : q.type === "true_false"
      ? `${q.answer ? "Benar" : "Salah"} · ${q.explanationId}`
      : `Jawabannya: "${q.answer}".`;

// The 5 comprehension questions (3 pilihan ganda, 1 benar/salah, 1 temukan
// kata). Answers are checked together, then each shows its explanation.
const ReadingQuiz = ({ questions, onChecked, phone }: ReadingQuizProps) => {
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [checked, setChecked] = useState(false);
  const inputId = useId();
  const set = (i: number, a: Answer) => setAnswers((x) => ({ ...x, [i]: a }));
  const answered = (i: number) => {
    const a = answers[i];
    return typeof a === "string"
      ? a.trim() !== ""
      : a !== undefined && a !== null;
  };
  const all = questions.every((_, i) => answered(i));

  const check = () => {
    setChecked(true);
    onChecked(
      questions.filter((q, i) => isCorrect(q, answers[i] ?? null)).length,
    );
  };

  if (phone && checked)
    return (
      <ol className="m-0 flex list-none flex-col p-0">
        {questions.map((q, qi) => {
          const ok = isCorrect(q, answers[qi] ?? null);
          return (
            <li
              key={qi}
              className="flex flex-col gap-0.5 border-b-2 border-line py-2.5 flat:border-b"
            >
              <span
                className={classNames(
                  "text-[13px] font-extrabold",
                  ok ? "text-ok" : "text-bad",
                )}
              >
                {qi + 1}. {ok ? "✓ Benar." : "✕ Kurang tepat."}
              </span>
              <span className="font-bold text-ink">{asked(q)}</span>
              <span className="text-[13px] leading-[18px] text-ink-2">
                {answerLine(q)}
              </span>
            </li>
          );
        })}
      </ol>
    );

  if (phone) {
    const qi = phone.current;
    const q = questions[qi];
    const a = answers[qi] ?? null;
    const last = qi === questions.length - 1;
    return (
      <>
        <ProgressBar
          pct={((qi + 1) / questions.length) * 100}
          name={`Soal ${qi + 1} dari ${questions.length}`}
        />
        <span className="text-lg leading-[26px] font-extrabold text-ink">
          {asked(q)}
        </span>
        {q.type === "mcq" && (
          <div className="flex flex-col gap-2.5">
            {q.options.map((o, oi) => (
              <AnswerOption
                key={oi}
                letter={LETTERS[oi]}
                aria-pressed={a === oi}
                className={a === oi ? PICKED : undefined}
                onClick={() => set(qi, oi)}
              >
                {o}
              </AnswerOption>
            ))}
          </div>
        )}
        {q.type === "true_false" && (
          <div className="flex gap-2.5">
            {[true, false].map((v) => (
              <button
                key={String(v)}
                type="button"
                aria-pressed={a === v}
                onClick={() => set(qi, v)}
                className={classNames(
                  "flex min-h-[88px] flex-1 cursor-pointer items-center justify-center rounded-[16px] border-2 p-3 text-lg font-extrabold text-ink focus-ring flat:border",
                  a === v
                    ? "border-accent-line bg-accent-tint"
                    : "border-control bg-surface flat:border-line",
                )}
              >
                {v ? "Benar" : "Salah"}
              </button>
            ))}
          </div>
        )}
        {q.type === "find_word" && (
          <div className="flex flex-col gap-2">
            <label
              htmlFor={inputId}
              className="text-[13px] font-extrabold text-ink-2"
            >
              Jawabanmu
            </label>
            <Input
              id={inputId}
              value={typeof a === "string" ? a : ""}
              onChange={(e) => set(qi, e.target.value)}
              placeholder="Ketik katanya dari teks"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
            />
          </div>
        )}
        <span className="text-[13px] leading-[18px] text-ink-2">
          Jawaban dinilai sekaligus setelah soal terakhir.
        </span>
        <TextButton className="min-h-11 self-start" onClick={phone.onPeek}>
          Lihat teksnya lagi
        </TextButton>
        <ActionBar>
          <Button
            variant="green"
            size="lg"
            disabled={last ? !all : !answered(qi)}
            onClick={last ? check : () => phone.onCurrent(qi + 1)}
          >
            {last ? "Periksa jawaban" : "Soal berikutnya"}
          </Button>
        </ActionBar>
      </>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <SectionLabel tone="green">
        Soal pemahaman · {questions.length} soal
      </SectionLabel>
      <ol className="m-0 flex list-none flex-col gap-5 p-0">
        {questions.map((q, qi) => {
          const a = answers[qi] ?? null;
          const ok = checked && isCorrect(q, a);
          return (
            <li key={qi} className="flex flex-col gap-2">
              <span className="text-[15px] leading-[21px] font-semibold text-ink">
                {qi + 1}.{" "}
                {q.type === "mcq"
                  ? q.question
                  : q.type === "true_false"
                    ? `Benar atau salah: "${q.statement}"`
                    : q.promptId}
              </span>

              {q.type === "mcq" && (
                <div className="grid gap-2 md:grid-cols-2">
                  {q.options.map((o, oi) => (
                    <AnswerOption
                      key={oi}
                      letter={LETTERS[oi]}
                      state={optionState(
                        checked,
                        oi === q.answerIndex,
                        a === oi,
                      )}
                      aria-pressed={a === oi}
                      disabled={checked}
                      className={!checked && a === oi ? PICKED : undefined}
                      onClick={() => set(qi, oi)}
                    >
                      {o}
                    </AnswerOption>
                  ))}
                </div>
              )}

              {q.type === "true_false" && (
                <div className="grid grid-cols-2 gap-2 md:max-w-[420px]">
                  {[true, false].map((v, vi) => (
                    <AnswerOption
                      key={vi}
                      letter={v ? "B" : "S"}
                      state={optionState(checked, v === q.answer, a === v)}
                      aria-pressed={a === v}
                      disabled={checked}
                      className={!checked && a === v ? PICKED : undefined}
                      onClick={() => set(qi, v)}
                    >
                      {v ? "Benar" : "Salah"}
                    </AnswerOption>
                  ))}
                </div>
              )}

              {q.type === "find_word" && (
                <Input
                  value={typeof a === "string" ? a : ""}
                  onChange={(e) => set(qi, e.target.value)}
                  disabled={checked}
                  aria-label={`Jawaban soal ${qi + 1}`}
                  placeholder="Ketik katanya dari teks"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  className="md:max-w-[420px]"
                />
              )}

              {checked && (
                <span
                  className={
                    "text-[14px] leading-[19px] font-medium " +
                    (ok ? "text-ink-2" : "text-ink")
                  }
                >
                  <span
                    className={
                      ok ? "font-semibold text-ok" : "font-semibold text-bad"
                    }
                  >
                    {ok ? "✓ Benar. " : "✕ Kurang tepat. "}
                  </span>
                  {q.type === "find_word"
                    ? `Jawabannya: "${q.answer}".`
                    : q.explanationId}
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {!checked && (
        <Button
          variant="green"
          className="self-start"
          disabled={!all}
          onClick={check}
        >
          Periksa jawaban
        </Button>
      )}
    </div>
  );
};

export default ReadingQuiz;
