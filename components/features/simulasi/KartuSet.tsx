import classNames from "classnames";
import React from "react";
import { LuCheck } from "react-icons/lu";

import { TEBAL } from "./Bagian";

const BULAT = [44, 57, 70, 83].flatMap((x) => [
  { x, y: 46 },
  { x, y: 59 },
]);

/** Lembar jawaban: kosong dengan pensil, atau terisi dengan bintang. */
const Lembar = ({ no, selesai }: { no: number; selesai: boolean }) => (
  <svg
    aria-hidden
    viewBox="0 0 150 80"
    className="h-[51px] w-24 max-md:mr-5 md:h-20 md:w-[150px]"
  >
    <rect
      className="fill-surface stroke-line"
      x="31"
      y="6"
      width="68"
      height="68"
      rx="8"
      strokeWidth="1.5"
    />
    <text
      className="fill-ink"
      x="46"
      y="32"
      textAnchor="middle"
      fontSize="20"
      fontWeight="800"
    >
      {no}
    </text>
    <rect
      className="fill-control/60"
      x="60"
      y="18"
      width="28"
      height="5"
      rx="2.5"
    />
    <rect className="fill-line" x="60" y="27" width="18" height="4" rx="2" />
    {BULAT.map(({ x, y }) => {
      const terisi =
        selesai && ((x === 57 && y === 46) || (x === 83 && y === 59));
      return (
        <circle
          key={`${x}-${y}`}
          className={
            terisi
              ? "fill-accent stroke-accent"
              : "fill-surface stroke-control/60"
          }
          cx={x}
          cy={y}
          r="4.2"
          strokeWidth="1.4"
        />
      );
    })}
    {selesai ? (
      <>
        <circle className="fill-ilustrasi" cx="112" cy="56" r="14" />
        <path
          className="fill-ink"
          d="M112 47.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"
        />
      </>
    ) : (
      <g transform="rotate(32 112 50)">
        <rect
          className="fill-accent"
          x="107"
          y="26"
          width="10"
          height="7"
          rx="2"
        />
        <rect
          className="fill-ilustrasi"
          x="107"
          y="33"
          width="10"
          height="29"
        />
        <path className="fill-ink" d="M107 62h10l-5 10z" />
      </g>
    )}
  </svg>
);

interface KartuSetProps {
  no: number;
  on: boolean;
  /** Ujian penuhnya sudah selesai. */
  selesai: boolean;
  /** "490–500"; kosong kalau skornya belum ada. */
  skor: string | null;
  ulangan: boolean;
  onPilih: () => void;
}

// Kartu satu set, gaya Pilihan (Ganti tujuan belajar) dengan gambar di atas.
// Tiga kartu tetap sejajar di HP.
const KartuSet = ({
  no,
  on,
  selesai,
  skor,
  ulangan,
  onPilih,
}: KartuSetProps) => (
  <button
    type="button"
    aria-pressed={on}
    onClick={onPilih}
    className={classNames(
      "relative flex cursor-pointer flex-col items-stretch overflow-hidden rounded-xl border-2 text-left text-ink focus-ring",
      // Garis tipis di Terang diganti jarak 1px, supaya isinya tidak bergeser.
      on
        ? "border-accent bg-accent-wash"
        : "border-line bg-surface hover:bg-sunken flat:border flat:p-px",
    )}
  >
    <span
      className={classNames(
        "flex h-[72px] items-center justify-center md:h-[104px]",
        on ? "bg-accent-tint" : "bg-sunken",
      )}
    >
      <Lembar no={no} selesai={selesai} />
    </span>
    <span className="flex flex-col gap-px px-[11px] pt-2 pb-2.5 md:px-4 md:pt-[11px] md:pb-[13px]">
      <span className={classNames("text-base leading-[21px]", TEBAL)}>
        Set {no}
      </span>
      {skor ? (
        <span className="text-[13.5px] leading-[19px] font-bold">
          <span className="sr-only">Perkiraan skor </span>
          {skor}
        </span>
      ) : (
        <span className="text-[13.5px] leading-[19px] text-ink-2">
          {selesai ? "Selesai" : "Belum"}
        </span>
      )}
      {ulangan && (
        <span className="text-xs leading-[17px] text-ink-2">Ulangan</span>
      )}
    </span>
    <span
      aria-hidden
      className={classNames(
        "absolute top-1.5 right-1.5 flex size-[22px] items-center justify-center rounded-full md:top-2.5 md:right-2.5",
        on ? "bg-accent text-on-accent" : "border-2 border-control bg-surface",
      )}
    >
      {on && <LuCheck size={14} strokeWidth={3} />}
    </span>
  </button>
);

export default KartuSet;
