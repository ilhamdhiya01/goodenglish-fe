import classNames from "classnames";
import React from "react";
import { LuCheck, LuChevronLeft, LuChevronRight } from "react-icons/lu";

import Button from "@/components/ui/button";
import type { KelompokIelts } from "@/lib/simulasi/ielts.types";
import { nomorPart } from "@/lib/simulasi/soal-ielts";
import { jumlahTerjawab } from "@/lib/simulasi/tampilan-itp";
import type { Jawaban } from "@/lib/simulasi/ujian";

import { BarisNomor } from "./DaftarNomor";
import { TOMBOL } from "./LayarUjian";

interface NavIeltsProps {
  part: { kelompok: KelompokIelts[] }[];
  /** Nomor soal yang terbuka. */
  kini: number;
  jawaban: Jawaban;
  /** `fokus` = kolom jawabannya ikut dipilih. */
  onBuka: (no: number, fokus?: boolean) => void;
  onTinjau: () => void;
}

const PANAH =
  "size-11 min-h-0! shrink-0 px-0! py-0! text-ink! max-md:hidden disabled:text-ink-3!";

// Navigasi bawah: semua part, nomor di part yang terbuka, panah, dan Review. Di
// HP part-nya jadi tab dan nomornya di baris kedua, tanpa panah. Selama papan
// ketik HP terbuka navigasinya hilang, supaya kolomnya tidak tertutup.
const NavIelts = ({ part, kini, jawaban, onBuka, onTinjau }: NavIeltsProps) => {
  const semua = part.map(nomorPart);
  const nomor = semua.flat();
  const i = nomor.indexOf(kini);
  return (
    <footer className="flex shrink-0 items-center gap-x-1.5 gap-y-2.5 border-t border-line bg-surface px-4 pt-3 pb-[max(20px,env(safe-area-inset-bottom))] max-md:flex-wrap max-md:in-data-papan-ketik:hidden md:h-[72px] md:gap-3 md:px-6 md:py-0">
      <nav
        aria-label="Parts"
        className="max-md:contents md:flex md:min-w-0 md:flex-1 md:items-center md:justify-between md:gap-2.5"
      >
        {semua.map((nos, p) => {
          const buka = nos.includes(kini);
          const terjawab = jumlahTerjawab(nos, jawaban);
          return (
            <div
              key={p}
              className={classNames(
                "max-md:contents md:flex md:items-center md:gap-1.5",
                buka ? "md:min-w-0" : "md:shrink-0",
              )}
            >
              <button
                type="button"
                aria-current={buka || undefined}
                onClick={() => onBuka(nos[0])}
                className={classNames(
                  "relative flex h-11 cursor-pointer items-center justify-center gap-2 rounded-md text-[13.5px] font-bold whitespace-nowrap focus-ring max-md:min-w-0 max-md:flex-1 md:h-10 md:shrink-0 md:text-sm",
                  buka
                    ? "max-md:bg-accent-tint max-md:text-accent-edge"
                    : "text-ink-2 md:border md:border-line md:px-3.5 md:font-semibold md:text-ink md:hover:bg-sunken",
                )}
              >
                Part {p + 1}{" "}
                <span
                  className={buka ? "sr-only" : "text-ink-2 max-md:sr-only"}
                >
                  {terjawab} of {nos.length}
                  <span className="sr-only"> answered</span>
                </span>
              </button>
              {buka && (
                <BarisNomor
                  nomor={nos}
                  kini={kini}
                  jawaban={jawaban}
                  onPilih={(k, panah) => onBuka(nos[k], !panah)}
                  className="max-md:order-last max-md:-m-1 max-md:w-[calc(100%+8px)] md:-mr-1"
                  ukuran="size-11 md:size-[30px]"
                />
              )}
            </div>
          );
        })}
      </nav>
      <Button
        aria-label="Previous question"
        disabled={i <= 0}
        onClick={() => onBuka(nomor[i - 1])}
        className={PANAH}
      >
        <LuChevronLeft aria-hidden size={20} />
      </Button>
      <Button
        aria-label="Next question"
        disabled={i >= nomor.length - 1}
        onClick={() => onBuka(nomor[i + 1])}
        className={PANAH}
      >
        <LuChevronRight aria-hidden size={20} />
      </Button>
      <Button
        onClick={onTinjau}
        className={classNames(
          TOMBOL,
          "shrink-0 max-md:min-h-11! max-md:px-3.5! max-md:text-sm!",
        )}
      >
        <LuCheck aria-hidden size={17} className="max-md:hidden" />
        Review
      </Button>
    </footer>
  );
};

export default NavIelts;
