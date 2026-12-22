"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";

import Gegi from "@/components/brand/Gegi";
import MenuRow from "@/components/shared/patterns/menu-row";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FocusHeader from "@/components/ui/focus-header";
import SectionLabel from "@/components/ui/section-label";
import { levelName } from "@/const/levels.constant";
import { PRACTICE_CATEGORY } from "@/const/mistake-categories.constant";
import { mistakeForm } from "@/lib/helpers/bank-practice.helper";
import { checkDictation, explainMarks } from "@/lib/helpers/dictation.helper";
import { nextLevel, unlockedLevels } from "@/lib/helpers/exam.helper";
import { levelData } from "@/lib/helpers/level-data.helper";
import {
  examPassed,
  examQuestions,
  isRight,
  pctOf,
  scoreSections,
  sectionsBelow,
  totalOf,
} from "@/lib/helpers/test-engine.helper";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import {
  type ExamAttempt,
  SECTION_LABEL,
  type SectionId,
  type TestAnswer,
  type TestQuestion,
} from "@/lib/types/exam.types";
import type { MistakeInput } from "@/lib/types/mistake.types";
import type { LevelId } from "@/lib/types/session.types";
import { useAccessStore } from "@/stores/useAccessStore";
import { useExamStore } from "@/stores/useExamStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { useMistakeStore } from "@/stores/useMistakeStore";
import { useTujuan } from "@/stores/usePlanStore";

import { downloadCertificate, printCertificate } from "./certificate";
import TestRunner from "./TestRunner";
import { type Gens, useGrammarGens, useListenItems } from "./useTestContent";

const PRACTICE_LINK: Record<SectionId, [string, string]> = {
  vocab: ["/vocab", "Latih Kosakata"],
  grammar: ["/grammar/tense", "Latihan Grammar"],
  listening: ["/listening", "Latih Menyimak"],
};

/** Wrong exam answers for Buku kesalahanku (listen comprehension is left
 * out: it's about the story, not a language mistake). */
export const examMistakes = (
  qs: TestQuestion[],
  answers: TestAnswer[],
  gens: Gens,
): MistakeInput[] =>
  qs.flatMap((q, i): MistakeInput[] => {
    const a = answers[i] ?? null;
    if (a === null || isRight(q, a, gens)) return [];
    const base = { source: "Ujian" as const, level: q.level, refId: q.id };
    switch (q.kind) {
      case "vocab-mc":
        return [
          {
            ...base,
            wrong: `${q.word} = ${a}`,
            correct: `${q.word} = ${q.meaning}`,
            explanation_id: `"${q.word}" artinya ${q.meaning}.`,
            category: "kesalahan",
            form: { kind: "mc", prompt: q.prompt, options: q.options },
          },
        ];
      case "vocab-rev":
      case "vocab-type":
        return [
          {
            ...base,
            wrong: `${q.meaning} = ${a}`,
            correct: `${q.meaning} = ${q.word}`,
            explanation_id: `Bahasa Inggris "${q.meaning}" adalah ${q.word}.`,
            category: "kesalahan",
            form:
              q.kind === "vocab-rev"
                ? { kind: "mc", prompt: q.prompt, options: q.options }
                : { kind: "type", prompt: q.prompt },
          },
        ];
      case "grammar": {
        const g = gens[q.topic];
        return [
          {
            ...base,
            wrong: g?.full ? g.full(q.q, String(a), q.stage) : String(a),
            correct: q.q.ans,
            // What the question asked for: the Indonesian of the answer.
            meaning: q.q.ansId || q.q.promptId,
            form: mistakeForm(g, q.q, q.stage),
            explanation_id: g
              ? g.explain(q.q, String(a), q.stage).replace(/^Benar: /, "")
              : q.q.why,
            category: PRACTICE_CATEGORY[q.topic],
          },
        ];
      }
      case "dictation":
        return [
          {
            ...base,
            wrong: String(a),
            correct: q.sentence.text,
            explanation_id: explainMarks(
              checkDictation(q.sentence.text, String(a)).marks,
            ),
            category: "menyimak",
          },
        ];
      case "listen":
        return [];
    }
  });

// Ujian akhir level: 40 questions; pass at ≥ 75% overall and ≥ 60% in every
// section. Passing gives a certificate; failing can be retried in 24 hours.
const ExamFlow = ({
  level,
  onClose,
}: {
  level: LevelId;
  onClose: () => void;
}) => {
  const session = useAccessStore((s) => s.session);
  const { gens, error } = useGrammarGens();
  const listenItems = useListenItems();
  const tujuan = useTujuan();
  const [qs, setQs] = useState<TestQuestion[] | null>(null);
  const [attempt, setAttempt] = useState<ExamAttempt | null>(null);
  const phone = useMediaQuery("(width < 43.75rem)");

  useEffect(() => {
    if (!gens) return;
    let alive = true;
    void listenItems(level).then((items) => {
      if (!alive) return;
      const qs = examQuestions({
        data: levelData(level, [], tujuan),
        level,
        gens,
        items,
        seed: Date.now() % 2147483647,
      });
      setQs(qs);
    });
    return () => {
      alive = false;
    };
  }, [gens, level, listenItems, tujuan]);

  if (error) {
    return (
      <Card tone="redBg" className="items-start">
        <Gegi mood="sedih" />
        <span className="text-[15px] font-semibold text-ink">
          Soal ujian belum bisa dimuat. Periksa koneksi, lalu coba lagi.
        </span>
        <Button onClick={onClose}>Tutup</Button>
      </Card>
    );
  }

  if (attempt) {
    const name = session?.label ?? "";
    const up = nextLevel(level);
    const canUp =
      !!up &&
      unlockedLevels({
        allowed: (session?.levels ?? []) as LevelId[],
        requireExam: !!session?.requireExam,
        exam: useExamStore.getState(),
        current: level,
      }).includes(up);
    const weak = sectionsBelow(attempt.sections);
    const verdict = `${attempt.passed ? "Lulus" : "Belum lulus"} · ${attempt.pct}%`;
    const note = attempt.passed
      ? "Sertifikatmu sudah siap diunduh."
      : "Syarat lulus: total ≥ 75% dan tiap bagian ≥ 60%. Kamu bisa mengulang setelah 24 jam.";
    const sections = Object.keys(attempt.sections) as SectionId[];
    if (phone)
      return (
        <>
          <FocusHeader
            title={`Ujian akhir level ${levelName(level)}`}
            onBack={onClose}
          />
          <div
            role="status"
            className="flex flex-col items-center gap-0.5 py-3 text-center"
          >
            <Gegi mood={attempt.passed ? "berhasil" : "biasa"} size={96} />
            <span className="text-[28px] leading-9 font-extrabold text-ink">
              {verdict}
            </span>
            <span className="font-bold text-ink-2">{note}</span>
          </div>
          <div className="flex flex-col">
            <SectionLabel>Skor per bagian</SectionLabel>
            {sections.map((k) => (
              <MenuRow
                key={k}
                title={SECTION_LABEL[k]}
                sub={weak.includes(k) ? "di bawah 60%" : undefined}
                trailing={
                  <span
                    className={
                      weak.includes(k)
                        ? "shrink-0 text-[13px] font-extrabold text-bad"
                        : "shrink-0 text-[13px] font-bold text-ink-2"
                    }
                  >
                    {attempt.sections[k]!.right}/{attempt.sections[k]!.total}
                  </span>
                }
              />
            ))}
          </div>
          {attempt.passed ? (
            <div className="flex flex-col">
              <SectionLabel>Sertifikat</SectionLabel>
              <MenuRow
                title="Unduh sertifikat (gambar)"
                onClick={() => downloadCertificate(attempt, name)}
              />
              <MenuRow
                title="Cetak / simpan PDF"
                onClick={() => printCertificate(attempt, name)}
              />
              {up &&
                (canUp ? (
                  <MenuRow
                    title={`Pindah ke ${levelName(up)}`}
                    onClick={() => {
                      useLevelStore.getState().setLevel(up);
                      onClose();
                    }}
                  />
                ) : (
                  <MenuRow
                    title={`Minta admin membuka level ${levelName(up)}.`}
                    trailing={null}
                  />
                ))}
            </div>
          ) : (
            <>
              <div className="flex flex-col">
                <SectionLabel>Latihan yang disarankan</SectionLabel>
                {(weak.length ? weak : sections).map((k) => (
                  <MenuRow
                    key={k}
                    href={PRACTICE_LINK[k][0]}
                    onClick={onClose}
                    title={PRACTICE_LINK[k][1]}
                    sub={SECTION_LABEL[k]}
                  />
                ))}
              </div>
              <span className="text-[13px] leading-[18px] text-ink-2">
                Jawaban yang salah sudah masuk ke Buku kesalahanku.
              </span>
            </>
          )}
          <ActionBar>
            <Button variant="green" size="lg" onClick={onClose}>
              Tutup
            </Button>
          </ActionBar>
        </>
      );
    return (
      <div className="flex flex-col gap-4">
        <Card
          tone={attempt.passed ? "done" : "line"}
          pad="lg"
          className="flex-row items-start gap-4"
          role="status"
        >
          <Gegi
            mood={attempt.passed ? "berhasil" : "biasa"}
            className="shrink-0"
          />
          <div className="flex min-w-0 flex-col gap-1.5">
            <SectionLabel tone={attempt.passed ? "ok" : "muted"}>
              Ujian akhir level {levelName(level)}
            </SectionLabel>
            <span className="text-2xl font-bold text-ink">{verdict}</span>
            <span className="text-sm leading-5 text-ink-2">{note}</span>
          </div>
        </Card>
        <Card className="gap-2">
          <SectionLabel>Skor per bagian</SectionLabel>
          {sections.map((k) => (
            <span key={k} className="text-sm font-semibold text-ink">
              {SECTION_LABEL[k]}: {attempt.sections[k]!.right}/
              {attempt.sections[k]!.total} ({pctOf(attempt.sections[k]!)}%)
              {weak.includes(k) && (
                <span className="text-bad"> · di bawah 60%</span>
              )}
            </span>
          ))}
        </Card>
        {attempt.passed ? (
          <div className="flex flex-wrap gap-3">
            <Button
              variant="green"
              onClick={() => downloadCertificate(attempt, name)}
            >
              Unduh sertifikat (gambar)
            </Button>
            <Button onClick={() => printCertificate(attempt, name)}>
              Cetak / simpan PDF
            </Button>
            {up &&
              (canUp ? (
                <Button
                  onClick={() => {
                    useLevelStore.getState().setLevel(up);
                    onClose();
                  }}
                >
                  Pindah ke {levelName(up)}
                </Button>
              ) : (
                <span className="self-center text-sm font-semibold text-ink-2">
                  Minta admin membuka level {levelName(up)}.
                </span>
              ))}
          </div>
        ) : (
          <Card className="gap-2">
            <SectionLabel>Latihan yang disarankan</SectionLabel>
            {(weak.length ? weak : sections).map((k) => (
              <Link
                key={k}
                href={PRACTICE_LINK[k][0]}
                onClick={onClose}
                className="text-sm font-semibold text-accent-edge focus-ring hover:underline"
              >
                {PRACTICE_LINK[k][1]} →
              </Link>
            ))}
            <span className="text-[13px] text-ink-2">
              Jawaban yang salah sudah masuk ke Buku kesalahanku.
            </span>
          </Card>
        )}
        <Button className="self-start" onClick={onClose}>
          Tutup
        </Button>
      </div>
    );
  }

  if (!gens || !qs) {
    return (
      <span
        role="status"
        className="flex flex-col items-center gap-3 py-8 text-[15px] font-semibold text-ink-2"
      >
        <Gegi mood="belajar" size={96} />
        Menyiapkan soal ujian…
      </span>
    );
  }

  return (
    <TestRunner
      title={`Ujian akhir level ${levelName(level)}`}
      questions={qs}
      gens={gens}
      quitMessage={(answered) =>
        answered > 0
          ? "Ujian ini dihitung sebagai percobaan: soal yang belum dijawab dihitung salah, dan ujian bisa diulang setelah 24 jam."
          : "Kamu belum menjawab soal apa pun, jadi ujian ini tidak dihitung."
      }
      onQuit={(answers) => {
        // Leaving after answering counts as a (failed) attempt, so quitting
        // to dodge a bad score doesn't skip the 24-hour wait.
        if (answers.length > 0) {
          const all = qs.map((_, i) => answers[i] ?? null);
          const sections = scoreSections(qs, all, gens);
          useExamStore.getState().addAttempt({
            level,
            sections,
            pct: pctOf(totalOf(sections)),
            passed: false,
          });
          useMistakeStore.getState().addMany(examMistakes(qs, all, gens));
        }
        onClose();
      }}
      onDone={(answers) => {
        const sections = scoreSections(qs, answers, gens);
        const a = useExamStore.getState().addAttempt({
          level,
          sections,
          pct: pctOf(totalOf(sections)),
          passed: examPassed(sections),
        });
        useMistakeStore.getState().addMany(examMistakes(qs, answers, gens));
        setAttempt(a);
      }}
    />
  );
};

export default ExamFlow;
