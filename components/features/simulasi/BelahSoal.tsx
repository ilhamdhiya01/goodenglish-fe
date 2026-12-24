import classNames from "classnames";
import React, { useLayoutEffect, useRef, useState } from "react";
import { LuChevronDown, LuChevronUp } from "react-icons/lu";

import { HURUF } from "@/lib/simulasi/tampilan-itp";
import type { Pilihan } from "@/lib/simulasi/ujian";

interface BelahSoalProps {
  /** Nomor soal yang terbuka. */
  no: number;
  nilai?: Pilihan;
  /** IELTS: nama panel soalnya di HP, saat terbuka dan saat ditutup. */
  label?: { buka: string; tutup: string };
  /** Nomor soal pertama teks ini: teks baru mulai dari atas lagi. */
  awal: number;
  teks: React.ReactNode;
  kelasTeks: string;
  /** Jarak antar bagian di panel soal. */
  kelasSoal?: string;
  /** Berubah kalau susunan teksnya berubah, supaya sorotannya dicari lagi. */
  susunan?: unknown;
  /** Soal baru mulai dari atas lagi. */
  soalBaru?: boolean;
  /** HP: tombol di kepala panel. */
  aksi?: React.ReactNode;
  children: React.ReactNode;
}

// Teks di kiri dan soal di kanan. Di HP teksnya di atas dan soalnya di panel
// bawah yang dibuka dan ditutup dengan satu tombol. <mark> di dalam teks
// digeser ke tengah kalau belum terlihat.
const BelahSoal = ({
  no,
  nilai,
  label,
  awal,
  teks,
  kelasTeks,
  kelasSoal = "gap-3 md:max-w-[640px]",
  susunan,
  soalBaru,
  aksi,
  children,
}: BelahSoalProps) => {
  const [tertutup, setTertutup] = useState<number | null>(null);
  const buka = tertutup !== no;
  const kotak = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = kotak.current;
    const kata = el?.querySelector("mark");
    if (!el || !kata) return;
    const [k, e] = [kata.getBoundingClientRect(), el.getBoundingClientRect()];
    if (k.top < e.top || k.bottom > e.bottom)
      el.scrollTop += k.top - e.top - (e.height - k.height) / 2;
  }, [no, buka, susunan]);

  return (
    <div className="flex min-h-0 flex-1 flex-col md:flex-row">
      <article
        key={awal}
        ref={kotak}
        tabIndex={0}
        aria-label="Passage"
        className={classNames(
          "min-h-0 flex-1 overflow-auto focus-ring focus-visible:-outline-offset-2! md:w-1/2 md:flex-none md:border-r md:border-line md:pt-[26px] md:pl-8 lg:w-[640px]",
          kelasTeks,
        )}
      >
        {teks}
      </article>
      <section
        key={soalBaru ? `soal-${no}` : undefined}
        aria-label={label ? "Questions" : `Question ${no}`}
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
          <span
            className={classNames(
              "min-w-0 flex-1 text-sm leading-5 font-bold text-ink-2",
              label && "truncate",
            )}
          >
            {label?.[buka ? "buka" : "tutup"] ?? `Question ${no}`}
            {!buka && nilai !== undefined && ` · your answer: ${HURUF[nilai]}`}
          </span>
          {aksi}
          <button
            type="button"
            aria-label={buka ? "Hide question" : "Show question"}
            aria-expanded={buka}
            onClick={() => setTertutup(buka ? no : null)}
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
            "flex min-h-0 flex-col max-md:overflow-y-auto max-md:pb-3",
            kelasSoal,
            !buka && "max-md:hidden",
          )}
        >
          {children}
        </div>
      </section>
    </div>
  );
};

export default BelahSoal;
