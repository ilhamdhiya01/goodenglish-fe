import classNames from "classnames";
import React from "react";

import type { BagianItp } from "@/lib/simulasi/simulasi.types";
import { menit, NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";

export const WARNA_BAGIAN: Record<BagianItp, string> = {
  listening: "bg-listening text-on-listening",
  structure: "bg-structure text-on-structure",
  reading: "bg-reading text-on-reading",
};
const TEPI: Record<BagianItp, string> = {
  listening: "border-2 border-on-listening",
  structure: "border-2 border-on-structure",
  reading: "border-2 border-on-reading",
};

interface BilahWaktuProps {
  bagian: { bagian: BagianItp; ms: number }[];
  /** Bagian berikutnya, diberi garis tepi. */
  berikut?: BagianItp;
  /** Di daftar tes (@container): lebih pendek, dan namanya hanya di potong
   * yang cukup lebar. */
  baris?: boolean;
}

// Bilah waktu tes: lebar tiap potong sebanding dengan lamanya. Hiasan saja,
// jadi angkanya harus tertulis juga di dekatnya.
const BilahWaktu = ({ bagian, berikut, baris }: BilahWaktuProps) => (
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
        {!(baris && menit(ms) <= 30) && (
          <span className={baris ? "hidden @3xl:inline" : "max-md:hidden"}>
            {NAMA_BAGIAN[b].pendek}&nbsp;
          </span>
        )}
        {menit(ms)}
      </span>
    ))}
  </span>
);

export default BilahWaktu;
