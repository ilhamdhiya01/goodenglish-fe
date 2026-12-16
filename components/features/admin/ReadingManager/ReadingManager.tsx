"use client";

import classNames from "classnames";
import React, { useState } from "react";
import { LuTriangleAlert } from "react-icons/lu";

import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FieldLabel from "@/components/ui/field-label";
import Input from "@/components/ui/input";
import { FIELD_CLASS } from "@/components/ui/input/Input";
import Modal from "@/components/ui/modal";
import Pill from "@/components/ui/pill";
import SectionLabel from "@/components/ui/section-label";
import { LEVEL_OPTIONS } from "@/const/access.constant";
import { untukTujuan } from "@/const/tujuan.constant";
import { splitSentences, warningText } from "@/lib/helpers/reading.helper";
import { speakAll, stopSpeaking } from "@/lib/helpers/speech.helper";
import { useAdminReading } from "@/lib/hooks/reading/useReading";
import {
  type GlossaryEntry,
  type ReadingParagraph,
  type ReadingQuestion,
  type ReadingText,
} from "@/lib/types/reading.types";
import type { LevelId } from "@/lib/types/session.types";
import { confirmDialog } from "@/stores/useConfirmStore";

const LETTERS = ["A", "B", "C", "D"];
const countWords = (ps: ReadingParagraph[]) =>
  ps.reduce(
    (n, p) => n + (p.en.match(/[A-Za-z0-9]+(?:['’][A-Za-z]+)?/g) ?? []).length,
    0,
  );

interface Draft {
  title: string;
  paragraphs: ReadingParagraph[];
  targetWords: string;
  glossary: GlossaryEntry[];
  questions: ReadingQuestion[];
}

const TYPE_LABEL: Record<ReadingQuestion["type"], string> = {
  mcq: "Pilihan ganda",
  true_false: "Benar / salah",
  find_word: "Temukan kata",
};

// Edit every field of a text; the backend re-checks the rules and
// recomputes the warnings.
const TextEditor = ({
  text,
  saving,
  onSave,
  onCancel,
}: {
  text: ReadingText;
  saving: boolean;
  onSave: (d: Draft) => void;
  onCancel: () => void;
}) => {
  const [d, setD] = useState<Draft>({
    title: text.title,
    paragraphs: text.paragraphs.map((p) => ({ ...p })),
    targetWords: text.targetWordsUsed.join(", "),
    glossary: text.glossary.map((g) => ({ ...g })),
    questions: text.questions.map((q) =>
      q.type === "mcq" ? { ...q, options: [...q.options] } : { ...q },
    ),
  });
  const words = countWords(d.paragraphs);
  const setP = (i: number, p: Partial<ReadingParagraph>) =>
    setD({
      ...d,
      paragraphs: d.paragraphs.map((x, j) => (j === i ? { ...x, ...p } : x)),
    });
  const setG = (i: number, g: Partial<GlossaryEntry>) =>
    setD({
      ...d,
      glossary: d.glossary.map((x, j) => (j === i ? { ...x, ...g } : x)),
    });
  const setQ = (i: number, q: Partial<ReadingQuestion>) =>
    setD({
      ...d,
      questions: d.questions.map((x, j) =>
        j === i ? ({ ...x, ...q } as ReadingQuestion) : x,
      ),
    });

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSave(d);
      }}
    >
      <FieldLabel label="Judul">
        <Input
          value={d.title}
          maxLength={160}
          onChange={(e) => setD({ ...d, title: e.target.value })}
        />
      </FieldLabel>

      <fieldset className="m-0 flex min-w-0 flex-col gap-3 border-0 p-0">
        <legend className="mb-1 p-0 text-[13px] font-semibold text-ink-2">
          Paragraf · {words} kata
        </legend>
        {d.paragraphs.map((p, i) => (
          <div
            key={i}
            className="flex flex-col gap-2 rounded-xl border-2 border-line p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-ink-2">
                Paragraf {i + 1}
              </span>
              <Button
                size="sm"
                variant="danger"
                aria-label={`Hapus paragraf ${i + 1}`}
                onClick={() =>
                  setD({
                    ...d,
                    paragraphs: d.paragraphs.filter((_, j) => j !== i),
                  })
                }
              >
                ✕
              </Button>
            </div>
            <textarea
              aria-label={`Paragraf ${i + 1} (Inggris)`}
              rows={4}
              value={p.en}
              maxLength={3000}
              onChange={(e) => setP(i, { en: e.target.value })}
              className={classNames(FIELD_CLASS, "min-h-24 resize-y")}
            />
            <textarea
              aria-label={`Paragraf ${i + 1} (terjemahan)`}
              rows={3}
              value={p.id}
              maxLength={3000}
              onChange={(e) => setP(i, { id: e.target.value })}
              className={classNames(FIELD_CLASS, "min-h-20 resize-y")}
            />
          </div>
        ))}
        {d.paragraphs.length < 10 && (
          <Button
            size="sm"
            className="self-start"
            onClick={() =>
              setD({ ...d, paragraphs: [...d.paragraphs, { en: "", id: "" }] })
            }
          >
            + Paragraf
          </Button>
        )}
      </fieldset>

      <FieldLabel label="Kata target yang dipakai (pisahkan dengan koma)">
        <Input
          value={d.targetWords}
          onChange={(e) => setD({ ...d, targetWords: e.target.value })}
        />
      </FieldLabel>

      <fieldset className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0">
        <legend className="mb-1 p-0 text-[13px] font-semibold text-ink-2">
          Glosarium (kata sulit di luar kosakata minggu ini)
        </legend>
        {d.glossary.map((g, i) => (
          <div key={i} className="flex items-start gap-2">
            <input
              aria-label={`Glosarium ${i + 1}: kata`}
              value={g.word}
              maxLength={60}
              onChange={(e) => setG(i, { word: e.target.value })}
              className={classNames(FIELD_CLASS, "w-2/5! shrink-0")}
            />
            <input
              aria-label={`Glosarium ${i + 1}: arti`}
              value={g.meaningId}
              maxLength={200}
              onChange={(e) => setG(i, { meaningId: e.target.value })}
              className={FIELD_CLASS}
            />
            <Button
              size="sm"
              variant="danger"
              aria-label={`Hapus glosarium ${i + 1}`}
              onClick={() =>
                setD({ ...d, glossary: d.glossary.filter((_, j) => j !== i) })
              }
            >
              ✕
            </Button>
          </div>
        ))}
        {d.glossary.length < 20 && (
          <Button
            size="sm"
            className="self-start"
            onClick={() =>
              setD({
                ...d,
                glossary: [...d.glossary, { word: "", meaningId: "" }],
              })
            }
          >
            + Kata glosarium
          </Button>
        )}
      </fieldset>

      {d.questions.map((q, qi) => (
        <fieldset
          key={qi}
          className="m-0 flex min-w-0 flex-col gap-2 rounded-xl border-2 border-line p-3"
        >
          <legend className="px-1 text-[13px] font-semibold text-ink-2">
            Soal {qi + 1} · {TYPE_LABEL[q.type]}
          </legend>
          {q.type === "mcq" && (
            <>
              <Input
                aria-label={`Pertanyaan ${qi + 1}`}
                value={q.question}
                maxLength={300}
                onChange={(e) => setQ(qi, { question: e.target.value })}
              />
              {q.options.map((o, oi) => (
                <label key={oi} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name={`answer-${text.id}-${qi}`}
                    checked={q.answerIndex === oi}
                    onChange={() => setQ(qi, { answerIndex: oi })}
                    aria-label={`Pilihan ${LETTERS[oi]} jawaban benar`}
                    className="h-5 w-5 shrink-0 cursor-pointer accent-accent focus-ring"
                  />
                  <span className="w-4 text-xs font-bold text-ink-2">
                    {LETTERS[oi]}
                  </span>
                  <input
                    aria-label={`Soal ${qi + 1} pilihan ${LETTERS[oi]}`}
                    value={o}
                    maxLength={200}
                    onChange={(e) =>
                      setQ(qi, {
                        options: q.options.map((x, j) =>
                          j === oi ? e.target.value : x,
                        ),
                      })
                    }
                    className={FIELD_CLASS}
                  />
                </label>
              ))}
            </>
          )}
          {q.type === "true_false" && (
            <>
              <Input
                aria-label={`Pernyataan ${qi + 1}`}
                value={q.statement}
                maxLength={300}
                onChange={(e) => setQ(qi, { statement: e.target.value })}
              />
              <div
                className="flex gap-4"
                role="radiogroup"
                aria-label={`Kunci soal ${qi + 1}`}
              >
                {[true, false].map((v) => (
                  <label
                    key={String(v)}
                    className="flex min-h-11 items-center gap-2 text-sm font-semibold text-ink"
                  >
                    <input
                      type="radio"
                      name={`tf-${text.id}-${qi}`}
                      checked={q.answer === v}
                      onChange={() => setQ(qi, { answer: v })}
                      className="h-5 w-5 cursor-pointer accent-accent focus-ring"
                    />
                    {v ? "Benar" : "Salah"}
                  </label>
                ))}
              </div>
            </>
          )}
          {q.type === "find_word" ? (
            <>
              <Input
                aria-label={`Petunjuk soal ${qi + 1}`}
                value={q.promptId}
                maxLength={300}
                onChange={(e) => setQ(qi, { promptId: e.target.value })}
              />
              <Input
                aria-label={`Jawaban soal ${qi + 1}`}
                placeholder="Kata persis seperti di teks"
                value={q.answer}
                maxLength={60}
                onChange={(e) => setQ(qi, { answer: e.target.value })}
              />
            </>
          ) : (
            <Input
              aria-label={`Penjelasan soal ${qi + 1}`}
              placeholder="Penjelasan (bahasa Indonesia)"
              value={q.explanationId}
              maxLength={400}
              onChange={(e) => setQ(qi, { explanationId: e.target.value })}
            />
          )}
        </fieldset>
      ))}

      <div className="flex flex-wrap gap-3">
        <Button type="submit" variant="green" disabled={saving}>
          {saving ? "Menyimpan…" : "Simpan"}
        </Button>
        <Button onClick={onCancel}>Batal</Button>
      </div>
    </form>
  );
};

const Preview = ({ text }: { text: ReadingText }) => (
  <div className="flex flex-col gap-3">
    {text.paragraphs.map((p, i) => (
      <div key={i} className="flex flex-col gap-1">
        <p className="m-0 text-[15px] leading-[22px] text-ink">{p.en}</p>
        <p className="m-0 text-[13px] leading-[19px] text-ink-2">{p.id}</p>
      </div>
    ))}
    <span className="text-[13px] font-semibold text-ink-2">
      Kata target: {text.targetWordsUsed.join(", ") || "—"}
    </span>
    {!!text.glossary.length && (
      <span className="text-[13px] font-semibold text-ink-2">
        Glosarium:{" "}
        {text.glossary.map((g) => `${g.word} (${g.meaningId})`).join(", ")}
      </span>
    )}
    {text.questions.map((q, qi) => (
      <div key={qi} className="flex flex-col gap-1">
        <span className="text-[14px] font-semibold text-ink">
          {qi + 1}.{" "}
          {q.type === "mcq"
            ? q.question
            : q.type === "true_false"
              ? `B/S: ${q.statement}`
              : q.promptId}
        </span>
        {q.type === "mcq" &&
          q.options.map((o, oi) => (
            <span
              key={oi}
              className={classNames(
                "pl-4 text-[14px]",
                oi === q.answerIndex ? "font-semibold text-ok" : "text-ink-2",
              )}
            >
              {LETTERS[oi]}. {o}
              {oi === q.answerIndex && " ✓"}
            </span>
          ))}
        {q.type === "true_false" && (
          <span className="pl-4 text-[14px] font-semibold text-ok">
            Kunci: {q.answer ? "Benar" : "Salah"}
          </span>
        )}
        {q.type === "find_word" ? (
          <span className="pl-4 text-[14px] font-semibold text-ok">
            Jawaban: {q.answer}
          </span>
        ) : (
          <span className="pl-4 text-[13px] text-ink-3">{q.explanationId}</span>
        )}
      </div>
    ))}
  </div>
);

// Admin › Kelola › Bacaan: the texts the server writes each day (one per
// level and goal), published right away. Here they can be checked, edited,
// hidden or deleted.
const ReadingManager = () => {
  const [level, setLevel] = useState<LevelId>("pre");
  const [editing, setEditing] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const R = useAdminReading(level);
  const texts = R.texts ?? [];
  const published = texts.filter((t) => t.status === "published").length;

  const publish = async (t: ReadingText) => {
    if (t.status === "published") {
      R.setPublished({ id: t.id, published: false }).catch(() => {});
      return;
    }
    // One published text per day and goal: the old one is hidden first.
    const other = texts.find(
      (x) =>
        x.id !== t.id &&
        x.day === t.day &&
        (x.goal ?? null) === (t.goal ?? null) &&
        x.status === "published",
    );
    if (other) {
      const ok = await confirmDialog({
        title: "Ganti bacaan hari ini?",
        message: `"${other.title}" sudah terbit untuk hari dan tujuan yang sama. Yang lama disembunyikan, lalu "${t.title}" diterbitkan.`,
        confirmLabel: "Ganti",
      });
      if (!ok) return;
    }
    if (t.warnings.length) {
      const ok = await confirmDialog({
        title: "Yakin terbitkan?",
        message:
          "Bacaan ini belum memenuhi syarat: " +
          t.warnings.map(warningText).join(" ") +
          " Pelajar akan langsung melihatnya.",
        confirmLabel: "Terbitkan",
      });
      if (!ok) return;
    }
    try {
      if (other) await R.setPublished({ id: other.id, published: false });
      await R.setPublished({
        id: t.id,
        published: true,
        force: t.warnings.length > 0,
      });
    } catch {
      /* the toast says why */
    }
  };

  const remove = async (t: ReadingText) => {
    const ok = await confirmDialog({
      title: `Hapus "${t.title}"?`,
      message:
        "Bacaan ini dihapus. Server membuat penggantinya untuk hari itu dalam satu jam.",
      confirmLabel: "Hapus",
      tone: "danger",
    });
    if (ok) R.remove(t.id).catch(() => {});
  };

  return (
    <section className="flex flex-col gap-5">
      <Card tone="line" pad="lg" className="gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Level">
          {LEVEL_OPTIONS.map((l) => (
            <Pill
              key={l.id}
              size="sm"
              on={level === l.id}
              onClick={() => {
                setLevel(l.id);
                setEditing(null);
              }}
            >
              {l.label}
            </Pill>
          ))}
        </div>
        <span className="text-[13px] leading-[18px] font-medium text-ink-2">
          Server membuat satu bacaan untuk setiap level dan tujuan belajar
          setiap hari (WIB) dan langsung menerbitkannya. Pelajar melihat bacaan
          minggu ini (Senin–Minggu); bacaan minggu lalu dihapus otomatis. Hapus
          = dibuat ulang dalam satu jam; sembunyikan = hari itu kosong.
        </span>
        <span className="text-sm font-semibold text-ink-2" aria-live="polite">
          Minggu ini: {published} terbit · {texts.length - published}{" "}
          disembunyikan
        </span>
      </Card>

      {R.isLoading ? (
        <span className="text-sm font-semibold text-ink-2">Memuat…</span>
      ) : R.isError ? (
        <span className="text-sm font-semibold text-bad" role="alert">
          Daftar bacaan gagal dimuat.
        </span>
      ) : !texts.length ? (
        <Card tone="dashed">
          <span className="text-sm font-semibold text-ink-2">
            Belum ada bacaan minggu ini. Server membuatnya otomatis, paling
            lambat satu jam lagi.
          </span>
        </Card>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {texts.map((t) => (
            <li key={t.id}>
              <Card className="gap-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-[15px] font-bold text-ink">
                      {t.title}
                    </span>
                    <span className="text-[13px] font-medium text-ink-2">
                      {t.day} · {t.wordCount} kata · {untukTujuan(t.goal)} ·{" "}
                      {t.createdBy ?? "—"}
                    </span>
                  </div>
                  <span
                    className={classNames(
                      "rounded-full border-2 px-2.5 py-0.5 text-[12px] font-semibold",
                      t.status === "published"
                        ? "border-ok-line bg-ok-bg text-ok"
                        : "border-line bg-sunken text-ink-2",
                    )}
                  >
                    {t.status === "published" ? "Terbit" : "Disembunyikan"}
                  </span>
                </div>

                {!!t.warnings.length && (
                  <div
                    className="flex items-start gap-2 rounded-lg border-2 border-bad-line bg-bad-bg px-3 py-2"
                    aria-label="Peringatan"
                  >
                    <LuTriangleAlert
                      aria-hidden
                      size={18}
                      className="mt-0.5 shrink-0 text-bad"
                    />
                    <ul className="m-0 flex list-none flex-col gap-0.5 p-0 text-[13px] leading-[18px] font-semibold text-ink">
                      {t.warnings.map((w, i) => (
                        <li key={i}>{warningText(w)}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {editing === t.id && (
                  <Modal
                    label={`Ubah bacaan ${t.title}`}
                    size="lg"
                    onClose={() => setEditing(null)}
                  >
                    <Card pad="lg" className="gap-4">
                      <SectionLabel tone="green">Ubah · {t.title}</SectionLabel>
                      <TextEditor
                        text={t}
                        saving={R.isSaving}
                        onCancel={() => setEditing(null)}
                        onSave={(d) =>
                          void R.update({
                            id: t.id,
                            body: {
                              title: d.title,
                              paragraphs: d.paragraphs,
                              targetWordsUsed: d.targetWords
                                .split(",")
                                .map((w) => w.trim())
                                .filter(Boolean),
                              glossary: d.glossary.filter(
                                (g) => g.word.trim() && g.meaningId.trim(),
                              ),
                              questions: d.questions,
                            },
                          })
                            .then(() => setEditing(null))
                            .catch(() => {})
                        }
                      />
                    </Card>
                  </Modal>
                )}
                {open === t.id && (
                  <Modal
                    label={`Isi bacaan ${t.title}`}
                    size="lg"
                    onClose={() => {
                      stopSpeaking();
                      setOpen(null);
                    }}
                  >
                    <Card pad="lg" className="gap-3">
                      <SectionLabel tone="green">Isi · {t.title}</SectionLabel>
                      <Preview text={t} />
                      <Button
                        size="sm"
                        className="self-start"
                        onClick={() => {
                          stopSpeaking();
                          setOpen(null);
                        }}
                      >
                        Tutup
                      </Button>
                    </Card>
                  </Modal>
                )}
                <>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      onClick={() =>
                        void speakAll(
                          t.paragraphs.flatMap((p) => splitSentences(p.en)),
                        )
                      }
                    >
                      Putar
                    </Button>
                    <Button
                      size="sm"
                      aria-haspopup="dialog"
                      onClick={() => {
                        stopSpeaking();
                        setOpen(t.id);
                      }}
                    >
                      Lihat isi
                    </Button>
                    <Button
                      size="sm"
                      aria-haspopup="dialog"
                      onClick={() => setEditing(t.id)}
                    >
                      Ubah
                    </Button>
                    <Button
                      size="sm"
                      variant={t.status === "published" ? "outline" : "green"}
                      disabled={R.busyId === t.id}
                      onClick={() => void publish(t)}
                    >
                      {t.status === "published" ? "Sembunyikan" : "Terbitkan"}
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      disabled={R.busyId === t.id}
                      onClick={() => void remove(t)}
                    >
                      Hapus
                    </Button>
                  </div>
                </>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default ReadingManager;
