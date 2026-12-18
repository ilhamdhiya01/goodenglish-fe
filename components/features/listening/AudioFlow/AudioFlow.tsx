"use client";

import classNames from "classnames";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import ActionBar from "@/components/ui/action-bar";
import {
  DIKTE_PASS,
  dikteNote,
  findGaps,
  gapRight,
  messageName,
  pickDikteLine,
  SLOW,
  speakerOf,
  STEP_NAME,
  type StepId,
  stepsOf,
} from "@/lib/helpers/audio-flow.helper";
import {
  checkDictation,
  type DictationCheck,
  explainMarks,
} from "@/lib/helpers/dictation.helper";
import {
  preparingText,
  speak,
  speakAll,
  speakingText,
  stopSpeaking,
  subscribeSpeaking,
} from "@/lib/helpers/speech.helper";
import { useShellData } from "@/lib/hooks/useShellData";
import type { ListeningItem } from "@/lib/types/listening.types";
import type { LevelId } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";
import { confirmDialog } from "@/stores/useConfirmStore";
import { useListeningStore } from "@/stores/useListeningStore";
import { addMistake } from "@/stores/useMistakeStore";
import { useTtsStore } from "@/stores/useTtsStore";

import VoiceFace from "../VoiceFace";
import VoiceBubble from "./VoiceBubble";

// One screen of the flow: a question (0 gist, 1–2 details), a gap, the
// dictation or the result.
type Screen =
  | { step: "isi" | "detail"; q: number }
  | { step: "kata"; g: number }
  | { step: "dikte" }
  | { step: "hasil" };

const CARD =
  "flex flex-col gap-2.5 rounded-[12px] border border-line bg-surface p-3.5";
const FIELD =
  "min-h-[46px] w-full rounded-[8px] border border-control bg-surface px-3 py-2 text-base text-ink focus-ring";
const LINK_BTN =
  "min-h-11 shrink-0 cursor-pointer px-1 text-sm font-bold text-link focus-ring";

const Tri = ({ className }: { className: string }) => (
  <svg aria-hidden width="14" height="14" viewBox="0 0 16 16">
    <path d="M4 2.5v11l9-5.5z" className={className} />
  </svg>
);

const Feedback = ({ ok, children }: { ok: boolean; children: string }) => (
  <div
    role="status"
    className={classNames(
      "flex items-start gap-2 rounded-[10px] px-3 py-2.5",
      ok ? "bg-ok-bg" : "bg-bad-bg",
    )}
  >
    <span
      aria-hidden
      className={classNames(
        "shrink-0 text-[15px] font-extrabold",
        ok ? "text-ok" : "text-bad",
      )}
    >
      {ok ? "✓" : "✗"}
    </span>
    <span className="text-sm leading-[1.45] text-ink">{children}</span>
  </div>
);

const fresh = () => ({
  at: 0,
  answers: [-1, -1, -1],
  gapIn: [
    ["", ""],
    ["", ""],
  ] as [string, string][],
  gapChecked: [false, false],
  typed: "",
  check: null as DictationCheck | null,
  /** Saved at "Periksa": this audio's first dictation (counts). */
  first: true,
});

// "Menyimak": one audio in steps (mock "Menyimak satu audio"). All messages
// play on opening; the text stays closed and opens as the learner works.
// Phones: header on top (the app bars hide), messages in the page, the task
// panel and main button pinned at the bottom (ActionBar). From 1100px:
// messages on the left, the panel on the right. Same parts everywhere.
const AudioFlow = ({ item }: { item: ListeningItem }) => {
  const router = useRouter();
  const { level, week } = useShellData();
  const userSpeed = useTtsStore((s) => s.speed);
  const finishAudio = useListeningStore((s) => s.finishAudio);
  const nowText = useSyncExternalStore(
    subscribeSpeaking,
    speakingText,
    () => null,
  );

  const lines = item.lines;
  const gaps = useMemo(() => findGaps(lines), [lines]);
  const dikteAt = useMemo(
    () =>
      pickDikteLine(
        lines,
        gaps.map((g) => g.line),
      ),
    [lines, gaps],
  );
  const steps = stepsOf(gaps.length);
  const screens = useMemo<Screen[]>(
    () => [
      { step: "isi", q: 0 },
      ...item.questions.slice(1, 3).map((_, i) => ({
        step: "detail" as const,
        q: i + 1,
      })),
      ...gaps.map((_, g) => ({ step: "kata" as const, g })),
      { step: "dikte" },
      { step: "hasil" },
    ],
    [item.questions, gaps],
  );
  const speakers = useMemo(
    () => ({
      A: speakerOf(item, "A"),
      B: speakerOf(item, "B"),
    }),
    [item],
  );

  const [s, setS] = useState(fresh);
  const [run, setRun] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const started = useRef(false);

  const screen = screens[s.at];
  const stepAt = steps.indexOf(screen.step);
  const done = screen.step === "hasil";
  const cur =
    nowText === null ? -1 : lines.findIndex((l) => l.text === nowText);

  const lineOpts = (i: number, slow = false) => ({
    text: lines[i].text,
    voice: speakers[lines[i].speaker].voice,
    speed: slow ? SLOW : userSpeed,
  });
  const playAll = () => {
    stopSpeaking();
    void speakAll(lines.map((_, i) => lineOpts(i)));
  };
  const playLine = (i: number, slow = false) => {
    const o = lineOpts(i, slow);
    speak(o.text, o);
  };

  // Every message plays on opening (and on "Ulangi dari awal"). A browser
  // that blocks sound without a tap: nothing plays, so a hint asks for one.
  // Still preparing (the voice model loading): wait for it.
  useEffect(() => {
    started.current = false;
    const off = subscribeSpeaking(() => {
      if (speakingText() !== null) started.current = true;
    });
    playAll();
    let t: ReturnType<typeof setTimeout>;
    const check = () => {
      if (started.current) return;
      if (preparingText() !== null) t = setTimeout(check, 2500);
      else setBlocked(true);
    };
    t = setTimeout(check, 2500);
    return () => {
      off();
      clearTimeout(t);
      stopSpeaking();
    };
    // Once per run; the lines of an item don't change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);
  // A tap is the permission the browser waited for.
  const tapAll = () => {
    setBlocked(false);
    playAll();
  };
  const tapLine = (i: number, slow = false) => {
    setBlocked(false);
    playLine(i, slow);
  };

  const hit = s.check?.correct ?? 0;
  const total = s.check?.total ?? 0;
  const pct = s.check?.score ?? 0;
  const lulus = !!total && hit / total >= DIKTE_PASS;
  const paham = item.questions.filter(
    (q, i) => s.answers[i] === q.answerIndex,
  ).length;
  const gapOk = gaps.map((g, k) => gapRight(g, ...s.gapIn[k]));

  const focus =
    screen.step === "kata"
      ? gaps[screen.g].line
      : screen.step === "dikte"
        ? dikteAt
        : -1;
  const gapNow = screen.step === "kata" ? screen.g : -1;
  const isOpen = (i: number) =>
    done ||
    gaps.some(
      (g, k) =>
        g.line === i &&
        (screen.step === "dikte" ||
          k < gapNow ||
          (k === gapNow && s.gapChecked[k])),
    ) ||
    (i === dikteAt && !!s.check);
  // Phones, while a message is worked on: it and its neighbours only.
  const from = Math.max(0, Math.min(lines.length - 3, focus - 1));

  const next = () => {
    if (screen.step === "isi" || screen.step === "detail") {
      // Leaving the questions stops the voice; the next steps play one
      // message at a time.
      if (screens[s.at + 1].step !== "detail") stopSpeaking();
      setS({ ...s, at: s.at + 1 });
    } else if (screen.step === "kata") {
      const g = screen.g;
      if (!s.gapChecked[g]) {
        setS({
          ...s,
          gapChecked: s.gapChecked.map((c, k) => c || k === g),
        });
      } else setS({ ...s, at: s.at + 1 });
    } else if (screen.step === "dikte") {
      if (!s.check) {
        const check = checkDictation(lines[dikteAt].text, s.typed);
        if (check.score < 100)
          addMistake({
            source: "Dikte",
            wrong: s.typed.trim(),
            correct: lines[dikteAt].text,
            explanation_id: explainMarks(check.marks),
            category: "menyimak",
            level: level as LevelId,
          });
        // Saved now, not on the result screen: the answer is already shown,
        // so leaving here must not make the next try a "first" one.
        const first = finishAudio({
          itemId: item.id,
          level,
          week,
          dikte: { score: check.correct, total: check.total },
          paham: { score: paham, total: item.questions.length },
        });
        setS({ ...s, check, first });
      } else setS({ ...s, at: s.at + 1 });
    }
  };
  let nextLabel = "Lanjut";
  let nextOff = false;
  if (screen.step === "isi" || screen.step === "detail")
    nextOff = s.answers[screen.q] < 0;
  if (screen.step === "kata") {
    const [a, b] = s.gapIn[screen.g];
    nextLabel = s.gapChecked[screen.g] ? "Lanjut" : "Periksa";
    nextOff = !a.trim() || !b.trim();
  }
  if (screen.step === "dikte") {
    nextLabel = s.check ? "Lihat hasil" : "Periksa";
    nextOff = !s.typed.trim();
  }

  const exit = async () => {
    if (
      !s.check &&
      !(await confirmDialog({
        title: "Keluar dari latihan?",
        message: "Progres audio ini akan hilang dan tidak tersimpan.",
        confirmLabel: "Keluar",
        tone: "primary",
      }))
    )
      return;
    stopSpeaking();
    router.push(ROUTES.LISTENING);
  };
  const restart = () => {
    setS(fresh());
    setRun((r) => r + 1);
  };

  const target = focus >= 0 ? focus : 0;
  const targetName = messageName(
    item,
    target,
    speakers[lines[target].speaker].name,
  );
  const TargetPlayer = (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => tapLine(target)}
        aria-label={`Putar ${targetName}`}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-accent focus-ring"
      >
        <Tri className="fill-on-accent" />
      </button>
      <span className="min-w-0 flex-1 text-[15px] font-bold text-ink">
        {targetName}
      </span>
      <button
        type="button"
        onClick={() => tapLine(target, true)}
        className={LINK_BTN}
      >
        Pelan
      </button>
    </div>
  );

  const qi = screen.step === "isi" || screen.step === "detail" ? screen.q : -1;
  const question = qi >= 0 ? item.questions[qi] : null;
  const picked = qi >= 0 ? s.answers[qi] : -1;
  const panel = question ? (
    <div className={CARD}>
      {screen.step === "detail" && (
        <span className="self-start rounded-[6px] bg-sunken px-2 py-0.5 text-xs font-bold text-ink-2">
          Soal {qi} dari {screens.filter((x) => x.step === "detail").length}
        </span>
      )}
      <h2 className="m-0 text-base font-bold text-ink">{question.question}</h2>
      <div className="flex flex-col gap-1.5">
        {question.options.map((o, oi) => {
          const answered = picked >= 0;
          const right = answered && oi === question.answerIndex;
          const wrong = answered && oi === picked && !right;
          return (
            <button
              key={oi}
              type="button"
              aria-pressed={oi === picked}
              disabled={answered}
              onClick={() =>
                setS({
                  ...s,
                  answers: s.answers.map((a, i) => (i === qi ? oi : a)),
                })
              }
              className={classNames(
                "flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-[10px] border px-3 py-2 text-left text-[15px] font-semibold text-ink focus-ring disabled:cursor-default",
                right
                  ? "border-ok-line bg-ok-bg"
                  : wrong
                    ? "border-bad-line bg-bad-bg"
                    : "border-line bg-surface",
              )}
            >
              <span
                aria-hidden
                className={classNames(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border-2 text-xs font-extrabold text-on-accent",
                  right
                    ? "border-ok bg-ok"
                    : wrong
                      ? "border-bad bg-bad"
                      : "border-control",
                )}
              >
                {right ? "✓" : wrong ? "✗" : ""}
              </span>
              <span>{o}</span>
              {(right || wrong) && (
                <span className="sr-only">
                  {right ? " (benar)" : " (salah)"}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {picked >= 0 && (
        <Feedback ok={picked === question.answerIndex}>
          {`${picked === question.answerIndex ? "Benar." : "Belum tepat."} ${question.explanationId}`}
        </Feedback>
      )}
    </div>
  ) : screen.step === "kata" ? (
    (() => {
      const g = gaps[screen.g];
      const [a, b] = s.gapIn[screen.g];
      const setIn = (k: 0 | 1, v: string) =>
        setS({
          ...s,
          gapIn: s.gapIn.map((p, i) =>
            i === screen.g ? (k ? [p[0], v] : [v, p[1]]) : p,
          ) as [string, string][],
        });
      const checked = s.gapChecked[screen.g];
      return (
        <div className={CARD}>
          {TargetPlayer}
          <p className="m-0 text-[13px] leading-[1.45] text-ink-2">
            Dua kata ini diucapkan seperti satu kata. Putar sesering yang kamu
            mau.
          </p>
          <p className="m-0 text-[17px] leading-[1.6] font-semibold text-ink">
            {g.pre} <span className="text-accent-edge">____ ____</span> {g.post}
          </p>
          <div className="grid max-w-[280px] grid-cols-2 gap-2">
            {(["Kata pertama", "Kata kedua"] as const).map((label, k) => (
              <input
                key={label}
                aria-label={label}
                placeholder={`Kata ${k + 1}`}
                value={k ? b : a}
                readOnly={checked}
                onChange={(e) => setIn(k as 0 | 1, e.target.value)}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                className={classNames(FIELD, "text-center")}
              />
            ))}
          </div>
          {checked && (
            <Feedback ok={gapOk[screen.g]}>
              {`${gapOk[screen.g] ? "Benar:" : "Jawabannya:"} "${g.shown}". ${g.why}`}
            </Feedback>
          )}
        </div>
      );
    })()
  ) : screen.step === "dikte" ? (
    <div className={CARD}>
      {TargetPlayer}
      <label htmlFor="dikte" className="text-[13px] text-ink-2">
        Tulis yang kamu dengar.
      </label>
      <input
        id="dikte"
        value={s.typed}
        readOnly={!!s.check}
        onChange={(e) => setS({ ...s, typed: e.target.value })}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        className={FIELD}
      />
      {s.check && (
        <div role="status" className="flex flex-col gap-2">
          <span
            className={classNames(
              "text-[15px] font-bold",
              lulus ? "text-ok" : "text-warn",
            )}
          >
            {lulus && "✓ "}
            {hit} dari {total} kata benar ({pct}%)
          </span>
          <span className="flex flex-wrap gap-[5px]">
            {s.check.marks
              .filter((m) => m.kind !== "extra")
              .map((m, i) => {
                const ok = m.kind === "correct";
                const w =
                  m.kind === "correct"
                    ? m.word
                    : "expected" in m
                      ? m.expected
                      : "";
                return (
                  <span
                    key={i}
                    className={classNames(
                      "rounded-[6px] px-[7px] py-0.5 text-sm font-semibold",
                      ok ? "bg-ok-bg text-ok" : "bg-bad-bg text-bad",
                    )}
                  >
                    <span aria-hidden>{ok ? "✓" : "✗"} </span>
                    <span className="sr-only">
                      {ok ? "benar: " : "salah: "}
                    </span>
                    {w}
                  </span>
                );
              })}
          </span>
          {dikteNote(lines[dikteAt].text) && (
            <span className="text-[13px] leading-[1.45] text-ink-2">
              {dikteNote(lines[dikteAt].text)}
            </span>
          )}
        </div>
      )}
    </div>
  ) : null;

  const tags: Record<number, { text: string; ok: boolean }> = {};
  gaps.forEach((g, k) => {
    tags[g.line] = {
      text: `${gapOk[k] ? "✓" : "✗"} "${g.shown}" ${gapOk[k] ? "tertangkap" : "terlewat"}`,
      ok: gapOk[k],
    };
  });
  if (dikteAt >= 0)
    tags[dikteAt] = { text: `${lulus ? "✓" : "✗"} Dikte ${pct}%`, ok: lulus };

  const summary = done && (
    <div className="flex flex-col gap-2.5 max-lg:order-first">
      <div className="flex flex-col rounded-[12px] border border-line bg-surface px-3.5 py-1">
        {[
          ["Paham isi", `${paham} / ${item.questions.length}`],
          ...(gaps.length
            ? [
                [
                  "Kata melebur",
                  `${gapOk.filter(Boolean).length} / ${gaps.length}`,
                ],
              ]
            : []),
          ["Dikte", `${pct}%`],
        ].map(([k, v], i, all) => (
          <div
            key={k}
            className={classNames(
              "flex justify-between gap-3 py-2.5 text-[15px] text-ink",
              i < all.length - 1 && "border-b border-line",
            )}
          >
            <span className="font-semibold">{k}</span>
            <span className="font-extrabold">{v}</span>
          </div>
        ))}
      </div>
      <div
        className={classNames(
          "flex items-center gap-2.5 rounded-[12px] px-3.5 py-3",
          !s.first
            ? "bg-sunken text-ink"
            : lulus
              ? "bg-ok-bg text-ok"
              : "bg-warn-bg text-warn",
        )}
      >
        {lulus && s.first && (
          <svg aria-hidden width="20" height="20" viewBox="0 0 20 20">
            <circle cx="10" cy="10" r="10" className="fill-ok" />
            <path
              d="M5.5 10.5l3 3 6-6.5"
              fill="none"
              className="stroke-ok-bg"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        <div className="flex flex-col gap-px">
          <span className="text-[15px] font-bold">
            {!s.first
              ? "Latihan ulang"
              : lulus
                ? "Checkpoint terpenuhi"
                : "Checkpoint belum terpenuhi"}
          </span>
          <span className="text-[13px]">
            {s.first
              ? `Dikte minimal ${DIKTE_PASS * 100}% (skor: ${pct}%).`
              : `Tidak dihitung untuk checkpoint (skor: ${pct}%).`}
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={tapAll}
        className="min-h-[46px] cursor-pointer rounded-[10px] border border-accent bg-surface text-[15px] font-bold text-accent-edge focus-ring"
      >
        Dengar lagi sambil membaca
      </button>
    </div>
  );

  const hint = (blocked || screen.step === "isi" || screen.step === "detail") &&
    !done && (
      <button
        type="button"
        onClick={tapAll}
        className={classNames(
          "flex min-h-12 cursor-pointer items-center gap-2.5 rounded-[10px] px-3 py-2 text-left focus-ring lg:self-start",
          blocked ? "bg-warn-bg text-warn" : "bg-sunken text-ink",
        )}
      >
        <Tri className="fill-accent" />
        <span className="flex flex-col">
          <span className="text-sm font-bold">Putar semua pesan</span>
          <span className="text-xs leading-[1.4]">
            {blocked
              ? "Browser menahan suara otomatis. Ketuk di sini untuk mulai."
              : screen.step === "isi"
                ? "Tidak perlu menangkap semua kata."
                : "Atau ketuk satu pesan untuk mendengarnya lagi."}
          </span>
        </span>
      </button>
    );

  return (
    <div data-audio-flow className="flex flex-col gap-2.5 md:gap-[22px]">
      {/* Phones: a focus screen header (the app's bars hide). */}
      <header
        data-focus-screen
        className="flex flex-col gap-2.5 max-md:sticky max-md:top-0 max-md:z-20 max-md:-mx-5 max-md:-mt-[18px] max-md:bg-paper max-md:px-[18px] max-md:py-2.5 md:gap-3 md:border-b md:border-line md:pb-4"
      >
        <div className="flex items-center gap-2.5 md:gap-4">
          <div className="flex min-w-0 flex-1 flex-col md:gap-0.5">
            <h1 className="m-0 text-base leading-[1.3] font-bold text-ink md:text-[22px]">
              {STEP_NAME[screen.step]}
            </h1>
            <span className="truncate text-xs text-ink-2 md:text-sm">
              {stepAt + 1} dari {steps.length} · {item.title}
            </span>
          </div>
          <button
            type="button"
            onClick={() => void exit()}
            className={LINK_BTN}
          >
            Keluar
          </button>
        </div>
        <div
          role="progressbar"
          aria-label="Langkah"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={stepAt + 1}
          className="grid gap-[5px] md:gap-1.5"
          style={{
            gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
          }}
        >
          {steps.map((st: StepId, i) => (
            <span
              key={st}
              className={classNames(
                "h-1 rounded-[2px]",
                i <= stepAt ? "bg-accent" : "bg-track",
              )}
            />
          ))}
        </div>
      </header>

      <div className="flex flex-col gap-2.5 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(340px,440px)] lg:items-start lg:gap-10">
        <div className="flex min-w-0 flex-col gap-2.5 lg:gap-3.5">
          {hint}
          {!done ? (
            <div className="flex flex-col gap-1.5 lg:gap-2.5">
              {lines.map((l, i) => (
                <VoiceBubble
                  key={i}
                  n={i + 1}
                  speaker={speakers[l.speaker]}
                  text={l.text}
                  open={isOpen(i)}
                  playing={cur === i}
                  focus={focus === i}
                  dim={focus >= 0 && focus !== i}
                  hideOnPhone={focus >= 0 && (i < from || i >= from + 3)}
                  onPlay={() => tapLine(i)}
                />
              ))}
            </div>
          ) : (
            <ol className="m-0 flex list-none flex-col gap-3.5 p-0">
              {lines.map((l, i) => {
                const sp = speakers[l.speaker];
                const tag = tags[i];
                return (
                  <li
                    key={i}
                    className={classNames(
                      "flex items-start gap-2.5 rounded-[10px] p-1.5",
                      cur === i && "bg-accent-wash",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => tapLine(i)}
                      aria-label={`Putar pesan ${i + 1} dari ${sp.name}`}
                      className="flex size-11 shrink-0 cursor-pointer rounded-full focus-ring"
                    >
                      <VoiceFace face={sp.face} className="size-11" />
                    </button>
                    <div className="flex min-w-0 flex-col gap-[3px]">
                      <span className="text-[13px] font-bold text-ink">
                        {sp.name}
                      </span>
                      <span className="text-[15px] leading-[1.45] text-ink">
                        {l.text}
                      </span>
                      {tag && (
                        <span
                          className={classNames(
                            "text-[13px] font-bold",
                            tag.ok ? "text-ok" : "text-bad",
                          )}
                        >
                          {tag.text}
                        </span>
                      )}
                      {l.note && (
                        <span className="self-start rounded-[8px] border border-accent-line bg-accent-wash px-2 py-1 text-[13px] leading-[1.4] text-ink">
                          {l.note}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        <div className="flex flex-col gap-3.5 max-lg:contents lg:sticky lg:top-[calc(var(--shell-top)+16px)]">
          {summary}
          <ActionBar className="max-md:gap-2.5 max-md:bg-paper max-md:px-[18px] max-md:pt-2.5">
            {panel && (
              <div className="flex flex-col gap-2.5 max-md:max-h-[48dvh] max-md:overflow-y-auto">
                {panel}
              </div>
            )}
            {!done ? (
              <button
                type="button"
                onClick={next}
                disabled={nextOff}
                className="min-h-12 w-full cursor-pointer rounded-[10px] bg-accent text-base font-bold text-on-accent focus-ring disabled:cursor-not-allowed disabled:bg-sunken disabled:text-ink-3"
              >
                {nextLabel}
              </button>
            ) : (
              <div className="flex flex-col gap-1">
                <Link
                  href={ROUTES.LISTENING}
                  className="flex min-h-12 items-center justify-center rounded-[10px] bg-accent text-base font-bold text-on-accent no-underline focus-ring"
                >
                  Selesai
                </Link>
                <button
                  type="button"
                  onClick={restart}
                  className="min-h-11 cursor-pointer text-sm font-semibold text-ink-2 focus-ring"
                >
                  Ulangi dari awal
                </button>
              </div>
            )}
          </ActionBar>
        </div>
      </div>
    </div>
  );
};

export default AudioFlow;
