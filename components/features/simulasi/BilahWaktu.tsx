import classNames from "classnames";
import React from "react";

import type { BagianTes } from "@/lib/simulasi/simulasi.types";
import { menit, NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";

export const WARNA_BAGIAN: Record<BagianTes, string> = {
  listening: "bg-listening text-on-listening",
  structure: "bg-structure text-on-structure",
  reading: "bg-reading text-on-reading",
  writing: "bg-writing text-on-writing",
  speaking: "bg-speaking text-on-speaking",
};
const TEPI: Record<BagianTes, string> = {
  listening: "border-2 border-on-listening",
  structure: "border-2 border-on-structure",
  reading: "border-2 border-on-reading",
  writing: "border-2 border-on-writing",
  speaking: "border-2 border-on-speaking",
};

interface BilahWaktuProps {
  bagian: { bagian: BagianTes; ms: number }[];
  /** Bagian berikutnya, diberi garis tepi. */
  berikut?: BagianTes;
  /** Di daftar tes (@container): lebih pendek, dan namanya hanya di potong
   * yang cukup lebar. */
  baris?: boolean;
}

// Bilah waktu tes: lebar tiap potong sebanding dengan lamanya. Hiasan saja,
// jadi angkanya harus tertulis juga di dekatnya.
const BilahWaktu = ({ bagian, berikut, baris }: BilahWaktuProps) => {
  const total = bagian.reduce((n, b) => n + b.ms, 0);
  return (
    <span aria-hidden className="flex gap-[3px]">
      {bagian.map(({ bagian: b, ms }) => (
        <span
          key={b}
          style={{ flexGrow: ms }}
          className={classNames(
            "flex min-w-0 basis-0 items-center justify-center overflow-hidden rounded-[4px] px-2 text-[13px] font-bold whitespace-nowrap md:justify-start md:text-xs",
            baris ? "h-[26px] md:h-[30px]" : "h-[34px]",
            WARNA_BAGIAN[b],
            b === berikut && TEPI[b],
          )}
        >
          {/* Potongan sempit hanya angkanya, supaya namanya tidak terpotong. */}
          {!(baris ? menit(ms) <= 30 : ms < total / 10) && (
            <span className={baris ? "hidden @3xl:inline" : "max-md:hidden"}>
              {NAMA_BAGIAN[b].pendek}&nbsp;
            </span>
          )}
          {menit(ms)}
        </span>
      ))}
    </span>
  );
};

export default BilahWaktu;
