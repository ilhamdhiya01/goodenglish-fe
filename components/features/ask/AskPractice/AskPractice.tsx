"use client";

import classNames from "classnames";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

import Jalak from "@/components/brand/Jalak";
import { markWrong } from "@/components/features/review/MistakeReviewCard/MistakeReviewCard";
import AnswerOption, {
  type AnswerState,
} from "@/components/shared/patterns/answer-option/AnswerOption";
import Correction from "@/components/shared/patterns/correction";
import WordTile from "@/components/shared/patterns/word-tile";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import Input from "@/components/ui/input";
import Pill from "@/components/ui/pill";
import ProgressBar from "@/components/ui/progress-bar";
import SectionLabel from "@/components/ui/section-label";
import SpeakButton from "@/components/ui/speak-button";
import TextButton from "@/components/ui/text-button";
import { PRACTICE_CATEGORY } from "@/const/mistake-categories.constant";
import { topikDariSet } from "@/const/rencana.config";
import { ASK_GEN } from "@/lib/content";
import {
  mistakeForm,
  noCue,
  practiceBegun,
  type PracticeGen,
} from "@/lib/helpers/bank-practice.helper";
import { laporAktivitas } from "@/lib/rencana/lapor";
import type {
  AskQ,
  PracticeSession,
  PracticeStage,
  RetryItem,
} from "@/lib/types/ask-practice.types";
import type { LevelId } from "@/lib/types/session.types";
import { useActivityStore } from "@/stores/useActivityStore";
import { useAskPracticeStore } from "@/stores/useAskPracticeStore";
import { confirmDialog } from "@/stores/useConfirmStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { addMistake } from "@/stores/useMistakeStore";
import { usePlanStore } from "@/stores/usePlanStore";
import { usePracticeSessionStore } from "@/stores/usePracticeSessionStore";

const ASK_STAGES: [PracticeStage, string, string][] = [
  [
    "mc",
    "1 · Pilihan ganda",
    "Tahap 1. Pilih pertanyaan yang benar; opsi salahnya adalah jebakan khas rumus ini. Lanjut ke tahap 2 saat akurasi ≥ 80%.",
  ],
  [
    "order",
    "2 · Susun kata",
    "Tahap 2. Klik kata satu per satu untuk menyusun pertanyaannya. Ini melatih urutan kata, inti dari 4 rumus.",
  ],
  [
    "type",
    "3 · Ketik sendiri",
    "Tahap 3. Ketik pertanyaannya sendiri. Huruf besar, tanda tanya, dan kontraksi tidak dihitung salah.",
  ],
];

interface Props {
  rule: string;
  ruleNo: string;
  /** Sumber soal; default generator Bertanya. */
  gen?: PracticeGen | null;
  /** Judul di atas latihan. */
  title?: string;
  /** Label & keterangan tiap tahap. */
  stages?: [PracticeStage, string, string][];
  placeholder?: string;
  /** "Buku kesalahanku" category of wrong answers here. */
  mistakeCategory?: string;
  /** On a phone screen of its own, opened by tapping a set (BankPractice):
   * the set starts at once, the buttons go to the bar at the bottom, and
   * Tutup / reset leave the screen (`setPlaying(false)`). */
  bar?: { setPlaying: (on: boolean) => void };
}

/** A fresh set of 20 for one stage. Call it from click handlers only (Mulai,
 * Generate, a stage, a set on the phone), never while rendering: the seed is
 * the clock, so each call gives new questions. */
export const newPracticeSession = (
  G: PracticeGen,
  rule: string,
  stage: PracticeStage,
  done: Record<string, 1>,
): PracticeSession => ({
  stage,
  qs: G.make(rule, 20, Date.now() % 2147483647, done) as AskQ[],
  i: 0,
  picked: null,
  ok: false,
  typed: "",
  built: [],
  score: 0,
  finished: false,
});

// Phones in the bar: the big main button.
const BIG =
  "max-md:min-h-13 max-md:w-full max-md:rounded-lg max-md:text-base max-md:font-extrabold";

/** "Terakhir salah · akan muncul lagi" after one answer: a wrong answer is
 * (re)added last with what was answered and why; a right one takes the
 * question off, since it won't come back. */
export const nextRetry = (
  list: RetryItem[],
  q: Pick<RetryItem, "prompt" | "hint" | "ans">,
  wrong: { given: string; why: string } | null,
): RetryItem[] => {
  const rest = list.filter((x) => x.ans !== q.ans);
  if (!wrong) return rest;
  return [
    ...rest,
    {
      prompt: q.prompt,
      hint: q.hint,
      ans: q.ans,
      why: wrong.why,
      given: wrong.given,
    },
  ].slice(-30);
};

/** One "Terakhir salah" card: ✕ the learner's sentence (wrong words in red),
 * ✓ the key, and why. Entries from before answers were kept show the
 * question instead of the ✕ line. */
export const RetryCard = ({ x }: { x: RetryItem }) => (
  <div className="flex flex-col gap-1.5 rounded-lg border-2 border-bad-line bg-bad-bg px-3.5 py-3">
    {!x.given && (
      <span className="text-[13px] text-ink-2">{noCue(x.prompt)}</span>
    )}
    <Correction
      wrong={
        x.given
          ? markWrong(x.given, x.ans).map((p, i) =>
              p.bad ? (
                <b key={i} className="font-semibold text-bad">
                  {p.t}
                </b>
              ) : (
                <React.Fragment key={i}>{p.t}</React.Fragment>
              ),
            )
          : undefined
      }
      right={x.ans}
      speak={x.ans}
      why={x.why || undefined}
    />
  </div>
);

/** A set in progress is about to be replaced by a new one: ask first. */
const replaceOk = async (P: PracticeSession | null) =>
  !(P && !P.finished && (P.i > 0 || P.picked !== null)) ||
  confirmDialog({
    title: "Ganti tahap?",
    message: `Set yang sedang berjalan (soal ${P.i + 1} dari ${P.qs.length}) diganti dengan 20 soal baru.`,
    confirmLabel: "Ganti tahap",
  });

// Latihan per rumus/set: 20 soal per set, tiga tahap (pilihan ganda → susun kata → ketik).
// Dipakai tab Bertanya (generator otomatis) dan sub-tab lain dengan bank soal (lib/bank-practice).
// Statistik per rumus/set di ask-practice store.
const AskPractice = React.memo(
  ({
    rule,
    ruleNo,
    gen,
    title = "Soal dibuat otomatis, 20 per set, tidak mengulang yang sudah kamu jawab benar",
    stages: STAGES = ASK_STAGES,
    placeholder = "Ketik pertanyaannya, lalu Enter…",
    mistakeCategory = PRACTICE_CATEGORY.ask,
    bar,
  }: Props) => {
    const inBar = (n: React.ReactNode) =>
      bar ? <ActionBar>{n}</ActionBar> : n;
    const level = useLevelStore((s) => s.level);
    const G: PracticeGen | null = gen === undefined ? ASK_GEN : gen;
    const stats = useAskPracticeStore((s) => s.stats);
    const updateRule = useAskPracticeStore((s) => s.updateRule);
    const resetRule = useAskPracticeStore((s) => s.resetRule);
    const bumpTally = usePlanStore((s) => s.bumpTally);

    // Sesi berjalan disimpan per rumus/set di store (localStorage), jadi tidak hilang saat pindah tab,
    // pindah set, atau refresh. Hanya start(), Tutup, dan reset yang mengganti / menghapusnya.
    const session = usePracticeSessionStore((s) => s.sessions[rule]);
    const setSession = usePracticeSessionStore((s) => s.setSession);
    const stage: PracticeStage = session?.stage ?? "mc";
    const P: PracticeSession | null = session?.P ?? null;
    const setP = (p: PracticeSession | null) => setSession(rule, stage, p);
    // Susun kata: id kartu yang sedang ditandai untuk diganti (klik kata di kotak jawaban).
    const [sel, setSel] = useState<number | null>(null);
    const begun = practiceBegun(P);
    const finished = !!P?.finished;
    const R = stats[rule] || { done: {}, seen: 0, right: 0, wrong: 0 };
    const acc = R.seen ? Math.round((R.right / R.seen) * 100) : 0;
    // Accuracy of the stage on screen (counted since this was added).
    const st = R.byStage?.[stage];
    const stageAcc = st?.seen ? Math.round((st.right / st.seen) * 100) : null;

    // "?latihan" (a Rencana link): bring the practice into view, once;
    // "?latihan=type" (or mc / order) also opens that stage.
    const params = useSearchParams();
    const latihan = params.get("latihan");
    // "&set=bedo2": only that set's practice takes the link (the page opens
    // it first).
    const linkSet = params.get("set");
    const root = useRef<HTMLDivElement>(null);
    useEffect(() => {
      if (latihan === null || !G || (linkSet && linkSet !== rule)) return;
      const want = STAGES.find((s) => s[0] === latihan)?.[0];
      void (async () => {
        if (want && (want !== stage || !P) && (await replaceOk(P)))
          setSession(rule, want, newPracticeSession(G, rule, want, R.done));
        // Not router.replace: that re-renders the page and closes the
        // phone screen the set is open in.
        window.history.replaceState(null, "", location.pathname);
        root.current?.scrollIntoView({ block: "start" });
      })();
      // Once per link: the rest are read as they are now.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [latihan, rule]);

    if (!G) return null;
    const start = (st: PracticeStage) => {
      setSession(rule, st, newPracticeSession(G, rule, st, R.done));
      setSel(null);
    };
    const switchStage = async (st: PracticeStage) => {
      if (await replaceOk(P)) start(st);
    };
    // built: susunan kata yang dinilai (tahap Susun kata, lewat tombol Periksa).
    const answer = (given: string, built?: PracticeSession["built"]) => {
      if (!P || P.picked !== null) return;
      const q = P.qs[P.i];
      const ok =
        P.stage === "mc"
          ? given === q.ans
          : G.check
            ? G.check(given, q, P.stage)
            : G.norm(given) === G.norm(q.ans);
      // The learner's whole sentence and why it's wrong: for "Terakhir
      // salah" here and for Buku kesalahanku.
      const wrong = ok
        ? null
        : {
            given: G.full ? G.full(q, given, P.stage) : given,
            why: G.explain(q, given, P.stage).replace(/^Benar: /, ""),
          };
      updateRule(rule, (cur) => {
        const was = cur.byStage?.[P.stage] ?? { seen: 0, right: 0 };
        const n = {
          ...cur,
          done: { ...cur.done },
          seen: cur.seen + 1,
          byStage: {
            ...cur.byStage,
            [P.stage]: { seen: was.seen + 1, right: was.right + (ok ? 1 : 0) },
          },
        };
        if (ok) {
          n.right++;
          n.done[q.ans.toLowerCase()] = 1;
        } else {
          n.wrong++;
        }
        n.retry = nextRetry(cur.retry || [], q, wrong);
        return n;
      });
      if (wrong) {
        // Buku kesalahanku: the learner's whole sentence vs the key.
        addMistake({
          source: "Grammar",
          wrong: wrong.given,
          correct: q.ans,
          explanation_id: wrong.why,
          category: mistakeCategory,
          level: level as LevelId,
          refId: `${rule}:${q.ans}`,
          form: mistakeForm(G, q, P.stage),
        });
      }
      bumpTally("ask");
      laporAktivitas("jawaban_grammar", {
        data: {
          topik: topikDariSet(rule),
          set: rule,
          tahap: P.stage,
          benar: ok,
        },
      });
      setP({
        ...P,
        built: built || P.built,
        picked: given,
        ok,
        score: P.score + (ok ? 1 : 0),
      });
    };
    const next = () => {
      if (!P) return;
      if (P.i >= P.qs.length - 1) {
        setP({ ...P, finished: true });
        laporAktivitas("latihan_grammar_selesai", {
          skor: P.score,
          total: P.qs.length,
          data: { topik: topikDariSet(rule), set: rule, tahap: P.stage },
        });
        useActivityStore.getState().log("grammar_set", {
          meta: {
            set: rule,
            stage: P.stage,
            score: P.score,
            total: P.qs.length,
          },
        });
      } else setP({ ...P, i: P.i + 1, picked: null, typed: "", built: [] });
      setSel(null);
    };

    const q = P ? P.qs[P.i] : null;
    // Tampilan soal bisa beda per tahap (bank soal: susun kata hanya menampilkan arti Indonesia).
    const shown =
      q && P
        ? G.view
          ? G.view(q, P.stage)
          : { main: q.prompt, sub: q.promptId }
        : null;
    const answered = !!P && P.picked !== null;
    const used = new Set((P?.built || []).map((b) => b.i));
    const selOn = sel !== null && used.has(sel) && !answered;
    // Klik kata yang sudah disusun: tandai; klik lagi untuk batal; klik kata lain saat ada yang ditandai → tukar posisi.
    const pickSlot = (id: number) => {
      if (!P) return;
      if (!selOn || sel === id) return setSel(selOn && sel === id ? null : id);
      const a = P.built.find((x) => x.i === sel)!,
        b = P.built.find((x) => x.i === id)!;
      setP({
        ...P,
        built: P.built.map((x) => (x.i === sel ? b : x.i === id ? a : x)),
      });
      setSel(null);
    };
    const hint = STAGES.find((s) => s[0] === stage)![2];
    const optState = (o: string): AnswerState =>
      !answered
        ? "idle"
        : o === q?.ans
          ? "correct"
          : o === P?.picked
            ? "wrong"
            : "dimmed";

    return (
      <div
        ref={root}
        className={classNames(
          "flex scroll-mt-28 flex-col gap-4 border-t-2 border-line pt-5",
          bar && "max-md:border-0 max-md:pt-0",
        )}
      >
        <div
          className={classNames(
            "flex flex-wrap items-start justify-between gap-3",
            // Phone screen: the set's numbers and reset show with the result.
            bar && (finished ? "max-md:order-1" : "max-md:hidden"),
          )}
        >
          <div
            className={classNames(
              "flex flex-col gap-1",
              bar && "max-md:hidden",
            )}
          >
            <SectionLabel tone="green">
              Latihan tanpa batas · {ruleNo}
            </SectionLabel>
            <span className="text-base leading-[22px] font-semibold text-ink">
              {title}
            </span>
          </div>
          {R.seen > 0 && (
            <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1 text-[13px] font-semibold text-ink-2">
              <span>
                dijawab <b className="text-ink">{R.seen}</b>
              </span>
              <span>
                akurasi <b className="text-ink">{acc}%</b>
              </span>
              {stageAcc !== null && (
                <span>
                  akurasi tahap ini <b className="text-ink">{stageAcc}%</b>
                </span>
              )}
              <span>
                dikuasai{" "}
                <b className="text-ink">{Object.keys(R.done).length}</b>
              </span>
              <TextButton
                onClick={() =>
                  void confirmDialog({
                    title: "Reset latihan rumus ini?",
                    message: "Progres latihan rumus ini akan dihapus.",
                    confirmLabel: "Reset",
                    tone: "danger",
                  }).then((ok) => {
                    if (!ok) return;
                    resetRule(rule);
                    setP(null);
                    bar?.setPlaying(false);
                  })
                }
              >
                reset
              </TextButton>
            </div>
          )}
        </div>

        {/* Phones: the stages as pill tabs on a grey track; "1 · " stays
            for screen readers. */}
        <div
          className={classNames(
            "flex flex-wrap gap-2 max-md:grid max-md:grid-cols-3 max-md:gap-1 max-md:rounded-lg max-md:bg-sunken max-md:p-1",
            bar && finished && "max-md:hidden",
          )}
        >
          {STAGES.map(([id, label, desc]) => {
            const [no, name] = label.split(/ · (.*)/);
            return (
              <Pill
                key={id}
                on={stage === id}
                title={desc}
                // Phone screen: the tab already open does nothing (wider, it
                // starts a new set, as before).
                onClick={() => (!bar || id !== stage) && void switchStage(id)}
                className={classNames(
                  "max-md:min-h-11 max-md:justify-center max-md:rounded-[10px] max-md:border-0! max-md:px-1! max-md:text-sm max-md:whitespace-nowrap",
                  stage === id
                    ? "max-md:bg-surface max-md:font-extrabold max-md:text-ink max-md:shadow-raised"
                    : "max-md:bg-transparent max-md:font-semibold max-md:text-ink-2",
                )}
              >
                {name ? (
                  <>
                    <span className="max-md:sr-only">{no} · </span>
                    {name}
                  </>
                ) : (
                  label
                )}
              </Pill>
            );
          })}
        </div>
        <span
          className={classNames(
            "text-[14px] leading-[19px] text-ink-2",
            // Phone screen: until the first answer only.
            bar && (begun || finished) && "max-md:hidden",
          )}
        >
          {hint}
        </span>

        {!bar && !P && (
          <Button
            variant="green"
            className="self-start"
            onClick={() => start(stage)}
          >
            Mulai 20 soal
          </Button>
        )}
        {P && !P.finished && q && (
          <div
            className={classNames(
              "flex flex-col gap-4 rounded-xl border-2 border-line bg-sunken px-5 py-4.5",
              bar && "max-md:border-0 max-md:bg-transparent max-md:p-0",
            )}
          >
            <ProgressBar
              pct={(P.i / P.qs.length) * 100}
              name={`Soal ${P.i + 1} dari ${P.qs.length}`}
              className="md:hidden"
            />
            {/* Phone screen: "Soal 1 / 20" is in its header (BankPractice). */}
            {!bar && (
              <div className="flex flex-wrap justify-between gap-2.5 text-[13px] font-semibold text-ink-2">
                <span>
                  Soal {P.i + 1} / {P.qs.length}
                </span>
                <span>benar {P.score}</span>
              </div>
            )}
            <div className="flex flex-col gap-1.5">
              <span className="text-[14px] font-semibold text-ink-2 max-md:text-[13px] max-md:font-extrabold">
                {q.hint}
              </span>
              <span className="text-[22px] leading-[30px] font-semibold text-ink max-md:text-xl max-md:leading-[26px] max-md:font-extrabold">
                {shown?.main}
              </span>
              {!!shown?.sub && (
                <span className="text-[14px] text-ink-2">{shown.sub}</span>
              )}
            </div>

            {P.stage === "mc" && (
              <div className="grid gap-2 md:grid-cols-2">
                {q.opts.map((o, k) => (
                  <AnswerOption
                    key={o}
                    letter={"ABCDEFGH"[k]}
                    data-testid="practice-option"
                    disabled={answered}
                    state={optState(o)}
                    note={q.explain?.[o]}
                    onClick={() => answer(o)}
                  >
                    {o}
                  </AnswerOption>
                ))}
              </div>
            )}

            {P.stage === "order" && (
              <>
                {/* Kata di garis jawaban diklik → ditandai; kartu di bawah lalu menggantikannya di posisi yang sama.
                  Klik kata lain (di garis atau kartu yang sudah dipakai) saat ada yang ditandai → keduanya bertukar posisi. */}
                <div className="flex min-h-[52px] flex-wrap items-end justify-between gap-2.5 border-b-[3px] border-ink pb-2">
                  <span className="flex min-h-7 flex-wrap items-baseline gap-x-1.5 gap-y-1 text-[19px] font-semibold text-ink">
                    {P.built.map((b) =>
                      answered ? (
                        <span key={b.i}>{b.t}</span>
                      ) : (
                        <button
                          type="button"
                          key={b.i}
                          title="Klik untuk mengganti kata ini"
                          onClick={() => pickSlot(b.i)}
                          className={classNames(
                            "cursor-pointer rounded-md px-1 focus-ring",
                            sel === b.i
                              ? "bg-accent text-on-accent"
                              : "hover:bg-accent-tint",
                          )}
                        >
                          {b.t}
                        </button>
                      ),
                    )}
                  </span>
                  {P.built.length > 0 && !answered && (
                    <span className="shrink-0 text-xs font-semibold text-ink-2">
                      {selOn
                        ? "pilih kata pengganti di bawah · klik lagi untuk batal"
                        : "klik kata untuk menggantinya"}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {q.shuffled.map((tk) => {
                    const u = used.has(tk.i);
                    return (
                      <WordTile
                        key={tk.i}
                        data-testid="practice-token"
                        used={u && sel !== tk.i}
                        selected={u && sel === tk.i}
                        onClick={() => {
                          if (answered) return;
                          // Kartu yang sudah dipakai = kata yang sudah ada di garis: perlakukan sama seperti mengklik kata itu.
                          if (u) return pickSlot(tk.i);
                          if (selOn) {
                            setP({
                              ...P,
                              built: P.built.map((x) => (x.i === sel ? tk : x)),
                            });
                            return setSel(null);
                          }
                          // Not checked yet: the learner presses Periksa,
                          // so a stray tap on the last tile can't submit.
                          setP({ ...P, built: [...P.built, tk] });
                        }}
                      >
                        {tk.t}
                      </WordTile>
                    );
                  })}
                </div>
                {!answered && (
                  <div className="flex flex-wrap items-center gap-4">
                    {inBar(
                      <Button
                        variant="green"
                        disabled={P.built.length < q.tokens.length}
                        onClick={() =>
                          answer(P.built.map((b) => b.t).join(" "), P.built)
                        }
                        className={BIG}
                      >
                        Periksa
                      </Button>,
                    )}
                    {P.built.length > 0 && (
                      <TextButton
                        onClick={() => {
                          setP({ ...P, built: [] });
                          setSel(null);
                        }}
                      >
                        Susun ulang
                      </TextButton>
                    )}
                    {P.built.length < q.tokens.length && (
                      <span className="text-[13px] font-semibold text-ink-2">
                        Pakai semua kata dulu ({P.built.length}/
                        {q.tokens.length})
                      </span>
                    )}
                  </div>
                )}
              </>
            )}

            {P.stage === "type" && (
              <div className="flex flex-wrap items-center gap-2">
                <Input
                  value={P.typed}
                  onChange={(e) => setP({ ...P, typed: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !answered && P.typed.trim())
                      answer(P.typed);
                  }}
                  aria-label="Jawabanmu"
                  placeholder={placeholder}
                  className="min-w-[240px] flex-1 bg-surface"
                />
                {!answered &&
                  inBar(
                    <Button
                      variant="green"
                      onClick={() => P.typed.trim() && answer(P.typed)}
                      className={BIG}
                    >
                      Periksa
                    </Button>,
                  )}
              </div>
            )}

            {answered && (
              <div
                className={classNames(
                  "flex flex-col gap-2.5 border-t-2 border-dashed border-line pt-3",
                  bar &&
                    "max-md:gap-1.5 max-md:rounded-lg max-md:border-0 max-md:px-3.5 max-md:py-3",
                  bar && (P.ok ? "max-md:bg-ok-bg" : "max-md:bg-bad-bg"),
                )}
              >
                <span
                  role="status"
                  className={classNames(
                    "text-[15px] font-semibold",
                    P.ok ? "text-ok" : "text-bad",
                  )}
                >
                  {P.ok
                    ? "Benar."
                    : "Kurang tepat. Soal ini akan muncul lagi di set berikutnya."}
                </span>
                {!P.ok && P.stage !== "mc" && (
                  <span className="rounded-lg bg-bad-bg px-3 py-2.5 text-[14px] leading-[19px] text-ink">
                    <b className="font-semibold">Jawabanmu:</b> {P.picked} —{" "}
                    {G.explain(q, P.picked || "", P.stage)}
                  </span>
                )}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xl leading-[26px] font-semibold text-ink">
                    {q.ans}
                  </span>
                  {!!q.ansId && (
                    <span className="text-[14px] text-ink-2">{q.ansId}</span>
                  )}
                  <SpeakButton text={q.ans} />
                </div>
                <span className="text-[14px] leading-[19px] text-ink-2">
                  {q.why}
                </span>
                {inBar(
                  <Button
                    variant="green"
                    className={classNames("self-end", BIG)}
                    onClick={next}
                  >
                    {P.i >= P.qs.length - 1 ? "Lihat hasil" : "Soal berikutnya"}
                  </Button>,
                )}
              </div>
            )}
          </div>
        )}

        {P && P.finished && (
          <Card
            tone="done"
            pad="lg"
            plain={!!bar}
            className={classNames(
              "gap-3",
              bar && "max-md:items-center max-md:text-center",
            )}
          >
            <Jalak
              mood={P.score / P.qs.length >= 0.8 ? "senang" : "biasa"}
              size={96}
              className={classNames(bar && "max-md:hidden")}
            />
            <span className="text-[44px] leading-12 font-bold tracking-[-0.02em] text-ink">
              {P.score} / {P.qs.length}{" "}
              <span className="text-base font-semibold text-ink-2">
                · {Math.round((P.score / P.qs.length) * 100)}%
              </span>
            </span>
            <span className="text-[15px] leading-[22px] text-ink-2">
              {P.score >= 16
                ? "Bagus. Kamu siap ke tahap berikutnya atau rumus berikutnya."
                : P.score >= 12
                  ? "Cukup baik. Generate set baru dan coba lagi; soal yang salah akan muncul lagi."
                  : "Belum stabil. Baca ulang langkah-langkahnya, lalu generate set baru."}
            </span>
            {inBar(
              <div className="mt-1 flex flex-wrap gap-2.5 max-md:mt-0 max-md:grid max-md:grid-cols-2 max-md:gap-2">
                <Button
                  variant="green"
                  onClick={() => start(P.stage)}
                  className="max-md:min-h-13 max-md:rounded-lg max-md:font-extrabold"
                >
                  Generate 20 soal baru
                </Button>
                <Button
                  onClick={() => {
                    setP(null);
                    bar?.setPlaying(false);
                  }}
                  className="max-md:order-first max-md:min-h-13 max-md:rounded-lg"
                >
                  Tutup
                </Button>
              </div>,
            )}
          </Card>
        )}

        {/* Phone screen: with the result only. */}
        {!!R.retry?.length && (!bar || finished) && (
          <div className="flex flex-col gap-2 max-md:order-2">
            <SectionLabel tone="red">
              Terakhir salah · akan muncul lagi
            </SectionLabel>
            <div className="grid gap-2 md:grid-cols-2">
              {R.retry
                .slice(-6)
                .reverse()
                .map((x) => (
                  <RetryCard key={x.ans} x={x} />
                ))}
            </div>
          </div>
        )}
      </div>
    );
  },
);

AskPractice.displayName = "AskPractice";

export default AskPractice;
