import classNames from "classnames";
import React from "react";
import { LuMic, LuSquare } from "react-icons/lu";

import Button from "@/components/ui/button";
import { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import type { Speaking } from "@/lib/simulasi/ielts.types";
import type { SoalSpeaking } from "@/lib/simulasi/soal-speaking";
import { jam } from "@/lib/simulasi/tampilan-itp";

import { KETIK, TANPA_BANTUAN } from "./BagianWriting";
import { TOMBOL } from "./LayarUjian";

// Isi layar Speaking: penguji bertanya, menjawab, dan Part 2 (persiapan lalu
// bicara). Alurnya di BagianSpeaking.

type Kartu = Speaking["part2"]["kartu"];

/** Isi di tengah kolom sempit; di HP tombolnya menempel di bawah. */
const Kolom = ({
  className,
  aksi,
  children,
}: {
  className: string;
  aksi?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="flex min-h-0 flex-1 flex-col md:overflow-y-auto">
    <div
      className={classNames(
        "max-md:contents md:m-auto md:flex md:flex-col md:gap-[26px] md:py-6",
        className,
      )}
    >
      <div
        className={classNames(
          "flex flex-col items-center gap-[26px] text-center max-md:min-h-0 max-md:flex-1 max-md:overflow-y-auto max-md:px-6 max-md:pb-5",
          aksi ? "max-md:pt-[130px]" : "max-md:pt-[150px]",
        )}
      >
        {children}
      </div>
      {aksi && <Kaki>{aksi}</Kaki>}
    </div>
  </div>
);

const Kaki = ({ children }: { children: React.ReactNode }) => (
  <div className="flex shrink-0 flex-col max-md:border-t max-md:border-line max-md:bg-surface max-md:px-4 max-md:pt-3 max-md:pb-[max(20px,env(safe-area-inset-bottom))]">
    {children}
  </div>
);

const Utama = ({
  disabled,
  onClick,
  children,
}: {
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <Button
    variant="accent"
    disabled={disabled}
    onClick={onClick}
    className={classNames(TOMBOL, "w-full")}
  >
    {children}
  </Button>
);

const Posisi = ({ soal }: { soal: SoalSpeaking }) => (
  <span className="text-[14.5px] leading-5 font-bold text-ink-2">
    Question {soal.ke} of {soal.dari}
  </span>
);

const ANGKA =
  "text-[38px] leading-[44px] font-extrabold tabular-nums tracking-normal";
const BULAT =
  "flex size-[76px] shrink-0 items-center justify-center rounded-full bg-bad text-on-accent";
const KEDIP = "animate-[rec-pulse_2s_infinite]";

/** Tanda merekam, waktunya, dan kapan berhenti sendiri. */
export const Merekam = ({
  jalan,
  detik,
  batas,
  mundur,
  onStop,
}: {
  jalan: boolean;
  detik: number;
  batas: number;
  /** iBT: angkanya sisa waktu. */
  mundur?: boolean;
  /** Part 2: tandanya juga tombol berhenti. */
  onStop?: () => void;
}) => (
  <div className="flex flex-col items-center gap-3.5 text-center">
    {onStop ? (
      <button
        type="button"
        aria-label="Stop recording"
        disabled={!jalan}
        onClick={onStop}
        className={classNames(
          BULAT,
          "cursor-pointer focus-ring disabled:cursor-default disabled:opacity-50",
          jalan && KEDIP,
        )}
      >
        <LuSquare aria-hidden size={20} />
      </button>
    ) : (
      <span
        aria-hidden
        className={classNames(BULAT, jalan ? KEDIP : "opacity-50")}
      >
        <LuMic size={24} />
      </span>
    )}
    <span
      role="timer"
      aria-label={mundur ? "Time left" : "Recording time"}
      className={ANGKA}
    >
      {jam(
        (mundur ? Math.max(0, batas - detik) : Math.min(detik, batas)) * 1000,
      )}
    </span>
    <span
      role="status"
      className="inline-flex items-center gap-2 leading-5 font-semibold text-ink-2 tabular-nums"
    >
      <span
        aria-hidden
        className={classNames(
          "size-2 rounded-full bg-bad",
          jalan ? KEDIP : "opacity-50",
        )}
      />
      {jalan
        ? `Recording, stops at ${jam(mundur ? 0 : batas * 1000)}`
        : "Starting the microphone"}
    </span>
  </div>
);

export const PengujiBicara = ({
  soal,
  siap,
}: {
  soal: SoalSpeaking;
  /** Lama persiapan Part 2, detik. */
  siap: number;
}) => (
  <Kolom className="md:w-[460px]">
    <PulseOrb size={104} playing />
    <div className="flex flex-col gap-1.5">
      <h1 className="m-0 text-xl leading-[27px] font-bold max-md:font-extrabold">
        The examiner is speaking
      </h1>
      <p className="m-0 text-ink-2">
        {soal.part === 2
          ? `Listen to the instructions. After that you have ${siap === 60 ? "one minute" : `${siap} seconds`} to prepare.`
          : "Listen to the question, then answer. Recording starts on its own when the question ends."}
      </p>
    </div>
    {soal.part !== 2 && <Posisi soal={soal} />}
  </Kolom>
);

export const Menjawab = ({
  soal,
  jalan,
  detik,
  terakhir,
  onSelesai,
}: {
  soal: SoalSpeaking;
  jalan: boolean;
  detik: number;
  /** Pertanyaan terakhir tes ini. */
  terakhir: boolean;
  onSelesai: () => void;
}) => (
  <Kolom
    className="md:w-[360px]"
    aksi={
      <Utama disabled={!jalan} onClick={onSelesai}>
        {terakhir ? "Finish Speaking" : "Next question"}
      </Utama>
    }
  >
    <Posisi soal={soal} />
    <h1 className="m-0 text-[22px] leading-7 font-bold max-md:font-extrabold">
      Answer now
    </h1>
    <Merekam jalan={jalan} detik={detik} batas={soal.detik} />
    <p className="m-0 text-[14.5px] leading-[21px] text-ink-2">
      {terakhir
        ? "Finished early? You can end the test now."
        : "Finished early? Go to the next question."}
    </p>
  </Kolom>
);

const KartuTopik = ({ kartu }: { kartu: Kartu }) => (
  <div className="flex shrink-0 flex-col gap-3 rounded-xl border border-line bg-surface p-5 md:p-7">
    <h1 className="m-0 text-[19px] leading-[26px] font-extrabold md:text-[22px] md:leading-[30px] md:font-bold">
      {kartu.judul}
    </h1>
    <p className="m-0 text-[15.5px] leading-[22px] text-ink-2">
      You should say:
    </p>
    <ul className="m-0 list-disc pl-5 text-base leading-7">
      {kartu.poin.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
    <p className="m-0 text-base leading-6">{kartu.akhir}</p>
  </div>
);

/** Kartu di kiri, waktu dan tombol di kanan; di HP bersusun. */
const DuaKolom = ({
  kiri,
  kanan,
  aksi,
  renggang,
}: {
  kiri: React.ReactNode;
  kanan: React.ReactNode;
  aksi: React.ReactNode;
  /** HP: waktunya di dasar layar, bukan tepat di bawah kartunya. */
  renggang?: boolean;
}) => (
  <div className="flex min-h-0 flex-1 flex-col md:overflow-y-auto">
    <div className="max-md:contents md:m-auto md:grid md:w-full md:grid-cols-[minmax(0,1fr)_320px] md:items-center md:gap-10 md:px-8 md:py-6 lg:max-w-[1280px] lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14 lg:px-[120px]">
      <div
        className={classNames(
          "max-md:flex max-md:min-h-0 max-md:flex-1 max-md:flex-col max-md:overflow-y-auto max-md:px-4 md:contents",
          renggang
            ? "max-md:justify-between max-md:gap-5 max-md:py-[18px]"
            : "max-md:gap-3.5 max-md:py-4",
        )}
      >
        {kiri}
        <div className="flex shrink-0 flex-col md:gap-6">
          {kanan}
          <div className="max-md:hidden">{aksi}</div>
        </div>
      </div>
      <div className="md:hidden">
        <Kaki>{aksi}</Kaki>
      </div>
    </div>
  </div>
);

export const Persiapan = ({
  kartu,
  coretan,
  sisa,
  onCoret,
  onMulai,
}: {
  kartu: Kartu;
  coretan: string;
  /** Milidetik. */
  sisa: number;
  onCoret: (isi: string) => void;
  onMulai: () => void;
}) => (
  <DuaKolom
    kiri={
      <div className="flex min-w-0 flex-col gap-3.5 max-md:flex-1 md:gap-4">
        <KartuTopik kartu={kartu} />
        <label className="flex flex-col gap-1.5 text-sm leading-5 font-bold max-md:min-h-[150px] max-md:flex-1">
          Your notes
          <textarea
            value={coretan}
            onChange={(e) => onCoret(e.target.value)}
            className={classNames(
              KETIK,
              "min-h-0 flex-1 px-[18px] py-3.5 font-medium md:h-[184px] md:flex-none",
            )}
            {...TANPA_BANTUAN}
          />
        </label>
      </div>
    }
    kanan={
      <div className="flex flex-col items-center gap-1 text-center">
        <span className="leading-[21px] font-semibold text-ink-2">
          Time to prepare
        </span>
        <span role="timer" aria-label="Time to prepare" className={ANGKA}>
          {jam(sisa)}
        </span>
      </div>
    }
    aksi={<Utama onClick={onMulai}>Start speaking</Utama>}
  />
);

export const BicaraPanjang = ({
  kartu,
  coretan,
  jalan,
  detik,
  batas,
  onSelesai,
}: {
  kartu: Kartu;
  coretan: string;
  jalan: boolean;
  detik: number;
  batas: number;
  onSelesai: () => void;
}) => {
  const catatan = coretan
    .split("\n")
    .map((b) => b.trim())
    .filter(Boolean)
    .join(" · ");
  return (
    <DuaKolom
      renggang
      kiri={
        <div className="flex min-w-0 flex-col gap-3 md:gap-4">
          <KartuTopik kartu={kartu} />
          {catatan && (
            <div className="rounded-md bg-sunken px-4 py-3.5">
              <h2 className="m-0 text-[13px] leading-[18px] font-bold text-ink-2">
                Your notes
              </h2>
              <p className="m-0 wrap-anywhere">{catatan}</p>
            </div>
          )}
        </div>
      }
      kanan={
        <Merekam jalan={jalan} detik={detik} batas={batas} onStop={onSelesai} />
      }
      aksi={
        <Utama disabled={!jalan} onClick={onSelesai}>
          Finish speaking
        </Utama>
      }
    />
  );
};
