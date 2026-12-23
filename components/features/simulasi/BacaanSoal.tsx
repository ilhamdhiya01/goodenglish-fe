import classNames from "classnames";
import React, { useLayoutEffect, useRef, useState } from "react";
import { LuChevronDown, LuChevronUp } from "react-icons/lu";

import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import type { Bacaan, SoalBaca } from "@/lib/simulasi/simulasi.types";
import { HURUF, type Sorot, sorotKata } from "@/lib/simulasi/tampilan-itp";
import type { Pilihan } from "@/lib/simulasi/ujian";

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

// Bacaan di kiri dan soal di kanan. Di HP bacaannya di atas dan soalnya di
// panel bawah yang dibuka dan ditutup dengan satu tombol.
const BacaanSoal = ({ bacaan, soal, nilai, onJawab }: BacaanSoalProps) => {
  // Di bawah 1100px barisnya mengikuti lebar layar, jadi soalnya memakai
  // versi yang menyebut paragraf.
  const bernomor = useMediaQuery("(width >= 68.75rem)");
  const [tertutup, setTertutup] = useState<number | null>(null);
  const buka = tertutup !== soal.no;
  const sorot = sorotKata(bacaan, soal.tanya);
  const teks = useRef<HTMLElement>(null);

  // Kata yang ditanyakan digeser ke tengah kalau belum terlihat.
  useLayoutEffect(() => {
    const el = teks.current;
    const kata = el?.querySelector("mark");
    if (!el || !kata) return;
    const [k, e] = [kata.getBoundingClientRect(), el.getBoundingClientRect()];
    if (k.top < e.top || k.bottom > e.bottom)
      el.scrollTop += k.top - e.top - (e.height - k.height) / 2;
  }, [soal.no, buka, bernomor]);

  const nomor = bacaan.soal.map((s) => s.no);
  return (
    <div className="flex min-h-0 flex-1 flex-col md:flex-row">
      <article
        key={nomor[0]}
        ref={teks}
        tabIndex={0}
        aria-label="Passage"
        className="min-h-0 flex-1 overflow-auto bg-surface px-5 pt-4 text-base leading-[25px] focus-ring focus-visible:-outline-offset-2! md:w-1/2 md:flex-none md:border-r md:border-line md:pt-[26px] md:pr-9 md:pl-8 md:leading-7 lg:w-[640px]"
      >
        <span className="block pb-2 text-[13px] leading-[18px] font-semibold text-ink-2 md:pb-3.5 md:text-sm md:leading-5">
          Questions {nomor[0]}–{nomor.at(-1)}
        </span>
        {bernomor ? (
          <BarisTetap paragraf={bacaan.paragraf} sorot={sorot} />
        ) : (
          <ParagrafAlir paragraf={bacaan.paragraf} sorot={sorot} />
        )}
      </article>
      <section
        aria-label={`Question ${soal.no}`}
        className={classNames(
          "flex flex-col max-md:max-h-[62%] max-md:shrink-0 max-md:border-t max-md:border-control max-md:bg-paper max-md:px-4 md:min-w-0 md:flex-1 md:overflow-y-auto md:px-8 md:py-[26px]",
          buka && "max-md:rounded-t-[10px]",
        )}
      >
        <div
          className={classNames(
            "flex shrink-0 items-center gap-2 pt-1 md:hidden",
            buka ? "min-h-12" : "min-h-14 pb-1",
          )}
        >
          <span className="min-w-0 flex-1 text-sm leading-5 font-bold text-ink-2">
            Question {soal.no}
            {!buka && nilai !== undefined && ` · your answer: ${HURUF[nilai]}`}
          </span>
          <button
            type="button"
            aria-label={buka ? "Hide question" : "Show question"}
            aria-expanded={buka}
            onClick={() => setTertutup(buka ? soal.no : null)}
            className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center rounded-md text-ink focus-ring"
          >
            {buka ? (
              <LuChevronDown aria-hidden size={20} />
            ) : (
              <LuChevronUp aria-hidden size={20} />
            )}
          </button>
        </div>
        <div
          className={classNames(
            "flex min-h-0 flex-col gap-3 max-md:overflow-y-auto max-md:pb-3 md:max-w-[640px]",
            !buka && "max-md:hidden",
          )}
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
        </div>
      </section>
    </div>
  );
};

export default BacaanSoal;
