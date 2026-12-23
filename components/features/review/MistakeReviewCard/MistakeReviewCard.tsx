"use client";

import type { AxiosError } from "axios";
import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";
import { LuLoaderCircle, LuMic, LuSparkles, LuSquare } from "react-icons/lu";

import {
  PlayToggle,
  RoundPlayButtons,
} from "@/components/features/listening/PlayButtons/PlayButtons";
import { Order, orderText } from "@/components/features/tests/QuestionView";
import AnswerOption from "@/components/shared/patterns/answer-option";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import IconButton from "@/components/ui/icon-button";
import Input from "@/components/ui/input";
import PlayPulse from "@/components/ui/play-pulse";
import SpeakButton from "@/components/ui/speak-button";
import TextButton from "@/components/ui/text-button";
import { accessErrorText } from "@/const/access.constant";
import { categoryOf } from "@/const/mistake-categories.constant";
import { VOCAB_SCEN } from "@/lib/content";
import { shuffle } from "@/lib/helpers/bank-practice.helper";
import { checkDictation, type WordMark } from "@/lib/helpers/dictation.helper";
import { dictationMeaning } from "@/lib/helpers/listening.helper";
import { normSentence } from "@/lib/helpers/mistakes.helper";
import { practiceOf } from "@/lib/helpers/practice-ref.helper";
import { releaseSpeech, speak } from "@/lib/helpers/speech.helper";
import type { SrsAnswer } from "@/lib/helpers/srs.helper";
import { judgeTyped } from "@/lib/helpers/typed-answer.helper";
import { useExId } from "@/lib/hooks/useExId";
import { useGradeOnLeave } from "@/lib/hooks/useGradeOnLeave";
import { useSpeaking } from "@/lib/hooks/useSpeaking";
import {
  extensionOf,
  type RecordedClip,
  useVoiceRecorder,
} from "@/lib/hooks/useVoiceRecorder";
import type { ErrorResponse } from "@/lib/types/api.types";
import type { MistakeRecord } from "@/lib/types/mistake.types";
import type { Scenario } from "@/lib/types/scenario.types";
import { transcribeAudio } from "@/services/stt.service";
import { useAccessStore } from "@/stores/useAccessStore";
import { useAiChatStore } from "@/stores/useAiChatStore";

import RuleSheet, { sectionOfMistake } from "../RuleSheet";

const MIC_HELP = {
  denied:
    "Izin mikrofon ditolak. Izinkan mikrofon untuk situs ini di pengaturan browser, atau ketik jawabanmu.",
  "no-speech": "Suaramu tidak terdengar, coba lagi ya.",
  "no-mic": "Mikrofon tidak ditemukan. Ketik jawabanmu, ya.",
  other: "Mikrofon sedang bermasalah. Coba lagi, atau ketik jawabanmu.",
} as const;

const SLOW = 0.6;
// A corrected sentence takes a few seconds to say; stop by itself after this.
const SAY_MAX_SEC = 12;
// Recorded on after "Berhenti", so the last word isn't cut off.
const TAIL_MS = 400;
// Share of a dictated sentence's words that still counts as "hampir".
const NEAR_SCORE = 80;

type Result = "ok" | "near" | "bad";
const HOW: Record<Result, SrsAnswer> = {
  ok: "good",
  near: "hard",
  bad: "forgot",
};

const RESULT_TEXT: Record<Result, string> = {
  ok: "Tepat",
  near: "Hampir",
  bad: "Belum tepat",
};

const ASK = {
  mc: "Pilih jawaban yang benar.",
  order: "Susun kalimat bahasa Inggrisnya.",
  fill: "Ketik isian yang tepat.",
  type: "Ketik bahasa Inggrisnya.",
};
const DID = {
  mc: "memilih",
  order: "menyusun",
  fill: "menulis",
  type: "menulis",
};

const word = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, "");

// Letters first (a typo in a short answer is "almost"), then words: a long
// sentence is "almost" with at most 1 word in 6 off, however long that word
// is. Contractions count as their full form (checkDictation normalises them).
const judgeSentence = (answer: string, typed: string): Result => {
  const byLetters = judgeTyped(answer, typed);
  if (byLetters !== "bad") return byLetters;
  const { marks, total } = checkDictation(answer, typed);
  const off = marks.filter((x) => x.kind !== "correct").length;
  return off <= Math.floor(total / 6) ? "near" : "bad";
};

/** The wrong sentence's words, those that differ from the right one marked
 * (so the learner knows what to fix). Words only missing can't be marked. */
/** What the learner types to correct `m`. Ujian records vocabulary as word
 * pairs ("sepeda = bicycle"): only the answer half is asked for. */
export const answerOf = (m: Pick<MistakeRecord, "source" | "correct">) => {
  const pair = m.source === "Ujian" ? m.correct.split(" = ") : [];
  return pair.length === 2 ? pair[1] : m.correct;
};

export const markWrong = (wrong: string, correct: string) => {
  const bad: string[] = [];
  for (const m of checkDictation(correct, wrong).marks)
    if (m.kind === "wrong" || m.kind === "extra") bad.push(word(m.word));
  return wrong.split(/(\s+)/).map((t) => {
    const at = bad.indexOf(word(t));
    if (!t.trim() || at < 0) return { t, bad: false };
    bad.splice(at, 1);
    return { t, bad: true };
  });
};

const Marked = ({ parts }: { parts: { t: string; bad: boolean }[] }) => (
  <>
    {parts.map((p, i) =>
      p.bad ? (
        <span
          key={i}
          className="text-bad underline decoration-bad decoration-wavy decoration-2 underline-offset-[6px]"
        >
          <span className="sr-only">Salah: </span>
          {p.t}
        </span>
      ) : (
        <React.Fragment key={i}>{p.t}</React.Fragment>
      ),
    )}
  </>
);

// What was typed in Dengar & tulis, marked word by word: wrong words with a
// wavy red line, missing ones put back in green, extra ones struck out.
const Yours = ({ marks }: { marks: WordMark[] }) => (
  <p className="m-0 flex flex-wrap gap-x-1.5 text-base leading-7 text-ink">
    {marks.map((m, i) =>
      m.kind === "correct" ? (
        <span key={i}>{m.word}</span>
      ) : m.kind === "wrong" ? (
        <span
          key={i}
          className="text-bad underline decoration-bad decoration-wavy decoration-2 underline-offset-4"
        >
          <span className="sr-only">Salah: </span>
          {m.word}
        </span>
      ) : m.kind === "missing" ? (
        <span key={i} className="font-semibold text-ok">
          <span className="sr-only">Terlewat: </span>
          {m.expected}
        </span>
      ) : (
        <s key={i} className="text-ink-3 decoration-bad decoration-2">
          <span className="sr-only">Berlebih: </span>
          {m.word}
        </s>
      ),
    )}
  </p>
);

interface Props {
  m: MistakeRecord;
  revealed: boolean;
  onReveal: () => void;
  /** Rates the card (the result of what was typed decides); `typed` is the
   * answer of a sentence card, shown next time while it is still wrong. */
  onGrade: (how: SrsAnswer, typed?: string) => void;
  /** "Muncul lagi …" for an answer. */
  comesBack: (how: SrsAnswer) => string;
}

// A mistake card in Ulang, laid out like a word card.
// "Betulkan kalimat": the learner's old wrong sentence with the differing
// words marked; they type (or say) the right one. A Dikte mistake was
// misheard, so its card is "dengar & tulis ulang": the sentence is played,
// not shown. Both are graded from the answer against the stored correct
// sentence (the card trains that very point): right → Ingat, almost →
// Ragu, otherwise Lupa. A card that remembers its question (`m.form`) asks
// it as it was first asked: choices, word tiles or the fill-in gap; a
// choice or an order is right or wrong, nothing in between.
const MistakeReviewCard = ({
  m,
  revealed,
  onReveal,
  onGrade,
  comesBack,
}: Props) => {
  const [typed, setTyped] = useState("");
  useExId();
  const [busy, setBusy] = useState(false);
  const [sttError, setSttError] = useState<string | null>(null);
  const [ruleOpen, setRuleOpen] = useState(false);
  // Mic button pressed (to start / to stop); what they lead to is derived
  // below, as in Kosakata's KnownProof.
  const [asked, setAsked] = useState(false);
  const [stopAsked, setStopAsked] = useState(false);
  const tailTimer = useRef(0);

  const writeDown = async (clip: RecordedClip) => {
    setAsked(false);
    setStopAsked(false);
    setBusy(true);
    setSttError(null);
    try {
      // The right sentence goes along so the server refuses speech that is
      // clearly not English (Whisper would translate it into the answer).
      const r = await transcribeAudio(
        clip.blob,
        "answer." + extensionOf(clip.mimeType),
        "en",
        answerOf(m),
      );
      if (r.data.text) setTyped(r.data.text);
    } catch (err) {
      setSttError(
        accessErrorText((err as AxiosError<ErrorResponse>).message ?? ""),
      );
    } finally {
      setBusy(false);
    }
  };
  const rec = useVoiceRecorder({
    onRecorded: (c) => void writeDown(c),
    onBeforeRecord: releaseSpeech,
  });
  const { recording, seconds, stop } = rec;
  useEffect(() => {
    if (recording && seconds >= SAY_MAX_SEC) stop();
  }, [recording, seconds, stop]);
  useEffect(() => () => clearTimeout(tailTimer.current), []);
  // Mic asked for but not recording yet: speaking now would be lost.
  const arming = asked && !recording && !rec.error;
  // "Berhenti" pressed: the tail is still being recorded.
  const stopping = stopAsked && recording;
  const listen = m.source === "Dikte" || m.category === "menyimak";
  const form = listen ? undefined : m.form;
  const fill = form?.kind === "type" && form.pre !== undefined ? form : null;
  const kind = form ? (fill ? "fill" : form.kind) : null;
  // Choices in a new order each time, so the place isn't what is learned.
  const [options] = useState(() =>
    form?.kind === "mc" ? shuffle(Math.random, form.options) : [],
  );
  const [tiles] = useState(() =>
    form?.kind === "order" ? form.tiles.map((t, i) => ({ t, i })) : [],
  );
  const [plays, setPlays] = useState(0);
  const playing = useSpeaking(m.correct);
  const play = (slow: boolean) => {
    speak(m.correct, slow ? { speed: SLOW } : undefined);
    setPlays((n) => n + 1);
  };
  const micNote = rec.error ? MIC_HELP[rec.error] : sttError;
  const cat = categoryOf(m.category);
  const section = sectionOfMistake(m);
  // Panduan grammar mistakes: the practice set, else the Cheat sheet section.
  const practice = practiceOf(m);
  const topic = practice
    ? `${practice.subLabel} · ${practice.title}`
    : section?.title;
  // A sentence card answered wrong before shows that last answer: it asks
  // about what is still wrong. Word pairs and listening cards keep `wrong`.
  const sentence = !listen && answerOf(m) === m.correct;
  const shown = (sentence && m.lastTry) || m.wrong;
  const marked = listen ? [] : markWrong(shown, m.correct);
  const anyMarked = marked.some((p) => p.bad);

  const marks = listen ? checkDictation(m.correct, typed).marks : [];
  const slips = marks.filter((x) => x.kind !== "correct").length;
  // What the answer says as a sentence (tiles → words, gap → whole line).
  const given =
    kind === "order"
      ? orderText(tiles, typed)
      : fill
        ? `${fill.pre}${typed.trim()}${fill.post}`.replace(/\s+/g, " ").trim()
        : // Simulasi: the choices fill the gap in the question.
          m.source === "Simulasi" && form
          ? form.prompt.replace("___", () => typed)
          : typed;
  const keys = [
    answerOf(m),
    ...(form && form.kind !== "mc" ? (form.accept ?? []) : []),
  ];
  const results = keys.map((k) => judgeSentence(k, given));
  const result: Result = listen
    ? slips === 0
      ? "ok"
      : checkDictation(m.correct, typed).score >= NEAR_SCORE
        ? "near"
        : "bad"
    : kind === "mc" || kind === "order"
      ? keys.some((k) => normSentence(k) === normSentence(given))
        ? "ok"
        : "bad"
      : form
        ? results.includes("ok")
          ? "ok"
          : results.includes("near")
            ? "near"
            : "bad"
        : judgeSentence(typed.includes("=") ? m.correct : answerOf(m), typed);
  const how = HOW[result];
  // A listening card shows it after answering only (before, listening would
  // become translating). An Ujian card's meaning is the task: from the start.
  const meaning = !listen
    ? (m.meaning ?? "")
    : revealed
      ? dictationMeaning(m.correct, VOCAB_SCEN as Scenario[])
      : "";
  const hasAi = useAccessStore((s) => !!s.session?.menus.includes("ai"));
  // Tanya AI about this card, after Cek only (before, it would give the
  // answer away). The card goes along as text for the model.
  const askAi = () =>
    useAiChatStore.getState().openWith(
      {
        word: answerOf(m),
        mistake: [
          `Sumber: ${m.source}${listen ? " (dikte: pelajar menulis kalimat yang ia dengar)" : ""}`,
          `${listen ? "Dulu pelajar menulis" : "Kalimat salah"}: ${shown}`,
          form && `Soal: ${form.prompt}`,
          `Jawaban pelajar barusan: ${given.trim()} (dinilai: ${RESULT_TEXT[result]})`,
          `Yang benar: ${m.correct}`,
          meaning && `Arti: ${meaning}`,
          m.explanation_id && `Penjelasan dari aplikasi: ${m.explanation_id}`,
          topic && `Materi: ${topic}`,
        ]
          .filter(Boolean)
          .join("\n")
          .slice(0, 2000),
      },
      {},
    );
  const grade = () =>
    onGrade(how, sentence && !form ? typed.trim() : undefined);
  const settle = useGradeOnLeave(revealed ? m.id : null, grade);

  const ruleLink = !!topic && (
    <TextButton onClick={() => setRuleOpen(true)} className="self-start">
      Lihat aturannya
    </TextButton>
  );

  return (
    <Card
      pad="lg"
      // Phones: a grey card until it's checked (phone mock).
      className={classNames(
        "gap-5 max-md:gap-3",
        !revealed && "max-md:border-transparent max-md:bg-sunken",
        // Opening the answer turns the card over once (CSS only).
        revealed && "animate-[card-flip_400ms_var(--ease-lompat)]",
      )}
    >
      <span className="text-[13px] font-medium text-ink-3 max-md:text-ink-2">
        Kesalahan{listen ? ` · ${cat.label}` : ""} · dari {m.source}
        {m.count > 1 ? `, ${m.count} kali` : ""}
      </span>

      {revealed ? (
        <>
          <span className="text-[15px] font-semibold text-ink-2">
            {listen ? (
              "Kalimat yang diputar"
            ) : form ? (
              form.prompt
            ) : (
              <Marked parts={marked} />
            )}
          </span>
          <div className="flex items-start gap-3">
            <span className="min-w-0 flex-1 text-[28px] leading-9 font-bold tracking-[-0.015em] wrap-anywhere text-ink">
              {m.correct}
            </span>
            <SpeakButton text={m.correct} />
          </div>
          {!!meaning && (
            <span className="-mt-3 text-[15px] text-ink-2">{meaning}</span>
          )}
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
            {listen ? (
              result === "ok" ? (
                "Tepat. Semua kata benar."
              ) : result === "near" ? (
                `Hampir. ${slips} kata belum tepat.`
              ) : (
                "Belum tepat."
              )
            ) : result === "ok" ? (
              "Tepat."
            ) : (
              <>
                {result === "near" ? "Hampir. " : "Belum tepat. "}Kamu{" "}
                {kind ? DID[kind] : "menulis"}{" "}
                <s className="decoration-2">{given.trim()}</s>.
              </>
            )}
          </p>
          {listen && result !== "ok" && <Yours marks={marks} />}
          {listen && (
            <p className="m-0 text-[14px] text-ink-3">
              Dulu kamu menulis: <s className="decoration-2">{m.wrong}</s>
            </p>
          )}
          {!listen && !!m.explanation_id && (
            <p className="m-0 text-[15px] leading-[22px] text-ink">
              {m.explanation_id}
            </p>
          )}
          {!listen && ruleLink}
          {hasAi && (
            <TextButton
              onClick={askAi}
              title="Tanya AI soal ini"
              aria-label="Tanya AI soal ini"
              className="inline-flex items-center self-start"
            >
              <LuSparkles aria-hidden size={18} />
            </TextButton>
          )}
          {/* On a phone Lanjut stays above the bottom nav. */}
          <ActionBar>
            <div className="flex flex-col gap-2">
              <Button
                variant="green"
                size="lg"
                autoFocus
                onClick={() => settle() && grade()}
                className="w-full"
              >
                Lanjut
              </Button>
              <span className="text-center text-[13px] font-medium text-ink-3 max-md:text-ink-2">
                {comesBack(how)}
              </span>
            </div>
          </ActionBar>
        </>
      ) : (
        <>
          {listen ? (
            <div className="flex flex-col gap-2.5">
              <span className="text-sm font-medium text-ink-2">
                Dengarkan, lalu tulis kalimatnya.
              </span>
              {/* Phones: a big play button that shows it is playing. */}
              <span className="self-center md:hidden">
                <PlayPulse
                  playing={playing}
                  label={plays ? "Putar lagi" : "Putar"}
                  onClick={() => play(false)}
                  idleSize={64}
                />
              </span>
              <div className="flex flex-wrap items-center gap-2 max-md:justify-center md:hidden">
                <PlayToggle
                  slow
                  disabled={!plays}
                  onPlay={() => play(true)}
                  label="Pelan"
                />
              </div>
              {/* Desktop: the round speaker and slow buttons. */}
              <div className="max-md:hidden">
                <RoundPlayButtons
                  onPlay={() => play(false)}
                  onSlow={() => play(true)}
                  slowDisabled={!plays}
                />
              </div>
            </div>
          ) : form && kind ? (
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-ink-2">
                {ASK[kind]}
              </span>
              <p className="m-0 text-[28px] leading-9 font-bold tracking-[-0.015em] wrap-anywhere text-ink max-md:text-[22px] max-md:leading-8 flat:font-extrabold">
                {form.prompt}
              </p>
              {form.kind !== "order" && !!form.sub && (
                <span className="text-[15px] text-ink-2">{form.sub}</span>
              )}
              {!!topic && (
                <span className="text-sm font-medium text-ink-2">
                  Materi: <b className="font-semibold text-ink">{topic}</b> ·{" "}
                  {ruleLink}
                </span>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-semibold text-bad flat:font-extrabold">
                {shown !== m.wrong
                  ? anyMarked
                    ? "Jawabanmu terakhir masih salah di bagian yang ditandai"
                    : "Jawabanmu terakhir masih salah"
                  : anyMarked
                    ? "Kalimat ini salah di bagian yang ditandai"
                    : "Kalimat ini salah"}
              </span>
              <p className="m-0 text-[28px] leading-9 font-bold tracking-[-0.015em] wrap-anywhere text-ink max-md:text-[22px] max-md:leading-8 flat:font-extrabold">
                <Marked parts={marked} />
              </p>
              {!!meaning && (
                <span className="text-[15px] text-ink-2">{meaning}</span>
              )}
              {!!topic && (
                <span className="text-sm font-medium text-ink-2">
                  Materi: <b className="font-semibold text-ink">{topic}</b> ·{" "}
                  {ruleLink}
                </span>
              )}
            </div>
          )}

          {kind === "mc" ? (
            <div className="grid gap-2 md:grid-cols-2">
              {options.map((o, k) => (
                <AnswerOption
                  key={o}
                  letter={"ABCDEFGH"[k]}
                  onClick={() => {
                    setTyped(o);
                    onReveal();
                  }}
                >
                  {o}
                </AnswerOption>
              ))}
            </div>
          ) : kind === "order" ? (
            <div className="flex flex-col gap-3">
              <Order tiles={tiles} value={typed} onChange={setTyped} />
              <ActionBar>
                <Button
                  variant="green"
                  disabled={!typed}
                  onClick={onReveal}
                  className="self-start max-md:min-h-13 max-md:w-full max-md:rounded-lg max-md:text-base max-md:font-extrabold"
                >
                  Cek
                </Button>
              </ActionBar>
            </div>
          ) : (
            <form
              className="flex flex-col gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (typed.trim() && !busy && !recording && !arming) onReveal();
              }}
            >
              <label htmlFor={`fix-${m.id}`} className="sr-only">
                {listen
                  ? "Tulis yang kamu dengar"
                  : fill
                    ? "Ketik isiannya"
                    : "Tulis atau ucapkan versi yang benar"}
              </label>
              <div className="flex items-start gap-2">
                <Input
                  id={`fix-${m.id}`}
                  autoFocus={!listen}
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder={
                    listen
                      ? "Tulis yang kamu dengar"
                      : fill
                        ? "Ketik isiannya"
                        : "Tulis versi yang benar"
                  }
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                />
                {/* A spoken answer is a whole sentence, not a gap. */}
                {rec.supported && !listen && !fill && (
                  <IconButton
                    aria-label={
                      busy
                        ? "Menuliskan suaramu…"
                        : recording
                          ? "Berhenti merekam"
                          : "Jawab dengan suara"
                    }
                    disabled={busy || arming || stopping}
                    onClick={() => {
                      setSttError(null);
                      if (recording) {
                        setStopAsked(true);
                        tailTimer.current = window.setTimeout(stop, TAIL_MS);
                      } else {
                        setAsked(true);
                        void rec.start();
                      }
                    }}
                    className={classNames(
                      "h-11 w-11 shrink-0 max-md:size-13! flat:border flat:border-line!",
                      recording && "border-bad-line! bg-bad-bg! text-bad!",
                    )}
                  >
                    {busy || arming ? (
                      <LuLoaderCircle
                        aria-hidden
                        size={20}
                        className="animate-spin"
                      />
                    ) : recording ? (
                      <LuSquare aria-hidden size={18} />
                    ) : (
                      <LuMic aria-hidden size={20} />
                    )}
                  </IconButton>
                )}
                <ActionBar>
                  <Button
                    type="submit"
                    variant="green"
                    disabled={!typed.trim() || busy || recording || arming}
                    className="shrink-0 max-md:min-h-13 max-md:rounded-lg max-md:text-base max-md:font-extrabold"
                  >
                    Cek
                  </Button>
                </ActionBar>
              </div>
              {arming && (
                <span
                  role="status"
                  className="text-[13px] font-medium text-ink-2"
                >
                  Menyiapkan mikrofon… tunggu tanda merah.
                </span>
              )}
              {recording && (
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-bad"
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 animate-pulse rounded-full bg-bad"
                  />
                  {stopping
                    ? "Menyelesaikan rekaman…"
                    : `Bicara sekarang · ${seconds} detik. Tekan lagi untuk berhenti.`}
                </span>
              )}
              {micNote && (
                <span
                  role="status"
                  className="text-[13px] font-semibold text-ink-2"
                >
                  {micNote}
                </span>
              )}
            </form>
          )}
        </>
      )}

      {ruleOpen && <RuleSheet m={m} onClose={() => setRuleOpen(false)} />}
    </Card>
  );
};

export default MistakeReviewCard;
