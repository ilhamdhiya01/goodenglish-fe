"use client";

import React, { useState } from "react";

import {
  PlayToggle,
  RoundPlayButtons,
} from "@/components/features/listening/PlayButtons/PlayButtons";
import AnswerOption from "@/components/shared/patterns/answer-option";
import WordTile from "@/components/shared/patterns/word-tile";
import Input from "@/components/ui/input";
import SpeakButton from "@/components/ui/speak-button";
import TextButton from "@/components/ui/text-button";
import { contrastVoice } from "@/lib/helpers/listening.helper";
import { speak, speakAll } from "@/lib/helpers/speech.helper";
import type { TestAnswer, TestQuestion } from "@/lib/types/exam.types";
import { useTtsStore } from "@/stores/useTtsStore";

import type { Gens } from "./useTestContent";

const LETTERS = ["A", "B", "C", "D"];
const PICKED =
  "border-accent-line! bg-accent-tint! text-accent-edge! flat:text-ink!";
const SLOW = 0.6;

interface Props {
  q: TestQuestion;
  gens: Gens;
  value: TestAnswer;
  onChange: (v: TestAnswer) => void;
  /** Enter in a text field. */
  onSubmit: () => void;
}

const Choices = ({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: TestAnswer;
  onChange: (v: string) => void;
}) => (
  <div className="grid gap-2 max-md:gap-2.5 md:grid-cols-2">
    {options.map((o, i) => (
      <AnswerOption
        key={o}
        letter={LETTERS[i]}
        data-testid="test-option"
        aria-pressed={value === o}
        className={value === o ? PICKED : undefined}
        onClick={() => onChange(o)}
      >
        {o}
      </AnswerOption>
    ))}
  </div>
);

const Typed = ({
  label,
  placeholder,
  value,
  onChange,
  onSubmit,
}: {
  label: string;
  placeholder: string;
  value: TestAnswer;
  onChange: (v: string) => void;
  onSubmit: () => void;
}) => (
  <form
    onSubmit={(e) => {
      e.preventDefault();
      onSubmit();
    }}
  >
    <Input
      aria-label={label}
      placeholder={placeholder}
      value={typeof value === "string" ? value : ""}
      onChange={(e) => onChange(e.target.value)}
      autoComplete="off"
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      autoFocus
    />
  </form>
);

const Prompt = ({ ask, main }: { ask: string; main: React.ReactNode }) => (
  <div className="flex flex-col gap-1.5 max-md:gap-0.5">
    <span className="text-sm font-semibold text-ink-2 max-md:text-[13px] max-md:font-extrabold">
      {ask}
    </span>
    <div className="text-[30px] leading-[38px] font-extrabold wrap-anywhere text-ink md:text-[28px] md:leading-9 md:font-bold">
      {main}
    </div>
  </div>
);

// Susun kata, the same as Panduan grammar: tap the tiles in order. Tap a
// placed word to mark it; then tap a tile below to put it in that place,
// tap another placed word to swap the two, or tap it again to cancel. The
// test has extra tiles, so a marked word can also be taken out.
export const Order = ({
  tiles,
  value,
  onChange,
}: {
  tiles: { t: string; i: number }[];
  value: TestAnswer;
  onChange: (v: string) => void;
}) => {
  const [sel, setSel] = useState<number | null>(null);
  // A new question: nothing marked.
  const [forTiles, setForTiles] = useState(tiles);
  if (forTiles !== tiles) {
    setForTiles(tiles);
    setSel(null);
  }
  const built = (
    typeof value === "string" && value ? value.split("\u0001") : []
  )
    .map(Number)
    .filter((n) => !Number.isNaN(n));
  const set = (ids: number[]) => onChange(ids.join("\u0001"));
  const byId = new Map(tiles.map((x) => [x.i, x.t]));
  const selOn = sel !== null && built.includes(sel);

  const pickSlot = (id: number) => {
    if (!selOn || sel === id) return setSel(selOn && sel === id ? null : id);
    set(built.map((x) => (x === sel ? id : x === id ? sel : x)));
    setSel(null);
  };
  const pickTile = (id: number) => {
    if (built.includes(id)) return pickSlot(id);
    if (selOn) {
      set(built.map((x) => (x === sel ? id : x)));
      return setSel(null);
    }
    set([...built, id]);
  };

  return (
    <div className="flex flex-col gap-3">
      <div
        aria-label="Susunanmu"
        className="flex min-h-14 flex-wrap items-center gap-1.5 rounded-lg border-2 border-dashed border-control bg-sunken px-2.5 py-2"
      >
        {built.length ? (
          built.map((id) => (
            <WordTile
              key={id}
              selected={sel === id}
              aria-pressed={sel === id}
              title="Klik untuk mengganti atau memindah kata ini"
              onClick={() => pickSlot(id)}
            >
              {byId.get(id)}
            </WordTile>
          ))
        ) : (
          <span className="text-sm font-medium text-ink-3">
            Ketuk kata di bawah sesuai urutan.
          </span>
        )}
      </div>
      {built.length > 0 && (
        <span className="-mt-1 text-xs font-semibold text-ink-2">
          {selOn
            ? "pilih kata pengganti di bawah, atau kata lain di susunan untuk bertukar · klik lagi untuk batal"
            : "klik kata di susunan untuk mengganti atau memindahnya"}
        </span>
      )}
      <div className="flex flex-wrap gap-1.5">
        {tiles.map((x) => {
          const u = built.includes(x.i);
          return (
            <WordTile
              key={x.i}
              data-testid="test-tile"
              used={u && sel !== x.i}
              selected={u && sel === x.i}
              onClick={() => pickTile(x.i)}
            >
              {x.t}
            </WordTile>
          );
        })}
      </div>
      {built.length > 0 && (
        <div className="flex flex-wrap gap-4">
          {selOn && (
            <TextButton
              onClick={() => {
                set(built.filter((x) => x !== sel));
                setSel(null);
              }}
            >
              Keluarkan kata ini
            </TextButton>
          )}
          <TextButton
            onClick={() => {
              set([]);
              setSel(null);
            }}
          >
            Ulangi susunan
          </TextButton>
        </div>
      )}
    </div>
  );
};

/** The sentence a "Susun kata" answer builds (tile ids → words). */
export const orderText = (
  tiles: { t: string; i: number }[],
  value: TestAnswer,
) => {
  const byId = new Map(tiles.map((x) => [x.i, x.t]));
  return (typeof value === "string" && value ? value.split("\u0001") : [])
    .map((id) => byId.get(Number(id)) ?? "")
    .join(" ");
};

// Phones: text buttons. Desktop: the round speaker and slow buttons.
const PlayButtons = ({ onPlay }: { onPlay: (slow: boolean) => void }) => (
  <>
    <div className="flex flex-wrap gap-2 md:hidden">
      <PlayToggle variant="green" onPlay={() => onPlay(false)} label="Putar" />
      <PlayToggle slow onPlay={() => onPlay(true)} label="Pelan" />
    </div>
    <div className="max-md:hidden">
      <RoundPlayButtons
        onPlay={() => onPlay(false)}
        onSlow={() => onPlay(true)}
      />
    </div>
  </>
);

// One test question. No right/wrong shown: it's a test.
const QuestionView = ({ q, gens, value, onChange, onSubmit }: Props) => {
  const voice = useTtsStore((s) => s.voice);
  switch (q.kind) {
    case "vocab-mc":
      return (
        <div className="flex flex-col gap-4">
          <Prompt
            ask="Apa arti kata ini?"
            main={
              <span className="inline-flex flex-wrap items-center gap-3">
                {q.prompt}
                <SpeakButton text={q.prompt} />
              </span>
            }
          />
          <Choices options={q.options} value={value} onChange={onChange} />
        </div>
      );
    case "vocab-rev":
      return (
        <div className="flex flex-col gap-4">
          <Prompt ask="Apa bahasa Inggrisnya?" main={q.prompt} />
          <Choices options={q.options} value={value} onChange={onChange} />
        </div>
      );
    case "vocab-type":
      return (
        <div className="flex flex-col gap-4">
          <Prompt ask="Ketik bahasa Inggrisnya:" main={q.prompt} />
          <Typed
            label="Kata Inggrisnya"
            placeholder="Ketik kata Inggrisnya…"
            value={value}
            onChange={onChange}
            onSubmit={onSubmit}
          />
        </div>
      );
    case "grammar": {
      const g = gens[q.topic];
      const view = g?.view
        ? g.view(q.q, q.stage)
        : { main: q.q.prompt, sub: q.q.promptId };
      return (
        <div className="flex flex-col gap-4">
          <Prompt
            ask={
              q.stage === "mc"
                ? "Pilih kalimat yang benar."
                : q.stage === "order"
                  ? "Susun kalimat bahasa Inggrisnya."
                  : "Ketik isian yang tepat."
            }
            main={view.main}
          />
          {!!view.sub && (
            <span className="-mt-2 text-sm text-ink-2">{view.sub}</span>
          )}
          {q.stage === "mc" ? (
            <Choices options={q.q.opts} value={value} onChange={onChange} />
          ) : q.stage === "order" ? (
            <Order tiles={q.q.shuffled} value={value} onChange={onChange} />
          ) : (
            <Typed
              label="Isianmu"
              placeholder="Ketik isian, lalu Enter…"
              value={value}
              onChange={onChange}
              onSubmit={onSubmit}
            />
          )}
        </div>
      );
    }
    case "dictation":
      return (
        <div className="flex flex-col gap-4">
          <Prompt ask="Dengarkan, lalu tulis kalimatnya." main="Dikte" />
          <PlayButtons
            onPlay={(slow) =>
              speak(q.sentence.text, slow ? { speed: SLOW } : undefined)
            }
          />
          <Typed
            label="Tulis yang kamu dengar"
            placeholder="Tulis yang kamu dengar…"
            value={value}
            onChange={onChange}
            onSubmit={onSubmit}
          />
        </div>
      );
    case "listen":
      return (
        <div className="flex flex-col gap-4">
          <Prompt
            ask={`Dengarkan ${q.dialog ? "percakapan" : "pengumuman"} ini.`}
            main={q.question.question}
          />
          <PlayButtons
            onPlay={(slow) =>
              void speakAll(
                q.lines.map((l) => ({
                  text: l.text,
                  voice: l.speaker === "B" ? contrastVoice(voice) : voice,
                  ...(slow ? { speed: SLOW } : {}),
                })),
              )
            }
          />
          <div className="grid gap-2 md:grid-cols-2">
            {q.question.options.map((o, i) => (
              <AnswerOption
                key={i}
                letter={LETTERS[i]}
                data-testid="test-option"
                aria-pressed={value === i}
                className={value === i ? PICKED : undefined}
                onClick={() => onChange(i)}
              >
                {o}
              </AnswerOption>
            ))}
          </div>
        </div>
      );
  }
};

export default QuestionView;
