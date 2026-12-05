"use client";

import classNames from "classnames";
import Link from "next/link";
import React from "react";
import { LuCheck, LuChevronRight, LuSlidersHorizontal } from "react-icons/lu";

import Button from "@/components/ui/button";
import IconButton from "@/components/ui/icon-button";
import ProgressBar from "@/components/ui/progress-bar";
import TextButton from "@/components/ui/text-button";
import type { HasilHari, StatusLangkah } from "@/lib/rencana/evaluasi";

interface PlanTodayProps {
  /** "Kamis · Minggu 1 · Present Simple". */
  label: string;
  title: string;
  hari: HasilHari;
  durasi: number;
  streak: number;
  onOpen: (l: StatusLangkah) => void;
  onSkip: (l: StatusLangkah) => void;
  onAtur: () => void;
  /** Under the day's progress (the "Pasang GoodEnglish" card). */
  notice?: React.ReactNode;
}

const judulOf = (l: StatusLangkah) =>
  l.progres && !l.selesai
    ? `${l.judul} · ${l.progres.n}/${l.progres.dari}`
    : l.judul;

// "Tidak ada bahan? Satu set Dikte →" and "… · lewati", under a step.
const Extras = ({
  l,
  onSkip,
  className,
}: {
  l: StatusLangkah;
  onSkip: (l: StatusLangkah) => void;
  className?: string;
}) =>
  !l.selesai && (l.alternatif || l.bolehLewati) ? (
    <div className={classNames("flex flex-wrap gap-x-4 gap-y-1", className)}>
      {l.alternatif && (
        <Link
          href={l.alternatif.tautan}
          className="flex min-h-11 items-center text-sm font-bold text-link underline decoration-link-line decoration-2 underline-offset-[3px] focus-ring"
        >
          {l.alternatif.judul} →
        </Link>
      )}
      {l.bolehLewati && (
        <TextButton className="min-h-11" onClick={() => onSkip(l)}>
          Semua kata minggu ini sudah ditandai · lewati
        </TextButton>
      )}
    </div>
  ) : null;

// Phone Rencana (mock HP): the day's head with Atur, progress, the step to
// do now as one card with its button, and the other steps as rows. Each
// step stays one item of the "Langkah hari ini" list, as on wider screens.
const PlanToday = ({
  label,
  title,
  hari,
  durasi,
  streak,
  onOpen,
  onSkip,
  onAtur,
  notice,
}: PlanTodayProps) => {
  const next = hari.berikutnya;

  return (
    <div className="flex flex-col gap-5 md:hidden">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="text-[13px] font-semibold text-ink-2">{label}</span>
          <h2 className="m-0 font-display text-2xl leading-[30px] [font-weight:var(--display-weight)] text-ink flat:font-extrabold">
            {title}
          </h2>
        </div>
        <IconButton
          data-guide="durasi"
          aria-label="Atur hari ini"
          aria-haspopup="dialog"
          onClick={onAtur}
          className="rounded-md flat:border flat:border-line!"
        >
          <LuSlidersHorizontal aria-hidden size={20} />
        </IconButton>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between gap-3 text-[13px] font-bold text-ink-2">
          <span>
            {hari.selesai} dari {hari.jumlah} langkah
            {!hari.akhirPekan && ` · ${durasi} menit`}
          </span>
          <span>Streak {streak} hari</span>
        </div>
        <ProgressBar
          pct={hari.jumlah ? (hari.selesai / hari.jumlah) * 100 : 0}
          name={`${hari.selesai} dari ${hari.jumlah} langkah hari ini`}
        />
      </div>
      {notice}

      {!next && (
        <div className="flex flex-col gap-1 rounded-xl bg-ok-bg p-[18px]">
          <span className="text-xl leading-[26px] font-extrabold text-ink">
            Selesai untuk hari ini.
          </span>
          <span className="text-sm text-ink-2">Sampai besok.</span>
        </div>
      )}

      <ol
        aria-label="Langkah hari ini"
        data-guide={next ? undefined : "langkah-hari-ini"}
        className="m-0 flex list-none flex-col p-0"
      >
        {hari.langkah.map((l, i) =>
          l === next ? (
            <li key={l.id} className="flex flex-col gap-5 pb-1">
              <div
                data-guide="langkah-hari-ini"
                className="flex flex-col gap-3.5 rounded-xl bg-accent-tint p-[18px]"
              >
                {/* The title first in the text, the label shown above it. */}
                <span className="flex flex-col gap-1">
                  <span className="text-xl leading-[26px] font-extrabold text-ink">
                    {judulOf(l)}
                  </span>
                  <span className="order-first text-[13px] font-extrabold text-accent-edge">
                    Langkah {i + 1} · sekarang
                  </span>
                  <span className="text-sm leading-5 text-ink-2">{l.isi}</span>
                </span>
                <Button
                  variant="green"
                  size="lg"
                  className="w-full"
                  data-guide="langkah-pertama"
                  onClick={() => onOpen(l)}
                >
                  Mulai {l.judul}
                </Button>
                <Extras l={l} onSkip={onSkip} className="-my-2" />
              </div>
              {i < hari.langkah.length - 1 && (
                <span className="text-[13px] font-extrabold text-ink-2">
                  Setelah itu
                </span>
              )}
            </li>
          ) : (
            <li
              key={l.id}
              className="border-b-2 border-line last:border-b-0 flat:border-b"
            >
              <Row l={l} no={i + 1} onOpen={onOpen} />
              <Extras l={l} onSkip={onSkip} className="pb-2 pl-[42px]" />
            </li>
          ),
        )}
      </ol>
    </div>
  );
};

// One step that isn't the current one: done (✓, "Selesai") or still to do
// (number, chevron; opens the step).
const Row = ({
  l,
  no,
  onOpen,
}: {
  l: StatusLangkah;
  no: number;
  onOpen: (l: StatusLangkah) => void;
}) => {
  const body = (
    <>
      <span
        aria-hidden
        className={classNames(
          "flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold",
          l.selesai ? "bg-ok-bg text-ok" : "bg-sunken text-ink-2",
        )}
      >
        {l.selesai ? <LuCheck size={16} /> : no}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span
          className={classNames(
            "text-[15px] leading-[22px] font-bold",
            l.selesai ? "text-ink-2" : "text-ink",
          )}
        >
          {judulOf(l)}
        </span>
        <span className="text-[13px] leading-[18px] text-ink-2">{l.isi}</span>
      </span>
    </>
  );
  const cls =
    "box-content! flex min-h-[60px] w-full items-center gap-3.5 py-2 text-left";
  if (l.selesai)
    return (
      <div className={cls}>
        {body}
        <span className="shrink-0 text-[13px] font-bold text-ok">Selesai</span>
      </div>
    );
  return (
    <button
      type="button"
      onClick={() => onOpen(l)}
      className={classNames(cls, "cursor-pointer focus-ring")}
    >
      {body}
      <LuChevronRight aria-hidden size={18} className="shrink-0 text-ink-2" />
    </button>
  );
};

export default PlanToday;
