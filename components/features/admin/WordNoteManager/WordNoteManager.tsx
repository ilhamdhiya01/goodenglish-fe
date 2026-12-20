"use client";

import classNames from "classnames";
import React, { useState } from "react";

import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FieldLabel from "@/components/ui/field-label";
import Input from "@/components/ui/input";
import { FIELD_CLASS } from "@/components/ui/input/Input";
import Pill from "@/components/ui/pill";
import SectionLabel from "@/components/ui/section-label";
import { LEVEL_OPTIONS } from "@/const/access.constant";
import { useAdminWordNotes } from "@/lib/hooks/reading/useReading";
import type { SavedWordNote } from "@/lib/types/reading.types";
import type { LevelId } from "@/lib/types/session.types";
import type { WordNote } from "@/lib/types/vocab.types";
import { confirmDialog } from "@/stores/useConfirmStore";

// One line per item, its parts split by " | ".
const toLines = (rows: string[][] | undefined) =>
  (rows ?? []).map((r) => r.filter(Boolean).join(" | ")).join("\n");
const fromLines = (text: string, parts: number) =>
  text
    .split("\n")
    .map((l) => l.split("|").map((x) => x.trim()))
    .filter((r) => r.length >= 2 && r[0] && r[1])
    .map((r) => r.slice(0, parts));

const Row = ({
  n,
  onSave,
  onRemove,
  saving,
}: {
  n: SavedWordNote;
  onSave: (body: { needsNote?: boolean; note?: WordNote }) => void;
  onRemove: () => void;
  saving: boolean;
}) => {
  const [edit, setEdit] = useState(false);
  const [core, setCore] = useState(n.note?.core ?? "");
  const [forms, setForms] = useState(toLines(n.note?.forms));
  const [use, setUse] = useState(toLines(n.note?.use));
  const [traps, setTraps] = useState(
    toLines(n.note?.traps as string[][] | undefined),
  );
  const area = (
    label: string,
    value: string,
    set: (v: string) => void,
    rows = 3,
  ) => (
    <FieldLabel label={label}>
      <textarea
        aria-label={label}
        rows={rows}
        value={value}
        onChange={(e) => set(e.target.value)}
        className={classNames(FIELD_CLASS, "min-h-16 resize-y")}
      />
    </FieldLabel>
  );

  return (
    <li className="flex flex-col gap-2 border-b-2 border-line py-3 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-[15px] font-semibold text-ink">
          {n.lemma}
          <span className="font-semibold text-ink"> = {n.meaningId}</span>
          <span className="text-[13px] font-semibold text-ink-2">
            {" "}
            · {n.needsNote ? "ada penjelasan" : "tidak perlu penjelasan"}
          </span>
        </span>
        {!edit && (
          <span className="flex gap-2">
            {n.needsNote && (
              <Button size="sm" variant="outline" onClick={() => setEdit(true)}>
                Ubah
              </Button>
            )}
            <Button size="sm" variant="outline" onClick={onRemove}>
              Hapus
            </Button>
          </span>
        )}
      </div>
      {!edit && n.needsNote && n.note && (
        <span className="text-[13px] leading-[18px] text-ink-2">
          {n.note.core}
        </span>
      )}
      {edit && (
        <div className="flex flex-col gap-2">
          {area("Inti penjelasan", core, setCore, 4)}
          {area("Bentuk (Inggris | arti), satu per baris", forms, setForms)}
          {area("Contoh (kalimat | terjemahan), satu per baris", use, setUse)}
          {area(
            "Jebakan (salah | benar | alasan), satu per baris",
            traps,
            setTraps,
          )}
          <span className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="green"
              disabled={saving || !core.trim()}
              onClick={() => {
                onSave({
                  note: {
                    core: core.trim(),
                    forms: fromLines(forms, 2) as [string, string][],
                    use: fromLines(use, 2) as [string, string][],
                    traps: fromLines(traps, 3) as [string, string, string?][],
                  },
                });
                setEdit(false);
              }}
            >
              Simpan
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={saving}
              onClick={() => {
                onSave({ needsNote: false });
                setEdit(false);
              }}
            >
              Tidak perlu penjelasan
            </Button>
            <Button size="sm" variant="outline" onClick={() => setEdit(false)}>
              Batal
            </Button>
          </span>
        </div>
      )}
    </li>
  );
};

// Admin › Kelola › Bacaan › Penjelasan kata: explanations the AI wrote for
// words learners saved (one per word, meaning and level), to correct one,
// mark it as not needed, or remove it so the AI writes it again. Cards
// already saved keep their own copy.
const WordNoteManager = () => {
  const [level, setLevel] = useState<LevelId>("pre");
  const [q, setQ] = useState("");
  const N = useAdminWordNotes(level, q);
  const list = N.notes ?? [];

  const remove = async (n: SavedWordNote) => {
    const ok = await confirmDialog({
      title: `Hapus penjelasan "${n.lemma}"?`,
      message:
        "Pelajar berikutnya yang menyimpan kata ini dengan arti yang sama akan mendapat penjelasan baru dari AI. Kartu yang sudah tersimpan tidak berubah.",
      confirmLabel: "Hapus",
      tone: "danger",
    });
    if (ok) N.remove(n.id).catch(() => {});
  };

  return (
    <Card pad="lg" className="gap-4">
      <div className="flex flex-col gap-1">
        <SectionLabel tone="green">Penjelasan kata dari AI</SectionLabel>
        <span className="text-sm leading-5 text-ink-2">
          Penjelasan untuk kata yang disimpan pelajar dari Bacaan. Ubah yang
          kurang tepat, tandai tidak perlu, atau hapus supaya dibuat ulang.
          Perubahan berlaku untuk kartu yang disimpan setelahnya.
        </span>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Level">
        {LEVEL_OPTIONS.map((l) => (
          <Pill key={l.id} on={level === l.id} onClick={() => setLevel(l.id)}>
            {l.label}
          </Pill>
        ))}
      </div>
      <FieldLabel label="Cari kata">
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="mis. lift"
        />
      </FieldLabel>
      {N.isLoading ? (
        <span className="text-[13px] font-semibold text-ink-2">Memuat…</span>
      ) : N.isError ? (
        <span className="text-sm font-semibold text-bad">
          Gagal memuat penjelasan kata.
        </span>
      ) : list.length === 0 ? (
        <span className="text-sm font-semibold text-ink-2">
          Belum ada penjelasan kata di level ini.
        </span>
      ) : (
        <ul aria-label="Penjelasan kata tersimpan" className="flex flex-col">
          {list.map((n) => (
            <Row
              key={`${n.id}:${n.updatedAt}`}
              n={n}
              saving={N.isSaving}
              onSave={(body) =>
                void N.update({ id: n.id, body }).catch(() => {})
              }
              onRemove={() => void remove(n)}
            />
          ))}
        </ul>
      )}
    </Card>
  );
};

export default WordNoteManager;
