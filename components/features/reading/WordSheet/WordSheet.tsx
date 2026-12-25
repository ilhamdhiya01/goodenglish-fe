"use client";

import React, { useState } from "react";
import { LuCircleCheck, LuRotateCcw } from "react-icons/lu";

import Button from "@/components/ui/button";
import Sheet from "@/components/ui/sheet";
import SpeakButton from "@/components/ui/speak-button";
import { LEVELS } from "@/const/levels.constant";
import type { LevelData } from "@/lib/helpers/level-data.helper";
import { guessType } from "@/lib/helpers/level-data.helper";
import {
  confirmMoreWords,
  wordsBeforeAsking,
} from "@/lib/helpers/more-words.helper";
import { ensurePersonalNote } from "@/lib/helpers/personal-note.helper";
import {
  findGlossary,
  findVocab,
  type VocabHit,
} from "@/lib/helpers/reading.helper";
import { itemKey } from "@/lib/helpers/storage.helper";
import {
  saveToReview,
  type SaveWordResult,
} from "@/lib/helpers/word-card.helper";
import { useWordLookup } from "@/lib/hooks/reading/useReading";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import type { ReadingText } from "@/lib/types/reading.types";
import type { Item } from "@/lib/types/vocab.types";
import { addSharedWord } from "@/services/shared-words.service";
import { useAccessStore } from "@/stores/useAccessStore";
import { useProgressStore } from "@/stores/useProgressStore";
import { lookupKey, useReadingStore } from "@/stores/useReadingStore";
import { useSharedWordsStore } from "@/stores/useSharedWordsStore";

export interface TappedWord {
  /** As written in the text ("went", "woke up"). */
  word: string;
  sentence: string;
  /** The week's Kosakata item when a marked phrase/word was tapped. */
  item?: Item;
}

interface WordSheetProps {
  tap: TappedWord;
  text: ReadingText;
  index: Map<string, VocabHit[]>;
  allLevels: Record<string, LevelData>;
  onSaved: (r: SaveWordResult) => void;
  onClose: () => void;
}

const levelName = (lid: string) =>
  (LEVELS.find((l) => l[0] === lid) || [])[1] || lid;

// Meaning of a tapped word: Kosakata first (any level), then the text's
// glossary, then the server (Gemini once, cached for everyone). With sound
// and "Simpan ke Ulang".
const WordSheet = ({
  tap,
  text,
  index,
  allLevels,
  onSaved,
  onClose,
}: WordSheetProps) => {
  const vocab: VocabHit | null = tap.item
    ? {
        lid: text.level,
        w: text.week,
        it: tap.item,
        key: itemKey(text.level, text.week, tap.item[0], tap.item[1]),
      }
    : findVocab(index, tap.word, text.level, text.week);
  const gloss = vocab ? null : findGlossary(text.glossary, tap.word);
  const cached = useReadingStore(
    (s) => s.lookups[lookupKey(text.level, tap.word, tap.sentence)],
  );
  // Saved on this device before verb forms existed: asked again once.
  const stale = !!cached && cached.v2 === undefined;
  const lookup = useWordLookup(
    text.level,
    tap.word,
    tap.sentence,
    !vocab && !gloss && (!cached || stale),
  );
  const ai =
    vocab || gloss
      ? null
      : ((stale ? lookup.result : null) ?? cached ?? lookup.result ?? null);
  // "went" looked up → lemma "go", which may be a Kosakata card after all.
  const aiVocab =
    ai && ai.lemma ? findVocab(index, ai.lemma, text.level, text.week) : null;
  const v = vocab ?? aiVocab;

  const headword = v
    ? v.it[1]
    : gloss
      ? gloss.word.toLowerCase()
      : (ai?.lemma ?? tap.word);
  const meaning = v ? v.it[3] : (gloss?.meaningId ?? ai?.meaningId ?? "");
  const pron = v ? v.it[2] : (ai?.pron ?? "");
  // A verb in this sentence, as the AI gave it: "lift → lifted → lifted".
  const forms = !v && ai?.v2 && ai.v3 ? [headword, ai.v2, ai.v3] : null;
  const source = v
    ? `Kosakata ${levelName(v.lid)} minggu ${v.w}`
    : gloss
      ? "Glosarium bacaan ini"
      : ai
        ? "Arti dari AI"
        : "";

  const knownBefore = useProgressStore((s) => !!(v && s.known[v.key]));
  // Admins can add a word that is in no Kosakata card for every learner of
  // the level ("Dari bacaan"), once.
  const isAdmin = useAccessStore((s) => s.session?.role === "admin");
  const sharedAlready = useSharedWordsStore((s) =>
    (s.byLevel[text.level] ?? []).some(
      (w) => w.en === headword.toLowerCase() && w.meaningId === meaning,
    ),
  );
  const [sharing, setSharing] = useState<"idle" | "busy" | "done" | "error">(
    "idle",
  );
  const share = async () => {
    setSharing("busy");
    try {
      await addSharedWord({
        level: text.level,
        type: guessType(headword),
        en: headword.toLowerCase(),
        pron,
        meaningId: meaning,
        example: tap.sentence,
        v2: forms?.[1] ?? "",
        v3: forms?.[2] ?? "",
        source: `Bacaan: ${text.title}`,
      });
      await useSharedWordsStore.getState().refresh([text.level]);
      setSharing("done");
    } catch {
      setSharing("error");
    }
  };
  const [saved, setSaved] = useState<SaveWordResult | null>(null);
  const phone = useMediaQuery("(width < 43.75rem)");

  const save = async () => {
    // Above 6 words a day it asks first.
    const n = wordsBeforeAsking(v?.lid ?? text.level, v?.w ?? text.week);
    if (n && !(await confirmMoreWords(n))) return;
    const r = saveToReview(
      {
        en: headword,
        meaningId: meaning,
        pron,
        example: tap.sentence,
        source: `Bacaan: ${text.title}`,
        level: text.level,
        week: text.week,
        key: v?.key,
        v2: forms?.[1],
        v3: forms?.[2],
      },
      allLevels,
    );
    setSaved(r);
    onSaved(r);
    // The AI's explanation of the word, kept with the new card.
    if (r.card) void ensurePersonalNote(r.card);
  };

  return (
    <Sheet label={`Arti kata "${tap.word}"`} onClose={onClose} untitled>
      <div className="flex flex-col gap-3 px-1 pb-2 max-md:gap-2.5 max-md:px-0 max-md:pb-0">
        {phone ? (
          // Phone (mock HP): the pronunciation beside the word, sound right.
          <div className="flex items-center justify-between gap-3">
            <span className="flex min-w-0 flex-wrap items-baseline gap-x-2">
              <span className="text-2xl leading-[30px] font-extrabold wrap-anywhere text-ink">
                {headword}
              </span>
              {!!pron && (
                <span className="text-[13px] text-ink-2">/{pron}/</span>
              )}
            </span>
            <SpeakButton text={headword} />
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[28px] leading-9 font-bold wrap-anywhere text-ink">
              {headword}
            </span>
            <SpeakButton text={headword} />
          </div>
        )}
        {headword.toLowerCase() !== tap.word.toLowerCase() && (
          <span className="text-[14px] font-semibold text-ink-2">
            Di teks: &quot;{tap.word}&quot;
          </span>
        )}
        {!!pron && !phone && (
          <span className="text-[15px] font-medium text-ink-2">/{pron}/</span>
        )}

        {meaning ? (
          <span className="text-lg leading-6 font-semibold text-ink max-md:text-base max-md:leading-[22px] max-md:font-bold">
            {meaning}
          </span>
        ) : lookup.isLoading ? (
          <span role="status" className="text-[15px] font-semibold text-ink-2">
            Mencari arti…
          </span>
        ) : lookup.error ? (
          <div role="alert" className="flex flex-col items-start gap-2">
            <span className="text-[15px] font-semibold text-bad">
              {lookup.error}
            </span>
            <Button size="sm" onClick={lookup.retry}>
              <LuRotateCcw aria-hidden size={14} />
              Coba lagi
            </Button>
          </div>
        ) : null}
        {forms && (
          <span className="text-[14px] font-semibold text-ink-2">
            Bentuk: <span className="text-ink">{forms.join(" → ")}</span>
          </span>
        )}
        {!!source && (
          <span className="text-[13px] font-semibold text-ink-2 max-md:font-bold">
            {source}
          </span>
        )}

        <p className="m-0 rounded-lg bg-sunken px-3 py-2 text-[15px] leading-[21px] font-medium text-ink-2 max-md:rounded-[12px] max-md:py-2.5 max-md:text-sm max-md:leading-5 max-md:text-ink">
          {tap.sentence}
        </p>

        {phone && (saved || knownBefore) ? (
          <div
            role="status"
            className="flex flex-col gap-0.5 rounded-lg bg-ok-bg px-3.5 py-3"
          >
            <span className="font-extrabold text-ok">
              ✓{" "}
              {!saved || saved.status === "already"
                ? "Sudah ada di Ulang"
                : "Disimpan"}
            </span>
            {saved?.status === "scheduled" && (
              <span className="text-sm leading-5 text-ink">
                {saved.created
                  ? "Disimpan sebagai kartu pribadi. Muncul di Ulang besok."
                  : "Ditandai hafal. Muncul di Ulang besok."}
              </span>
            )}
          </div>
        ) : saved ? (
          <span
            role="status"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-ok"
          >
            <LuCircleCheck aria-hidden size={18} />
            {saved.status === "already"
              ? "Sudah ada di Ulang."
              : saved.created
                ? "Disimpan sebagai kartu pribadi. Muncul di Ulang besok."
                : "Ditandai hafal. Muncul di Ulang besok."}
          </span>
        ) : knownBefore ? (
          <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-ok">
            <LuCircleCheck aria-hidden size={18} />
            Sudah ada di Ulang.
          </span>
        ) : (
          <Button
            variant="green"
            size={phone ? "lg" : "md"}
            className="self-start"
            disabled={!meaning}
            onClick={() => void save()}
          >
            Simpan ke Ulang
          </Button>
        )}
        {isAdmin && !v && !!meaning && (
          <div className="flex flex-col items-start gap-1">
            {sharing === "done" || sharedAlready ? (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ok"
              >
                <LuCircleCheck aria-hidden size={16} />
                {sharing === "done"
                  ? "Ditambahkan untuk semua pelajar level ini."
                  : "Sudah ada di Dari bacaan untuk semua pelajar."}
              </span>
            ) : (
              <Button
                variant="outline"
                size="sm"
                disabled={sharing === "busy"}
                onClick={() => void share()}
              >
                {sharing === "busy"
                  ? "Menambahkan…"
                  : "Tambahkan untuk semua pelajar"}
              </Button>
            )}
            {sharing === "error" && (
              <span role="alert" className="text-[13px] font-semibold text-bad">
                Gagal menambahkan. Coba lagi.
              </span>
            )}
          </div>
        )}
      </div>
    </Sheet>
  );
};

export default WordSheet;
