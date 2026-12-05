"use client";

import classNames from "classnames";
import React from "react";

import { diffParts } from "@/lib/helpers/minimal-pairs.helper";
import { useSpeaking } from "@/lib/hooks/useSpeaking";

interface WordPairProps {
  /** The two words, in the order shown. */
  words: [string, string];
  /** The word that was played. */
  answer: string;
  /** The word chosen; null before answering. */
  picked: string | null;
  /** Off until the word was played once. */
  disabled?: boolean;
  /** What is read for a word ("Say ship again."), to light its side. */
  sayText: (word: string) => string;
  onPick: (word: string) => void;
  /** After answering, a tap plays that word. */
  onHear: (word: string) => void;
}

// "Bunyi mirip": one box split in two, the letters that make the words
// sound different underlined. After answering the right side is tinted with
// ✓, a wrong pick struck through, and tapping a word plays it.
const WordPair = ({
  words,
  answer,
  picked,
  disabled,
  sayText,
  onPick,
  onHear,
}: WordPairProps) => {
  const parts = diffParts(words[0], words[1]);
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-2xl border-2 border-line bg-surface flat:border">
      {words.map((w, i) => (
        <Side
          key={w}
          word={w}
          parts={parts[i]}
          state={
            !picked
              ? "idle"
              : w === answer
                ? "right"
                : w === picked
                  ? "wrong"
                  : "idle"
          }
          done={!!picked}
          disabled={disabled && !picked}
          text={sayText(w)}
          className={i ? "border-l-2 border-line flat:border-l" : undefined}
          onClick={() => (picked ? onHear(w) : onPick(w))}
        />
      ))}
    </div>
  );
};

const Side = ({
  word,
  parts: [head, mid, tail],
  state,
  done,
  disabled,
  text,
  className,
  onClick,
}: {
  word: string;
  parts: [string, string, string];
  state: "idle" | "right" | "wrong";
  done: boolean;
  disabled?: boolean;
  text: string;
  className?: string;
  onClick: () => void;
}) => {
  const speaking = useSpeaking(text);
  return (
    <button
      type="button"
      data-word={word}
      data-state={state}
      data-speaking={done && speaking ? "true" : undefined}
      disabled={disabled}
      onClick={onClick}
      className={classNames(
        "flex min-h-[96px] cursor-pointer items-center justify-center px-3 py-5 text-ink focus-ring transition-colors focus-visible:-outline-offset-4 disabled:cursor-default max-md:min-h-[88px] max-md:py-4",
        state === "right" ? "bg-accent-tint" : "hover:bg-sunken",
        done && speaking && state !== "right" && "bg-sunken",
        className,
      )}
    >
      <span
        className={classNames(
          "text-[40px] leading-tight font-black tracking-tight max-md:text-[30px]",
          state === "wrong" &&
            "text-ink-3 line-through decoration-bad decoration-[3px]",
        )}
      >
        {head}
        <u
          className={classNames(
            "underline-offset-[6px]",
            state === "wrong" ? "decoration-bad" : "decoration-accent",
            done && speaking ? "decoration-[7px]" : "decoration-4",
          )}
        >
          {mid}
        </u>
        {tail}
        {state === "right" && (
          <span
            aria-hidden
            className="ml-1.5 text-[26px] text-ok max-md:text-[22px]"
          >
            ✓
          </span>
        )}
      </span>
    </button>
  );
};

export default WordPair;
