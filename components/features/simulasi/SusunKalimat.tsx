import classNames from "classnames";
import React, { useRef } from "react";

import type { SoalSusun } from "@/lib/simulasi/ibt.types";
import { kalimatSusun } from "@/lib/simulasi/tulis-bicara-ibt";

const UBIN =
  "m-0 min-h-11 cursor-pointer rounded-md border px-3.5 py-2 text-[15px] leading-5 font-bold focus-ring md:font-semibold";

interface SusunKalimatProps {
  soal: SoalSusun;
  /** Indeks potongan yang sudah dipakai, urut di kalimatnya. */
  urutan: number[];
  onUbah: (urutan: number[]) => void;
}

// Build a Sentence: ketuk potongan untuk menaruhnya di ujung kalimat, ketuk lagi
// (di kalimat atau di daftarnya) untuk mengembalikannya.
const SusunKalimat = ({ soal, urutan, onUbah }: SusunKalimatProps) => {
  const daftar = useRef<HTMLDivElement>(null);
  const { tanya, potongan, acak } = soal;
  const buang = (i: number) => onUbah(urutan.filter((x) => x !== i));

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-6 pb-5 md:px-8 md:py-6">
      <div className="flex w-full flex-col gap-6 md:m-auto md:max-w-[620px]">
        <h1 className="m-0 text-[15px] leading-[22px] font-semibold text-ink-2">
          Make an appropriate sentence.
        </h1>
        <p className="m-0 rounded-md border border-line bg-surface px-4 py-3.5 text-lg leading-[27px] font-extrabold md:text-[19px] md:font-bold">
          {tanya}
        </p>
        <div
          role="group"
          aria-label="Your sentence"
          className="flex min-h-16 flex-wrap items-center gap-1.5 rounded-md border border-dashed border-control bg-sunken px-2.5 py-2"
        >
          {urutan.map((i) => (
            <button
              key={i}
              type="button"
              aria-label={`${potongan[i]}, remove`}
              onClick={() => {
                buang(i);
                // Tombol ini hilang, jadi fokusnya pindah ke potongan asalnya.
                daftar.current
                  ?.querySelector<HTMLElement>(`[data-potongan="${i}"]`)
                  ?.focus({ preventScroll: true });
              }}
              className={classNames(UBIN, "border-line bg-surface text-ink")}
            >
              {potongan[i]}
            </button>
          ))}
        </div>
        <div
          ref={daftar}
          role="group"
          aria-label="Word choices"
          className="flex flex-wrap gap-1.5"
        >
          {acak.map((i) => {
            const dipakai = urutan.includes(i);
            return (
              <button
                key={i}
                type="button"
                data-potongan={i}
                aria-pressed={dipakai}
                onClick={() => (dipakai ? buang(i) : onUbah([...urutan, i]))}
                className={classNames(
                  UBIN,
                  "border-line",
                  dipakai
                    ? "border-dashed bg-sunken text-ink-2"
                    : "bg-surface text-ink",
                )}
              >
                {potongan[i]}
              </button>
            );
          })}
        </div>
        <span role="status" className="sr-only">
          {urutan.length
            ? `Your sentence: ${kalimatSusun(soal, urutan)}`
            : "Your sentence is empty"}
        </span>
      </div>
    </div>
  );
};

export default SusunKalimat;
