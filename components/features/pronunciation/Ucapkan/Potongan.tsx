import classNames from "classnames";
import React from "react";

import Gegi, { type GegiMood } from "@/components/brand/Gegi";

import type { Kata } from "./data";
import { Gambar, type NamaGambar } from "./gambar";

/** Dua tombol bersebelahan di bilah bawah HP. */
export const DUA_TOMBOL = "max-md:grid! max-md:grid-cols-2 max-md:gap-2.5!";

/** Katanya, dengan huruf yang dilatih digaris bawah. */
export const Tulisan = ({
  kata,
  className,
}: {
  kata: Kata;
  className?: string;
}) => {
  const [awal, bunyi, akhir] = kata.tulis.split("_");
  return (
    <b
      lang="en"
      className={classNames(
        "leading-[1.1] font-bold tracking-tight text-ink max-md:font-extrabold",
        className,
      )}
    >
      {awal}
      <u className="decoration-accent-line decoration-[.13em] underline-offset-[.09em] [text-decoration-skip-ink:none]">
        {bunyi}
      </u>
      {akhir}
    </b>
  );
};

// Warna panggung sama di semua tema, seperti kertas gambarnya: laut dan
// rumput di gambar tidak ikut berganti tema.
export const LATAR = {
  biru: "bg-[#dce8ff]",
  krem: "bg-[#f3ead9]",
  salah: "bg-[#fdf1dc]",
  pas: "bg-[#cfe6d5]",
};
const KERTAS = "bg-white text-[#1f1e1d]";

interface PentasProps {
  gambar: NamaGambar;
  latar?: keyof typeof LATAR;
  mood?: GegiMood;
  /** Kata-kata Gegi. */
  kata?: React.ReactNode;
  /** Kata yang tadinya diminta, di pojok. */
  maunya?: NamaGambar;
}

/** Panggung gambar. Hiasan saja: isinya juga tertulis di sebelahnya. */
export const Pentas = ({
  gambar,
  latar = "biru",
  mood,
  kata,
  maunya,
}: PentasProps) => (
  <div
    aria-hidden
    data-gambar={gambar}
    className={classNames(
      "relative grid h-[238px] place-items-center overflow-clip rounded-[18px] p-3.5 transition-colors duration-300 md:h-auto md:rounded-none md:p-6",
      LATAR[latar],
    )}
  >
    <Gambar
      key={gambar}
      kata={gambar}
      className={classNames(
        "origin-bottom animate-[gegi-in_300ms_var(--ease-lompat)] overflow-visible md:h-auto md:w-[min(330px,86%)]",
        kata
          ? "h-[172px] self-start md:mb-[54px] md:self-center"
          : "h-full min-h-0",
        maunya && "max-md:mr-16",
      )}
    />
    {maunya && (
      <span
        className={classNames(
          "absolute top-2.5 right-2.5 flex min-w-[92px] flex-col items-center rounded-lg px-2 pt-2 pb-1.5 text-[13px] leading-[18px] font-bold whitespace-nowrap md:top-4 md:right-4 md:min-w-28",
          KERTAS,
        )}
      >
        <Gambar kata={maunya} className="w-16 md:w-[78px]" />
        maunya {maunya}
      </span>
    )}
    {mood && (
      <Gegi
        mood={mood}
        size={128}
        className="absolute -bottom-1.5 left-2 max-md:size-[98px] md:left-3.5"
      />
    )}
    {kata && (
      <span
        className={classNames(
          "absolute bottom-9 left-[92px] animate-[gegi-in_300ms_var(--ease-lompat)] rounded-2xl rounded-bl px-3.5 py-2 text-[15px] leading-5 font-bold md:bottom-[74px] md:left-[118px] md:text-base",
          KERTAS,
        )}
      >
        {kata}
      </span>
    )}
  </div>
);
