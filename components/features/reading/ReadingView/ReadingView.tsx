"use client";

import classNames from "classnames";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { LuArrowLeft, LuLanguages, LuPause, LuPlay } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FocusHeader from "@/components/ui/focus-header";
import PageHeading from "@/components/ui/page-heading";
import SectionLabel from "@/components/ui/section-label";
import { LEVELS } from "@/const/levels.constant";
import { PILOT } from "@/const/pilot.constant";
import {
  dailyLabel,
  pieces,
  readingMinutes,
  splitSentences,
  vocabIndex,
} from "@/lib/helpers/reading.helper";
import {
  preparingText,
  speakAll,
  speakingText,
  stopSpeaking,
} from "@/lib/helpers/speech.helper";
import type { SaveWordResult } from "@/lib/helpers/word-card.helper";
import { useReadingTexts } from "@/lib/hooks/reading/useReading";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useShellData } from "@/lib/hooks/useShellData";
import { useSpeaking } from "@/lib/hooks/useSpeaking";
import type { ReadingResult, ReadingText } from "@/lib/types/reading.types";
import type { LevelId } from "@/lib/types/session.types";
import type { Item } from "@/lib/types/vocab.types";
import { ROUTES } from "@/routes";
import { useReadingStore } from "@/stores/useReadingStore";

import ReadingQuiz from "../ReadingQuiz";
import WordSheet, { type TappedWord } from "../WordSheet";

const WORD_BTN =
  "cursor-pointer rounded-[4px] border-0 bg-transparent p-0 font-[inherit] text-inherit focus-ring hover:bg-sunken max-md:data-open:bg-accent-tint";
// Phone: Putar / Terjemahan as plain text actions under the paragraph.
const PARA_BTN =
  "max-md:min-h-11 max-md:gap-1.5 max-md:border-0 max-md:bg-transparent max-md:px-0 max-md:py-0 max-md:font-bold max-md:text-ink-2 max-md:shadow-none max-md:hover:bg-transparent max-md:aria-expanded:text-accent-edge flat:border-0";

// One sentence: highlighted while it's being read aloud; every word can be
// tapped, the week's Kosakata is underlined.
const Sentence = ({
  sentence,
  items,
  tapped,
  onTap,
}: {
  sentence: string;
  items: Item[];
  /** The word whose meaning is open (marked on a phone). */
  tapped: TappedWord | null;
  onTap: (t: TappedWord) => void;
}) => {
  const open = (word: string) =>
    (tapped?.sentence === sentence && tapped.word === word) || undefined;
  const speaking = useSpeaking(sentence);
  const parts = useMemo(() => pieces(sentence, items), [sentence, items]);
  return (
    <span
      className={classNames(
        "rounded-[4px] transition-colors",
        speaking && "bg-accent-tint",
      )}
    >
      {parts.map((p, i) =>
        p.kind === "text" ? (
          <React.Fragment key={i}>{p.text}</React.Fragment>
        ) : p.kind === "target" ? (
          <button
            key={i}
            type="button"
            data-open={open(p.text)}
            onClick={() => onTap({ word: p.text, sentence, item: p.item })}
            className={classNames(
              WORD_BTN,
              "font-semibold underline decoration-accent decoration-2 underline-offset-4 max-md:font-bold",
            )}
          >
            {p.text}
          </button>
        ) : (
          // Plain words stay out of the Tab order (a text has hundreds);
          // the week's words above are reachable by keyboard.
          <button
            key={i}
            type="button"
            tabIndex={-1}
            data-open={open(p.text)}
            onClick={() => onTap({ word: p.text, sentence })}
            className={WORD_BTN}
          >
            {p.text}
          </button>
        ),
      )}{" "}
    </span>
  );
};

const Paragraph = ({
  n,
  en,
  id,
  items,
  tapped,
  onTap,
}: {
  n: number;
  en: string;
  id: string;
  items: Item[];
  tapped: TappedWord | null;
  onTap: (t: TappedWord) => void;
}) => {
  const [tr, setTr] = useState(false);
  const sentences = useMemo(() => splitSentences(en), [en]);
  // "Putar" becomes "Jeda" while this paragraph plays.
  const [playing, setPlaying] = useState(false);
  const play = async () => {
    if (playing) {
      stopSpeaking();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    await speakAll(sentences);
    setPlaying(false);
  };
  return (
    <div className="flex flex-col gap-2 max-md:gap-0">
      <p className="m-0 text-[17px] leading-[28px] font-medium text-ink md:text-lg md:leading-8">
        {sentences.map((s, i) => (
          <Sentence
            key={i}
            sentence={s}
            items={items}
            tapped={tapped}
            onTap={onTap}
          />
        ))}
      </p>
      <div className="flex flex-wrap gap-2 max-md:gap-5">
        <Button
          size="sm"
          variant="outline"
          className={PARA_BTN}
          aria-label={`${playing ? "Jeda" : "Putar"} paragraf ${n}`}
          onClick={() => void play()}
        >
          {playing ? (
            <LuPause aria-hidden size={14} />
          ) : (
            <LuPlay aria-hidden size={14} />
          )}
          {playing ? "Jeda" : "Putar"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          className={PARA_BTN}
          aria-expanded={tr}
          aria-label={`Terjemahan paragraf ${n}`}
          onClick={() => setTr(!tr)}
        >
          <LuLanguages aria-hidden size={14} />
          {tr ? "Tutup terjemahan" : "Terjemahan"}
        </Button>
      </div>
      {tr && (
        <p className="m-0 rounded-lg border-l-4 border-accent-line bg-accent-wash px-3 py-2 text-[15px] leading-[23px] font-medium text-ink-2 max-md:rounded-[12px] max-md:border-l-0 max-md:bg-accent-tint max-md:px-3.5 max-md:py-2.5 max-md:text-sm max-md:leading-[21px] max-md:text-ink">
          {id}
        </p>
      )}
    </div>
  );
};

// Done only with a passing score (4 of 5); one more try at the
// questions is allowed right away, after that "Baca lagi".
const Result = ({
  result,
  onAgain,
  onRetry,
  phone,
}: {
  result: ReadingResult;
  /** Phone: the score above the answers (its screen's top), buttons in
   * the bar. */
  phone?: boolean;
  onAgain: () => void;
  /** Present while the one retry of the questions is still unused. */
  onRetry?: () => void;
}) => {
  const passed = result.score >= PILOT.readingPass;
  const rule = `Bacaan selesai bila benar minimal ${PILOT.readingPass} dari ${result.total}.${
    onRetry
      ? " Kamu boleh mengulang soalnya sekali."
      : " Baca teksnya lagi, lalu jawab ulang."
  }`;
  const words = result.savedWords
    ? `${result.savedWords} kata disimpan ke Ulang. Kata-kata itu muncul di Ulang besok.`
    : "Belum ada kata yang disimpan. Ketuk kata di teks untuk menyimpannya.";
  if (phone)
    return (
      <>
        <div
          role="status"
          className="order-first flex flex-col items-center gap-0.5 py-3 text-center"
        >
          <Gegi mood={passed ? "senang" : "biasa"} size={96} />
          <span className="text-[44px] leading-[52px] font-extrabold text-ink tabular-nums">
            Skor {result.score} / {result.total}
          </span>
          <span className="font-bold text-ink-2">
            {passed ? "Bacaan selesai" : "Belum selesai"}
          </span>
          {!passed && (
            <span className="pt-1 text-sm leading-5 text-ink">{rule}</span>
          )}
        </div>
        <span className="text-[13px] leading-[18px] text-ink-2">{words}</span>
        <ActionBar>
          {onRetry && (
            <Button variant="green" size="lg" onClick={onRetry}>
              Ulangi soal (sekali)
            </Button>
          )}
          <div className="flex gap-2">
            <Button size="lg" className="flex-1" onClick={onAgain}>
              Baca lagi
            </Button>
            <Link
              href={ROUTES.READING}
              className={classNames(
                "flex min-h-[52px] flex-1 items-center justify-center rounded-lg border-2 text-base font-extrabold no-underline focus-ring flat:border",
                onRetry
                  ? "border-control bg-surface text-ink flat:border-line"
                  : "border-accent-edge bg-accent text-on-accent flat:border-accent",
              )}
            >
              Kembali ke daftar
            </Link>
          </div>
        </ActionBar>
      </>
    );
  return (
    <Card
      tone={passed ? "done" : "line"}
      pad="lg"
      className="flex-row items-start gap-4"
      role="status"
    >
      <Gegi mood={passed ? "senang" : "biasa"} className="shrink-0" />
      <div className="flex min-w-0 flex-col gap-1.5">
        <SectionLabel tone={passed ? "ok" : "muted"}>
          {passed ? "Bacaan selesai" : "Belum selesai"}
        </SectionLabel>
        <span className="text-2xl font-bold text-ink tabular-nums">
          Skor {result.score}/{result.total}
        </span>
        {!passed && (
          <span className="text-sm font-semibold text-ink">{rule}</span>
        )}
        <span className="text-sm font-semibold text-ink-2">{words}</span>
        <div className="flex flex-wrap gap-3 pt-1.5">
          {onRetry && (
            <Button variant="green" onClick={onRetry}>
              Ulangi soal (sekali)
            </Button>
          )}
          <Button variant={onRetry ? "outline" : "green"} onClick={onAgain}>
            Baca lagi
          </Button>
          <Link
            href={ROUTES.READING}
            className="inline-flex min-h-11 items-center px-1 text-sm font-semibold text-accent-edge underline-offset-4 focus-ring hover:underline"
          >
            Kembali ke daftar
          </Link>
        </div>
      </div>
    </Card>
  );
};

const ReadingBody = ({ text }: { text: ReadingText }) => {
  const { allLevels } = useShellData();
  const finish = useReadingStore((s) => s.finish);
  const doneAt = useReadingStore((s) => s.done[text.id]);
  const items = useMemo(
    () => allLevels[text.level]?.V[String(text.week)]?.items ?? [],
    [allLevels, text.level, text.week],
  );
  const index = useMemo(() => vocabIndex(allLevels), [allLevels]);
  const allSentences = useMemo(
    () => text.paragraphs.flatMap((p) => splitSentences(p.en)),
    [text.paragraphs],
  );
  // The text isn't written from the learner's week: often nothing matches.
  const marked = useMemo(
    () =>
      allSentences.some((s) =>
        pieces(s, items).some((p) => p.kind === "target"),
      ),
    [allSentences, items],
  );

  const [tap, setTap] = useState<TappedWord | null>(null);
  const [saved, setSaved] = useState<Set<string>>(() => new Set());
  const [playing, setPlaying] = useState(false);
  const [stage, setStage] = useState<"read" | "quiz">("read");
  const [round, setRound] = useState(0);
  // The one retry of the questions, used or not.
  const [retryUsed, setRetryUsed] = useState(false);
  const [result, setResult] = useState<ReadingResult | null>(null);
  const quizRef = useRef<HTMLDivElement>(null);
  // Phone: the questions are a screen of their own, one at a time; "Lihat
  // teksnya lagi" shows the text again (peek) with the answers kept.
  const phone = useMediaQuery("(width < 43.75rem)");
  const router = useRouter();
  const [qi, setQi] = useState(0);
  const [peek, setPeek] = useState(false);
  const reading = stage === "read" || peek;
  const textOnly = reading ? undefined : "max-md:hidden";
  const checked = !!result;
  // Each phone screen starts at its top.
  useEffect(() => {
    if (phone) window.scrollTo({ top: 0 });
  }, [phone, qi, reading, checked]);

  // Leaving the page stops the voice.
  useEffect(() => () => stopSpeaking(), []);

  // Berhenti remembers the sentence being read; the next play goes on from
  // there. Read to the end, it starts over.
  const [resumeAt, setResumeAt] = useState(0);
  const playAll = async () => {
    if (playing) {
      const cur = speakingText() ?? preparingText();
      const i = cur === null ? -1 : allSentences.indexOf(cur, resumeAt);
      if (i >= 0) setResumeAt(i);
      stopSpeaking();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    if (await speakAll(allSentences.slice(resumeAt))) setResumeAt(0);
    setPlaying(false);
  };
  const playLabel = playing
    ? "Berhenti"
    : resumeAt > 0
      ? "Lanjutkan"
      : "Putar semua";

  const onSaved = (r: SaveWordResult) => {
    if (r.status === "scheduled") setSaved((s) => new Set(s).add(r.key));
  };

  const levelName =
    (LEVELS.find((l) => l[0] === text.level) || [])[1] || text.level;
  const toList = () => router.push(ROUTES.READING);

  return (
    <section className="flex max-w-[760px] flex-col gap-5 max-md:gap-3.5">
      {reading ? (
        <FocusHeader
          title={`Bacaan harian · ${dailyLabel(text.day).replace(/^(Hari ini|Kemarin)$/, (d) => d.toLowerCase())}`}
          onBack={peek ? () => setPeek(false) : toList}
          className="max-md:mb-1"
        />
      ) : checked ? (
        <FocusHeader
          title={text.title}
          onBack={toList}
          className="max-md:mb-1"
        />
      ) : (
        <FocusHeader
          title="Soal pemahaman"
          onBack={() => (qi > 0 ? setQi(qi - 1) : setPeek(true))}
          right={
            <span className="shrink-0 text-[13px] font-bold text-ink-2">
              Soal {qi + 1} / {text.questions.length}
            </span>
          }
          className="max-md:mb-1"
        />
      )}
      <Link
        href={ROUTES.READING}
        className="inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-accent-edge focus-ring hover:underline max-md:hidden"
      >
        <LuArrowLeft aria-hidden size={16} />
        Semua bacaan
      </Link>
      <div
        className={classNames("flex flex-col gap-1.5 max-md:gap-0.5", textOnly)}
      >
        <SectionLabel tone="green" className="max-md:hidden">
          {String(levelName)} · bacaan harian · {dailyLabel(text.day)}
        </SectionLabel>
        <PageHeading>{text.title}</PageHeading>
        <span className="text-sm font-semibold text-ink-2 max-md:order-first max-md:text-[13px] max-md:leading-[22px]">
          {text.wordCount} kata · ± {readingMinutes(text.wordCount)} menit baca
          {doneAt && " · ✓ sudah selesai"}
        </span>
      </div>
      {/* Phone: Putar semua under the title, like each paragraph's Putar. */}
      {reading && (
        <Button
          size="sm"
          variant="outline"
          className={classNames(PARA_BTN, "-my-2 self-start md:hidden")}
          onClick={() => void playAll()}
        >
          {playing ? (
            <LuPause aria-hidden size={14} />
          ) : (
            <LuPlay aria-hidden size={14} />
          )}
          {playLabel}
        </Button>
      )}

      <Card className="gap-2 max-md:hidden">
        <span className="text-[14px] leading-[19px] font-medium text-ink-2">
          Ketuk kata mana saja untuk melihat arti dan mendengarnya.
          {marked && " Kata yang digaris bawah ada di Kosakata minggu ini."}
        </span>
        <Button
          variant={playing ? "outline" : "green"}
          className="self-start"
          onClick={() => void playAll()}
        >
          {playing ? (
            <LuPause aria-hidden size={16} />
          ) : (
            <LuPlay aria-hidden size={16} />
          )}
          {playLabel}
        </Button>
      </Card>

      <article
        className={classNames("flex flex-col gap-5 max-md:gap-3.5", textOnly)}
        aria-label={text.title}
      >
        {text.paragraphs.map((p, i) => (
          <Paragraph
            key={i}
            n={i + 1}
            en={p.en}
            id={p.id}
            items={items}
            tapped={tap}
            onTap={setTap}
          />
        ))}
      </article>

      {stage === "read" ? (
        <ActionBar>
          <Button
            variant="green"
            size={phone ? "lg" : "md"}
            className="self-start"
            onClick={() => {
              stopSpeaking();
              setStage("quiz");
              setQi(0);
              if (!phone)
                setTimeout(
                  () => quizRef.current?.scrollIntoView({ block: "start" }),
                  0,
                );
            }}
          >
            Selesai membaca · jawab {text.questions.length} soal
          </Button>
        </ActionBar>
      ) : (
        <>
          {/* Peeking at the text (phone): back to the questions. */}
          {peek && (
            <ActionBar>
              <Button variant="green" size="lg" onClick={() => setPeek(false)}>
                Kembali ke soal
              </Button>
            </ActionBar>
          )}
          <div
            ref={quizRef}
            className={classNames(
              "flex scroll-mt-24 flex-col gap-5 max-md:gap-4",
              peek && "max-md:hidden",
            )}
          >
            <ReadingQuiz
              key={round}
              questions={text.questions}
              phone={
                phone
                  ? {
                      current: qi,
                      onCurrent: setQi,
                      onPeek: () => setPeek(true),
                    }
                  : undefined
              }
              onChecked={(score) =>
                setResult(
                  finish({
                    textId: text.id,
                    title: text.title,
                    level: text.level,
                    week: text.week,
                    score,
                    total: text.questions.length,
                    savedWords: saved.size,
                  }),
                )
              }
            />
            {result && (
              <Result
                result={result}
                phone={phone}
                onRetry={
                  result.score < PILOT.readingPass && !retryUsed
                    ? () => {
                        setRetryUsed(true);
                        setResult(null);
                        setQi(0);
                        setRound((r) => r + 1);
                      }
                    : undefined
                }
                onAgain={() => {
                  setResult(null);
                  setRetryUsed(false);
                  setQi(0);
                  setPeek(false);
                  setStage("read");
                  setRound((r) => r + 1);
                  window.scrollTo({ top: 0 });
                }}
              />
            )}
          </div>
        </>
      )}

      {tap && (
        <WordSheet
          key={`${tap.word}|${tap.sentence}`}
          tap={tap}
          text={text}
          index={index}
          allLevels={allLevels}
          onSaved={onSaved}
          onClose={() => setTap(null)}
        />
      )}
    </section>
  );
};

// /reading/[id]: one text of the active level.
const ReadingView = ({ id }: { id: string }) => {
  const { level, week } = useShellData();
  const { texts, isLoading, isError, refetch } = useReadingTexts(
    level as LevelId,
  );
  const text = texts?.find((t) => t.id === id);

  if (isLoading) {
    return (
      <Card tone="dashed" className="items-center py-8 text-center">
        <Gegi mood="belajar" size={96} />
        <span className="text-[15px] font-semibold text-ink-2">
          Memuat bacaan…
        </span>
      </Card>
    );
  }
  if (isError) {
    return (
      <Card tone="redBg" className="items-start">
        <Gegi mood="sedih" />
        <span className="text-[15px] font-semibold text-ink">
          Bacaan belum bisa dimuat. Periksa koneksi internetmu.
        </span>
        <Button size="sm" onClick={() => void refetch()}>
          Coba lagi
        </Button>
      </Card>
    );
  }
  if (!text) {
    return (
      <Card tone="dashed" className="items-center py-8 text-center">
        <Gegi mood="berpikir" />
        <span className="text-[15px] font-semibold text-ink-2">
          Bacaan ini tidak ada di level aktif. Mungkin sudah ditarik admin atau
          kamu baru ganti level.
        </span>
        <Link
          href={ROUTES.READING}
          className="text-sm font-semibold text-accent-edge focus-ring hover:underline"
        >
          Lihat semua bacaan
        </Link>
      </Card>
    );
  }
  // A daily text (week 0) belongs to the learner's week: its Kosakata is
  // marked, saved words and the finished text count there (Rencana too).
  return <ReadingBody key={text.id} text={{ ...text, week }} />;
};

export default ReadingView;
