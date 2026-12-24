import React from "react";

import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import type { Bacaan, SoalBaca } from "@/lib/simulasi/simulasi.types";
import { type Sorot, sorotKata } from "@/lib/simulasi/tampilan-itp";
import type { Pilihan } from "@/lib/simulasi/ujian";

import BelahSoal from "./BelahSoal";
import Opsi from "./Opsi";

/** Teks dengan bagian `mulai`–`akhir` disorot. */
const Teks = ({
  teks,
  mulai,
  akhir,
}: {
  teks: string;
  mulai: number;
  akhir: number;
}) => {
  const a = Math.max(0, mulai);
  const b = Math.min(teks.length, akhir);
  if (a >= b) return teks;
  return (
    <>
      {teks.slice(0, a)}
      <mark className="bg-sorot font-bold text-ink">{teks.slice(a, b)}</mark>
      {teks.slice(b)}
    </>
  );
};

/** Baris tetap dengan nomor tiap 5 baris. Tidak pernah terlipat: baris yang
 * kepanjangan digulir ke samping, supaya nomornya selalu benar. */
const BarisTetap = ({
  paragraf,
  sorot,
}: {
  paragraf: string[][];
  sorot: Sorot | null;
}) => {
  let nomor = 0;
  return paragraf.map((baris, p) => {
    let awal = 0;
    return (
      <p key={p} className="relative m-0 mb-3.5 pl-11">
        {baris.map((teks, i) => {
          nomor++;
          const geser = awal;
          awal += teks.length + 1;
          const label = nomor === 1 ? "Line" : nomor % 5 ? "" : nomor;
          return (
            <span key={i} data-baris className="block whitespace-nowrap">
              {label && (
                <span className="absolute left-0 text-xs leading-7 font-semibold text-ink-2">
                  {label}
                </span>
              )}
              <Teks
                teks={teks}
                mulai={sorot?.paragraf === p ? sorot.mulai - geser : 0}
                akhir={sorot?.paragraf === p ? sorot.akhir - geser : 0}
              />{" "}
            </span>
          );
        })}
      </p>
    );
  });
};

/** Paragraf yang mengikuti lebar layar, tanpa nomor baris. */
export const ParagrafAlir = ({
  paragraf,
  sorot,
}: {
  paragraf: string[][];
  sorot: Sorot | null;
}) =>
  paragraf.map((baris, p) => (
    <p key={p} className="m-0 mb-3.5">
      <Teks
        teks={baris.join(" ")}
        mulai={sorot?.paragraf === p ? sorot.mulai : 0}
        akhir={sorot?.paragraf === p ? sorot.akhir : 0}
      />
    </p>
  ));

interface BacaanSoalProps {
  bacaan: Bacaan;
  soal: SoalBaca;
  nilai?: Pilihan;
  onJawab: (p: Pilihan) => void;
}

// Bacaan dan satu soalnya.
const BacaanSoal = ({ bacaan, soal, nilai, onJawab }: BacaanSoalProps) => {
  // Di bawah 1100px barisnya mengikuti lebar layar, jadi soalnya memakai
  // versi yang menyebut paragraf.
  const bernomor = useMediaQuery("(width >= 68.75rem)");
  const sorot = sorotKata(bacaan, soal.tanya);
  const nomor = bacaan.soal.map((s) => s.no);
  return (
    <BelahSoal
      no={soal.no}
      nilai={nilai}
      awal={nomor[0]}
      susunan={bernomor}
      kelasTeks="bg-surface px-5 pt-4 text-base leading-[25px] md:pr-9 md:leading-7"
      teks={
        <>
          <span className="block pb-2 text-[13px] leading-[18px] font-semibold text-ink-2 md:pb-3.5 md:text-sm md:leading-5">
            Questions {nomor[0]}–{nomor.at(-1)}
          </span>
          {bernomor ? (
            <BarisTetap paragraf={bacaan.paragraf} sorot={sorot} />
          ) : (
            <ParagrafAlir paragraf={bacaan.paragraf} sorot={sorot} />
          )}
        </>
      }
    >
      <h1 className="m-0 text-base leading-[23px] font-extrabold md:text-[17px] md:leading-[25px] md:font-semibold">
        {bernomor ? soal.tanya : (soal.tanyaHp ?? soal.tanya)}
      </h1>
      <Opsi
        pilihan={soal.pilihan}
        nilai={nilai}
        onPilih={onJawab}
        className="shrink-0 max-md:min-h-[46px]!"
      />
    </BelahSoal>
  );
};

export default BacaanSoal;
