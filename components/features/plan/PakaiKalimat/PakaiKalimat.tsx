"use client";

import React, { useMemo, useState } from "react";

import Correction from "@/components/shared/patterns/correction";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import { FIELD_CLASS } from "@/components/ui/input/Input";
import SectionLabel from "@/components/ui/section-label";
import { accessErrorText } from "@/const/access.constant";
import { RENCANA } from "@/const/rencana.config";
import { laporAktivitas } from "@/lib/rencana/lapor";
import type { DataJenis } from "@/lib/rencana/rencana.contract";
import type { LevelId } from "@/lib/types/session.types";
import type { SentenceCheck } from "@/services/ai.service";
import { checkSentences } from "@/services/rencana.service";
import { useLaporanStore } from "@/stores/useLaporanStore";

// Kept under the server's 2000-character limit for `data`.
const potong = (t: string | undefined, max: number) => (t ?? "").slice(0, max);

// Langkah "Pakai": three sentences of the learner's own, checked by the AI
// in one call (one Tanya AI question). Every checked sentence is reported;
// the step counts them, right or wrong — using the language is the point.
// The sentence and its correction travel in the report, so today's results
// come back after a reload (and on another device).
const PakaiKalimat = ({
  level,
  sudah,
  T,
  inline,
  onBusy,
}: {
  /** Under the orbit's Pakai step (≥700px): no box or heading of its own
   * (the step names it), one-line fields that grow with the sentence. */
  inline?: boolean;
  level: LevelId;
  /** Sentences already checked today. */
  sudah: number;
  /** Today (study day). */
  T: number;
  /** While the AI checks (Rencana turns its Gegi to "berpikir"). */
  onBusy?: (busy: boolean) => void;
}) => {
  const n = RENCANA.kalimatHarian;
  const [teks, setTeks] = useState<string[]>(() => Array(n).fill(""));
  const items = useLaporanStore((s) => s.items);
  const hasil = useMemo(
    () =>
      items.flatMap((l) => {
        if (l.jenis !== "kalimat_dicek" || l.day !== T) return [];
        const d = l.data as Partial<DataJenis["kalimat_dicek"]> | null;
        return d?.sumber === "rencana" && d.kalimat ? [{ id: l.id, ...d }] : [];
      }),
    [items, T],
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const isi = teks.map((t) => t.trim()).filter(Boolean);

  const cek = async () => {
    setBusy(true);
    onBusy?.(true);
    setError("");
    try {
      const r = await checkSentences({ sentences: isi, level });
      r.data.checks.forEach((c: SentenceCheck) =>
        laporAktivitas("kalimat_dicek", {
          data: {
            benar: c.isCorrect,
            sumber: "rencana",
            kalimat: potong(c.original, 300),
            ...(c.isCorrect
              ? {}
              : {
                  koreksi: potong(c.corrected, 300),
                  alasan: potong(c.explanationId, 1000),
                }),
          },
        }),
      );
      setTeks(Array(n).fill(""));
    } catch (e) {
      setError(accessErrorText((e as Error).message));
    } finally {
      setBusy(false);
      onBusy?.(false);
    }
  };

  const results = (
    <>
      {error && (
        <span role="alert" className="text-sm font-semibold text-bad">
          {error}
        </span>
      )}
      {hasil.length > 0 && (
        <div className="flex flex-col gap-2" role="status">
          <SectionLabel>Sudah dicek hari ini</SectionLabel>
          {hasil.map((c) =>
            c.benar ? (
              <Correction key={c.id} right={c.kalimat} why="Sudah benar." />
            ) : (
              <Correction
                key={c.id}
                wrong={c.kalimat}
                right={c.koreksi ?? ""}
                speak={c.koreksi}
                why={c.alasan ?? ""}
              />
            ),
          )}
        </div>
      )}
    </>
  );
  const setAt = (i: number, v: string) =>
    setTeks((cur) => cur.map((x, j) => (j === i ? v : x)));

  if (inline)
    return (
      <div
        id="pakai"
        className="mx-auto flex w-full max-w-[520px] scroll-mt-24 flex-col gap-2 text-left"
      >
        {teks.map((t, i) => (
          <label
            key={i}
            className="flex items-start gap-2.5 rounded-lg border border-line bg-surface px-3 py-2 focus-within:border-ink-3"
          >
            <span
              aria-hidden
              className="w-3 pt-px text-[12px] leading-[22px] font-bold text-ink-3 tabular-nums"
            >
              {i + 1}
            </span>
            <textarea
              aria-label={`Kalimat ${i + 1}`}
              rows={1}
              maxLength={300}
              value={t}
              placeholder={`Kalimat ${i + 1} dalam bahasa Inggris`}
              onChange={(e) => setAt(i, e.target.value)}
              className="field-sizing-content max-h-28 min-w-0 flex-1 resize-none border-0 bg-transparent p-0 text-[13.5px] leading-[22px] text-ink outline-none placeholder:text-ink-3"
            />
          </label>
        ))}
        <Button
          variant="dark"
          className="mt-1 min-w-[180px] self-center"
          disabled={busy || isi.length === 0}
          onClick={() => void cek()}
        >
          {busy ? "Mengecek…" : "Cek dengan AI"}
        </Button>
        {results}
      </div>
    );

  return (
    <Card id="pakai" section className="scroll-mt-24 gap-3">
      <SectionLabel tone="green">
        Pakai · {Math.min(sudah, n)}/{n} kalimat hari ini
      </SectionLabel>
      <span className="text-[14px] leading-[19px] text-ink-2">
        Tulis kalimatmu sendiri dalam bahasa Inggris, bebas tentang apa saja
        (pakai kata minggu ini kalau bisa). Ketiganya dicek sekaligus.
      </span>
      {teks.map((t, i) => (
        <textarea
          key={i}
          aria-label={`Kalimat ${i + 1}`}
          rows={2}
          maxLength={300}
          value={t}
          placeholder={`Kalimat ${i + 1}`}
          onChange={(e) => setAt(i, e.target.value)}
          className={`${FIELD_CLASS} min-h-12 resize-y`}
        />
      ))}
      <Button
        variant="green"
        className="self-start max-md:w-full"
        disabled={busy || isi.length === 0}
        onClick={() => void cek()}
      >
        {busy ? "Mengecek…" : "Cek dengan AI"}
      </Button>
      {results}
    </Card>
  );
};

export default PakaiKalimat;
