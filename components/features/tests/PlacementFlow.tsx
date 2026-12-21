"use client";

import React, { useEffect, useMemo, useState } from "react";

import Gegi from "@/components/brand/Gegi";
import MenuRow from "@/components/shared/patterns/menu-row";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FocusHeader from "@/components/ui/focus-header";
import { PAGE_TITLE } from "@/components/ui/page-heading/PageHeading";
import Pill from "@/components/ui/pill";
import SectionLabel from "@/components/ui/section-label";
import { levelName, LEVELS } from "@/const/levels.constant";
import { unlockedLevels } from "@/lib/helpers/exam.helper";
import { levelData } from "@/lib/helpers/level-data.helper";
import { stopSpeaking } from "@/lib/helpers/speech.helper";
import {
  pctOf,
  placementGoesUp,
  placementQuestions,
  recommendPlacement,
  scoreSections,
  totalOf,
} from "@/lib/helpers/test-engine.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import {
  SECTION_LABEL,
  type SectionId,
  type SectionScores,
  type TestQuestion,
} from "@/lib/types/exam.types";
import type { LevelId } from "@/lib/types/session.types";
import { useAccessStore } from "@/stores/useAccessStore";
import { confirmDialog } from "@/stores/useConfirmStore";
import { useExamStore } from "@/stores/useExamStore";
import { useLevelStore } from "@/stores/useLevelStore";

import TestRunner from "./TestRunner";
import { useGrammarGens, useListenItems } from "./useTestContent";

const weeksOf = (l: LevelId) => levelData(l, []).plan.length;
const META = "shrink-0 text-[13px] font-bold text-ink-2";
const ORDER = LEVELS.map((l) => l[0] as LevelId);

// Tes penempatan: level by level from the lowest one the token allows (4
// vocab + 4 grammar + 2 listening each); up at ≥ 70%, stop below. Never
// marks any word as memorised. onClose: left without a result (or from
// Pengaturan, any way out); onDone, when given: the result was taken (the
// first-run flow goes on to its next step).
const PlacementFlow = ({
  onClose,
  onDone,
}: {
  onClose: () => void;
  onDone?: () => void;
}) => {
  const session = useAccessStore((s) => s.session);
  const allowed = useMemo(
    () => ORDER.filter((l) => session?.levels.includes(l)),
    [session],
  );
  const { gens, error } = useGrammarGens();
  const listenItems = useListenItems();
  const [seed] = useState(() => Date.now() % 2147483647);
  const [step, setStep] = useState(0);
  // Questions of the level being tested (stale ones count as loading).
  const [batch, setBatch] = useState<{
    step: number;
    qs: TestQuestion[];
  } | null>(null);
  const [perLevel, setPerLevel] = useState<
    Partial<Record<LevelId, SectionScores>>
  >({});
  const [result, setResult] = useState<{ level: LevelId; week: number } | null>(
    null,
  );
  const [choosing, setChoosing] = useState(false);
  // A level just passed: its score before the next level's 10 questions,
  // so the test doesn't look like it restarted.
  const [passed, setPassed] = useState(false);
  const level = allowed[step];
  const phone = useMediaQuery("(width < 43.75rem)");

  // Questions for the level being tested.
  useEffect(() => {
    if (!gens || !level || result) return;
    let alive = true;
    void listenItems(level).then((items) => {
      if (!alive) return;
      const qs = placementQuestions({
        data: levelData(level, []),
        level,
        gens,
        items,
        seed: seed + step * 101,
      });
      setBatch({ step, qs });
    });
    return () => {
      alive = false;
    };
  }, [gens, level, step, seed, listenItems, result]);

  const finish = (scores: Partial<Record<LevelId, SectionScores>>) => {
    const rec = recommendPlacement(allowed, scores, weeksOf);
    useExamStore.getState().setPlacement({
      status: "done",
      date: new Date().toISOString(),
      perLevel: scores,
      recommended: rec,
    });
    setResult(rec);
  };

  const start = (l: LevelId, week: number) => {
    const lv = useLevelStore.getState();
    lv.setLevel(l);
    lv.setWeek(week);
    useExamStore.getState().setBase(l);
    (onDone ?? onClose)();
  };

  if (error) {
    return (
      <Card tone="redBg" className="items-start">
        <Gegi mood="sedih" />
        <span className="text-[15px] font-semibold text-ink">
          Soal tes belum bisa dimuat. Periksa koneksi, lalu coba lagi.
        </span>
        <Button onClick={onClose}>Tutup</Button>
      </Card>
    );
  }

  if (result) {
    // Strong and weak parts over every level tried.
    const sum: SectionScores = {};
    Object.values(perLevel).forEach((s) =>
      (Object.keys(s!) as SectionId[]).forEach((k) => {
        const t = (sum[k] ??= { right: 0, total: 0 });
        t.right += s![k]!.right;
        t.total += s![k]!.total;
      }),
    );
    const parts = (Object.keys(sum) as SectionId[]).sort(
      (a, b) => pctOf(sum[b]!) - pctOf(sum[a]!),
    );
    // "Wajib lulus ujian" with a start level already set (a retake): the
    // result is information only; levels above open through the exams.
    const exam = useExamStore.getState();
    const retake = !!session?.requireExam && !!exam.base;
    const choices = retake
      ? unlockedLevels({
          allowed,
          requireExam: true,
          exam,
          current: useLevelStore.getState().level as LevelId,
        })
      : unlockedLevels({
          allowed,
          requireExam: !!session?.requireExam,
          exam: { ...exam, base: result.level },
          current: result.level,
        });
    const canStartHere = choices.includes(result.level);
    const note = !canStartHere
      ? `Hasil ini sebagai gambaran saja: level ${levelName(result.level)} terbuka setelah lulus ujian akhir level sebelumnya.`
      : result.week > 1
        ? "Kamu sudah menguasai sebagian besar level ini, jadi mulai dari pertengahannya."
        : "Mulai dari awal level ini supaya fondasinya kuat.";
    const pickLevel = (
      <Card className="gap-2">
        <SectionLabel>Pilih level</SectionLabel>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Level">
          {choices.map((l) => (
            <Pill key={l} onClick={() => start(l, 1)}>
              {levelName(l)}
            </Pill>
          ))}
        </div>
      </Card>
    );
    // Phone: no back here, the result needs a choice (it sets the start
    // level); the buttons are in the bar.
    if (phone)
      return (
        <>
          <FocusHeader title="Tes penempatan" />
          <div role="status" className="flex flex-col gap-4">
            <Gegi mood="senang" size={96} className="self-center" />
            <h1 className={PAGE_TITLE}>
              Hasil: {levelName(result.level)} · minggu {result.week}
            </h1>
            <span className="text-sm leading-5 text-ink-2">{note}</span>
          </div>
          <div className="flex flex-col">
            <SectionLabel>Per level</SectionLabel>
            {(Object.keys(perLevel) as LevelId[]).map((l) => {
              const t = totalOf(perLevel[l]!);
              return (
                <MenuRow
                  key={l}
                  title={levelName(l)}
                  sub={placementGoesUp(perLevel[l]!) ? "lolos" : undefined}
                  trailing={
                    <span className={META}>
                      {t.right}/{t.total}
                    </span>
                  }
                />
              );
            })}
          </div>
          {parts.length > 1 && (
            <div className="flex flex-col">
              <SectionLabel>Paling kuat / perlu dilatih</SectionLabel>
              <MenuRow
                title={SECTION_LABEL[parts[0]]}
                trailing={<span className={META}>paling kuat</span>}
              />
              <MenuRow
                title={SECTION_LABEL[parts.at(-1)!]}
                trailing={<span className={META}>perlu dilatih</span>}
              />
            </div>
          )}
          {choosing ? (
            pickLevel
          ) : (
            <ActionBar>
              <div className="flex gap-2">
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={() => setChoosing(true)}
                >
                  Pilih lain
                </Button>
                {canStartHere ? (
                  <Button
                    variant="green"
                    size="lg"
                    className="flex-1"
                    onClick={() => start(result.level, result.week)}
                  >
                    Mulai di sini
                  </Button>
                ) : (
                  <Button
                    variant="green"
                    size="lg"
                    className="flex-1"
                    onClick={onDone ?? onClose}
                  >
                    Tutup
                  </Button>
                )}
              </div>
            </ActionBar>
          )}
        </>
      );
    return (
      <div className="flex flex-col gap-4">
        <Card
          tone="done"
          pad="lg"
          className="flex-row items-start gap-4"
          role="status"
        >
          <Gegi mood="senang" className="shrink-0" />
          <div className="flex min-w-0 flex-col gap-1.5">
            <SectionLabel tone="ok">Hasil tes penempatan</SectionLabel>
            <span className="text-2xl font-bold text-ink">
              {levelName(result.level)} · minggu {result.week}
            </span>
            <span className="text-sm leading-5 text-ink-2">{note}</span>
          </div>
        </Card>
        <Card className="gap-2">
          <SectionLabel>Per level</SectionLabel>
          {(Object.keys(perLevel) as LevelId[]).map((l) => {
            const t = totalOf(perLevel[l]!);
            return (
              <span key={l} className="text-sm font-semibold text-ink">
                {levelName(l)}: {t.right}/{t.total} benar ({pctOf(t)}%)
              </span>
            );
          })}
          {parts.length > 1 && (
            <span className="pt-1 text-sm leading-5 text-ink-2">
              Paling kuat: <b>{SECTION_LABEL[parts[0]]}</b> (
              {pctOf(sum[parts[0]]!)}%). Perlu dilatih:{" "}
              <b>{SECTION_LABEL[parts.at(-1)!]}</b> (
              {pctOf(sum[parts.at(-1)!]!)}%).
            </span>
          )}
        </Card>
        {choosing ? (
          pickLevel
        ) : (
          <div className="flex flex-wrap gap-3">
            {canStartHere ? (
              <Button
                variant="green"
                onClick={() => start(result.level, result.week)}
              >
                Mulai di sini
              </Button>
            ) : (
              <Button variant="green" onClick={onDone ?? onClose}>
                Tutup
              </Button>
            )}
            <Button onClick={() => setChoosing(true)}>Pilih lain</Button>
          </div>
        )}
      </div>
    );
  }

  if (passed && level) {
    const t = totalOf(perLevel[level]!);
    const next = allowed[step + 1];
    const goOn = () => {
      setPassed(false);
      setStep(step + 1);
    };
    const showResult = () => {
      setPassed(false);
      finish(perLevel);
    };
    if (phone)
      return (
        <>
          {/* Back leaves the test, as ✕ does on its questions. */}
          <FocusHeader
            title="Tes penempatan"
            onBack={async () => {
              const ok = await confirmDialog({
                title: "Keluar dari tes?",
                message: "Jawabanmu di tes ini tidak disimpan.",
                confirmLabel: "Keluar",
                tone: "danger",
              });
              if (ok) {
                stopSpeaking();
                onClose();
              }
            }}
          />
          <div
            role="status"
            className="flex flex-col items-center gap-0.5 py-3 text-center"
          >
            <Gegi mood="senang" size={96} />
            <span className="text-[28px] leading-9 font-extrabold text-ink">
              Level {levelName(level)} lolos
            </span>
            <span className="font-bold text-ink-2">
              {t.right} dari {t.total} benar
            </span>
          </div>
          <span className="text-sm leading-5 text-ink-2">
            Jawabanmu ≥ 70% benar. Lanjut ke 10 soal {levelName(next)} untuk
            melihat apakah levelmu lebih tinggi, atau lihat hasilnya sekarang.
          </span>
          <ActionBar>
            <div className="flex gap-2">
              <Button size="lg" className="flex-1" onClick={showResult}>
                Lihat hasil sekarang
              </Button>
              <Button
                variant="green"
                size="lg"
                className="flex-1"
                onClick={goOn}
              >
                Lanjut ke {levelName(next)}
              </Button>
            </div>
          </ActionBar>
        </>
      );
    return (
      <div className="flex flex-col gap-4">
        <Card
          tone="done"
          pad="lg"
          className="flex-row items-start gap-4"
          role="status"
        >
          <Gegi mood="senang" className="shrink-0" />
          <div className="flex min-w-0 flex-col gap-1.5">
            <SectionLabel tone="ok">
              Level {levelName(level)} lolos
            </SectionLabel>
            <span className="text-2xl font-bold text-ink">
              {t.right}/{t.total} benar ({pctOf(t)}%)
            </span>
            <span className="text-sm leading-5 text-ink-2">
              Jawabanmu ≥ 70% benar. Lanjut ke 10 soal {levelName(next)} untuk
              melihat apakah levelmu lebih tinggi, atau lihat hasilnya sekarang.
            </span>
          </div>
        </Card>
        <div className="flex flex-wrap gap-3">
          <Button variant="green" onClick={goOn}>
            Lanjut ke {levelName(next)}
          </Button>
          <Button onClick={showResult}>Lihat hasil sekarang</Button>
        </div>
      </div>
    );
  }

  const qs = batch?.step === step ? batch.qs : null;
  if (!gens || !qs || !level) {
    return (
      <span
        role="status"
        className="flex flex-col items-center gap-3 py-8 text-[15px] font-semibold text-ink-2"
      >
        <Gegi mood="belajar" size={96} />
        Menyiapkan soal…
      </span>
    );
  }

  return (
    <TestRunner
      key={level}
      title={`Tes penempatan ${levelName(level)}`}
      questions={qs}
      gens={gens}
      onQuit={onClose}
      onDone={(answers) => {
        const s = scoreSections(qs, answers, gens);
        const scores = { ...perLevel, [level]: s };
        setPerLevel(scores);
        if (placementGoesUp(s) && step + 1 < allowed.length) setPassed(true);
        else finish(scores);
      }}
    />
  );
};

export default PlacementFlow;
