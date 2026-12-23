import classNames from "classnames";
import React, { useEffect, useRef } from "react";

import Sheet from "@/components/ui/sheet";
import { jumlahTerjawab } from "@/lib/simulasi/tampilan-itp";
import type { Jawaban } from "@/lib/simulasi/ujian";

interface NomorProps {
  nomor: number[];
  /** Nomor soal yang sedang terbuka. */
  kini: number;
  jawaban: Jawaban;
  /** `panah` = berpindah dengan tombol panah, jadi fokusnya tetap di sini. */
  onPilih: (indeks: number, panah?: boolean) => void;
}

/** Warna satu kotak nomor. */
export const gayaNomor = (kini: boolean, terjawab: boolean) =>
  classNames(
    "flex shrink-0 cursor-pointer items-center justify-center rounded-sm text-[13px] font-bold tabular-nums focus-ring",
    kini
      ? "border-2 border-accent bg-surface text-ink"
      : terjawab
        ? "border border-ink-2 bg-ink-2 text-surface"
        : "border border-line bg-surface text-ink hover:bg-sunken",
  );

export const namaNomor = (no: number, terjawab: boolean) =>
  `Question ${no}${terjawab ? ", answered" : ""}`;

/** Desktop: satu baris nomor. Satu perhentian Tab, berpindah dengan panah;
 * nomor yang terbuka selalu digeser ke tengah. */
export const BarisNomor = ({
  nomor,
  kini,
  jawaban,
  onPilih,
  className = "-ml-1 flex-1 max-md:hidden",
  ukuran = "size-[30px]",
}: NomorProps & {
  className?: string;
  ukuran?: string;
}) => {
  const kotak = useRef<HTMLDivElement>(null);
  const i = nomor.indexOf(kini);

  useEffect(() => {
    const el = kotak.current;
    const tombol = el?.children[i] as HTMLElement | undefined;
    if (!el || !tombol) return;
    el.scrollLeft =
      tombol.offsetLeft - (el.clientWidth - tombol.offsetWidth) / 2;
  }, [i]);

  const geser = (e: React.KeyboardEvent) => {
    const ke = { ArrowRight: i + 1, ArrowLeft: i - 1 }[e.key];
    if (ke === undefined || !nomor[ke]) return;
    e.preventDefault();
    onPilih(ke, true);
    (kotak.current?.children[ke] as HTMLElement).focus();
  };

  return (
    <div
      ref={kotak}
      role="toolbar"
      aria-label="Question list"
      onKeyDown={geser}
      className={classNames(
        "relative flex min-w-0 [scrollbar-width:none] gap-1.5 overflow-x-auto p-1 [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      {nomor.map((no, k) => {
        const terjawab = jawaban[no] !== undefined;
        return (
          <button
            key={no}
            type="button"
            tabIndex={k === i ? 0 : -1}
            aria-current={k === i || undefined}
            aria-label={namaNomor(no, terjawab)}
            onClick={() => onPilih(k)}
            className={classNames(ukuran, gayaNomor(k === i, terjawab))}
          >
            {no}
          </button>
        );
      })}
    </div>
  );
};

/** HP: semua nomor di lembar bawah. */
export const LembarNomor = ({
  judul,
  nomor,
  kini,
  jawaban,
  onPilih,
  onTutup,
}: NomorProps & { judul: string; onTutup: () => void }) => {
  const terjawab = jumlahTerjawab(nomor, jawaban);
  return (
    <Sheet
      label={judul}
      titleClassName="max-md:text-[19px]!"
      headClassName="max-md:gap-1.5! max-md:pb-0! max-md:[&>span:last-child]:w-[calc(100%+10px)] max-md:[&>span:last-child]:self-start"
      closeLabel="Close"
      onClose={onTutup}
    >
      <div lang="en" className="flex flex-col gap-3.5">
        <div className="flex gap-4 text-sm leading-5 font-semibold text-ink-2">
          {[
            [terjawab, "answered"],
            [nomor.length - terjawab, "unanswered"],
          ].map(([n, teks]) => (
            <span key={teks} className="flex items-baseline gap-1.5">
              <b className="text-xl leading-[26px] font-extrabold text-ink">
                {n}
              </b>
              {teks}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-[7px]">
          {nomor.map((no, k) => {
            const ada = jawaban[no] !== undefined;
            return (
              <button
                key={no}
                type="button"
                aria-current={no === kini || undefined}
                aria-label={namaNomor(no, ada)}
                onClick={() => {
                  onPilih(k);
                  onTutup();
                }}
                className={classNames("h-11", gayaNomor(no === kini, ada))}
              >
                {no}
              </button>
            );
          })}
        </div>
      </div>
    </Sheet>
  );
};
