"use client";

import classNames from "classnames";
import React from "react";
import { LuX } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import AnswerOption from "@/components/shared/patterns/answer-option";
import Correction from "@/components/shared/patterns/correction";
import MenuRow from "@/components/shared/patterns/menu-row";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import IconButton from "@/components/ui/icon-button";
import Modal from "@/components/ui/modal";
import PhoneScreen from "@/components/ui/phone-screen";
import ProgressBar from "@/components/ui/progress-bar";
import SectionLabel from "@/components/ui/section-label";
import { LEVELS } from "@/const/levels.constant";
import { quizPassed } from "@/lib/helpers/quiz-pass.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useShellData } from "@/lib/hooks/useShellData";
import { useUnlockedLevels } from "@/lib/hooks/useUnlockedLevels";
import type { LevelId } from "@/lib/types/session.types";
import { useLevelStore } from "@/stores/useLevelStore";
import { useQuizStore } from "@/stores/useQuizStore";

const LETTERS = "ABCDEFGH";
const MSG_GOOD =
  "Bagus. Kamu sudah menguasai sebagian besar kosakata level ini. Silakan lanjut ke level berikutnya kalau mau, atau tetap di sini untuk memperkuat.";
const MSG_GOOD_WEEK =
  "Bagus. Kosakata minggu ini sudah kuat. Lanjut ke minggu berikutnya.";

// "Tes cepat" 20 soal, in a dialog over Kosakata (a screen of its own on a
// phone, buttons in the bar at the bottom) while a session is active. The final score is logged to the plan by the
// quiz store.
const QuizPanel = React.memo(() => {
  const { level, week, LV } = useShellData();
  const qz = useQuizStore((s) => s.session);
  const scope = useQuizStore((s) => s.runScope);
  const pick = useQuizStore((s) => s.pick);
  const next = useQuizStore((s) => s.next);
  const restart = useQuizStore((s) => s.restart);
  const close = useQuizStore((s) => s.close);
  const setLevel = useLevelStore((s) => s.setLevel);

  // "Wajib lulus ujian" (or a level the token doesn't allow): no shortcut.
  const unlocked = useUnlockedLevels();
  const phone = useMediaQuery("(width < 43.75rem)");

  if (!qz) return null;
  const after = LEVELS[LEVELS.findIndex((l) => l[0] === level) + 1];
  // Moving up is offered after a test over the whole level only.
  const up =
    scope === "all" && after && unlocked.includes(after[0] as LevelId)
      ? after
      : undefined;
  const total = qz.qs.length;
  const passed = quizPassed(qz.score, total);
  const fair = qz.score >= Math.ceil(0.6 * total);
  const cur = qz.qs[qz.i];
  const picked = qz.picked !== null;
  const last = qz.i === qz.qs.length - 1;
  const n = qz.done ? qz.qs.length : qz.i + 1;
  const scopeName =
    scope === "week"
      ? "Minggu " + String(week).padStart(2, "0")
      : "Semua minggu";
  const message = passed
    ? scope === "all"
      ? MSG_GOOD
      : MSG_GOOD_WEEK
    : fair
      ? "Cukup baik. Ulangi minggu yang masih banyak belum hafal, lalu tes lagi."
      : "Belum stabil. Lanjutkan minggu demi minggu, pakai mode tes untuk latihan, dan coba lagi nanti.";

  const progress = (
    <ProgressBar
      pct={(n / qz.qs.length) * 100}
      name={`Soal ${n} dari ${qz.qs.length}`}
    />
  );

  const question = !qz.done && cur && (
    <>
      <div className="flex flex-col gap-1.5 max-md:gap-0.5">
        <span className="text-[14px] font-semibold text-ink-2 max-md:text-[13px] max-md:font-extrabold">
          {cur.prompt}
        </span>
        <span className="text-[30px] leading-[38px] font-extrabold tracking-[-0.01em] text-ink md:text-[44px] md:leading-12 md:font-bold">
          {cur.word}
        </span>
        <span className="text-[15px] leading-[22px] text-ink-2 italic">
          {cur.ex}
        </span>
      </div>
      <div className="grid gap-2.5 md:grid-cols-2">
        {cur.opts.map((o, i) => (
          <AnswerOption
            key={o}
            letter={LETTERS[i]}
            data-testid="quiz-option"
            disabled={picked}
            onClick={() => pick(o)}
            state={
              !picked
                ? "idle"
                : o === cur.ans
                  ? "correct"
                  : o === qz.picked
                    ? "wrong"
                    : "dimmed"
            }
          >
            {o}
          </AnswerOption>
        ))}
      </div>
    </>
  );

  if (phone)
    return (
      <PhoneScreen
        title={`Tes cepat · ${scope === "week" ? `Minggu ${week}` : scopeName}`}
        right={
          !qz.done && (
            <span className="shrink-0 text-[13px] font-bold text-ink-2">
              Soal {n} / {qz.qs.length}
            </span>
          )
        }
        onBack={close}
        scrollKey={qz.done ? "done" : qz.i}
      >
        {!qz.done && progress}
        {question}
        {!qz.done && picked && (
          <>
            <div
              role="status"
              className={classNames(
                "flex flex-col gap-0.5 rounded-lg px-3.5 py-3",
                qz.picked === cur.ans ? "bg-ok-bg" : "bg-bad-bg",
              )}
            >
              <span
                className={classNames(
                  "font-extrabold",
                  qz.picked === cur.ans ? "text-ok" : "text-bad",
                )}
              >
                {qz.picked === cur.ans ? "✓ Benar" : "✕ Kurang tepat"}
              </span>
              {qz.picked !== cur.ans && (
                <span className="text-sm leading-5 text-ink">
                  Jawabannya: {cur.ans}
                </span>
              )}
            </div>
            <ActionBar>
              <Button variant="green" size="lg" onClick={next} autoFocus>
                {last ? "Lihat hasil" : "Soal berikutnya"}
              </Button>
            </ActionBar>
          </>
        )}
        {qz.done && (
          <>
            <div className="flex flex-col items-center gap-0.5 py-3 text-center">
              <Gegi
                mood={passed ? (up ? "berhasil" : "senang") : "biasa"}
                size={96}
              />
              <span className="text-[44px] leading-[52px] font-extrabold text-ink">
                {qz.score} / {qz.qs.length}
              </span>
              <span className="font-bold text-ink-2">{message}</span>
            </div>
            {!!qz.misses?.length && (
              <div className="flex flex-col">
                <SectionLabel>Yang salah</SectionLabel>
                {qz.misses.map((m) => (
                  <MenuRow
                    key={m.word}
                    title={m.word}
                    sub={m.ans}
                    trailing={null}
                  />
                ))}
              </div>
            )}
            <ActionBar>
              {passed && up ? (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1"
                    onClick={restart}
                  >
                    Ulangi tes
                  </Button>
                  <Button
                    variant="green"
                    size="lg"
                    className="flex-1"
                    onClick={() => setLevel(up[0])}
                  >
                    Pindah ke {up[1]}
                  </Button>
                </div>
              ) : (
                <Button variant="green" size="lg" onClick={restart}>
                  Ulangi tes
                </Button>
              )}
            </ActionBar>
          </>
        )}
      </PhoneScreen>
    );

  return (
    <Modal label="Tes cepat" size="lg" onClose={close}>
      <Card pad="lg" className="gap-5">
        <div className="flex items-center gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <SectionLabel tone="green">
              Tes cepat · {LV[1]} · {scopeName}
            </SectionLabel>
            <span className="text-base font-semibold text-ink">
              Soal {n} / {qz.qs.length}
            </span>
          </div>
          <IconButton aria-label="Tutup" title="Tutup" onClick={close}>
            <LuX aria-hidden size={18} />
          </IconButton>
        </div>
        {progress}

        {question}
        {!qz.done && cur && picked && (
          <div className="flex flex-wrap items-center justify-between gap-3 bg-surface">
            <span
              role="status"
              className={
                qz.picked === cur.ans
                  ? "text-sm font-semibold text-ok"
                  : "text-sm font-semibold text-bad"
              }
            >
              {qz.picked === cur.ans
                ? "✓ Benar"
                : "✕ Kurang tepat. Jawabannya: " + cur.ans}
            </span>
            <Button variant="green" onClick={next} autoFocus>
              {last ? "Lihat hasil" : "Soal berikutnya"}
            </Button>
          </div>
        )}

        {qz.done && (
          <div className="flex flex-col items-center gap-4 text-center">
            <Gegi
              mood={passed ? (up ? "berhasil" : "senang") : "biasa"}
              size={96}
            />
            <span className="text-[44px] leading-12 font-bold tracking-[-0.02em] text-ink">
              {qz.score} / {qz.qs.length}
            </span>
            {!(passed && up) && (
              <span className="text-[15px] leading-[22px] text-ink-2">
                {message}
              </span>
            )}
            {!!qz.misses?.length && (
              <Card tone="done" className="gap-3 self-stretch text-left">
                <SectionLabel>Yang salah</SectionLabel>
                {qz.misses.map((m) => (
                  <Correction
                    key={m.word}
                    wrong={`${m.word} = ${m.picked}`}
                    right={`${m.word} = ${m.ans}`}
                  />
                ))}
              </Card>
            )}
            {passed && up ? (
              <Card tone="greenBg" className="gap-3 self-stretch">
                <span className="text-[15px] leading-[22px] font-semibold text-ink">
                  ✓ {MSG_GOOD}
                </span>
                <div className="flex flex-wrap justify-center gap-2.5">
                  <Button variant="outline" onClick={restart}>
                    Ulangi tes
                  </Button>
                  <Button variant="green" onClick={() => setLevel(up[0])}>
                    Pindah ke {up[1]}
                  </Button>
                </div>
              </Card>
            ) : (
              <Button variant="outline" onClick={restart}>
                Ulangi tes
              </Button>
            )}
          </div>
        )}
      </Card>
    </Modal>
  );
});

QuizPanel.displayName = "QuizPanel";

export default QuizPanel;
