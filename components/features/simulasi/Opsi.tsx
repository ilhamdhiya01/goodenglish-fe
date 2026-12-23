import classNames from "classnames";
import React from "react";

import AnswerOption from "@/components/shared/patterns/answer-option";
import { HURUF } from "@/lib/simulasi/tampilan-itp";
import type { Pilihan } from "@/lib/simulasi/ujian";

interface OpsiProps {
  pilihan: readonly string[];
  nilai?: Pilihan;
  onPilih: (p: Pilihan) => void;
  /** Baris rapat tanpa kotak huruf: Listening Part B dan C. */
  rapat?: boolean;
  /** Waktunya habis: tidak bisa diubah, jawabannya tetap terlihat. */
  terkunci?: boolean;
  /** Bacaan di HP: barisnya lebih pendek. */
  className?: string;
}

// Empat pilihan jawaban satu soal.
const Opsi = ({
  pilihan,
  nilai,
  onPilih,
  rapat,
  terkunci,
  className,
}: OpsiProps) => (
  <>
    {pilihan.map((teks, i) => {
      const dipilih = nilai === i;
      return (
        // Kuncinya nomor pilihan, bukan soalnya: fokus keyboard tetap di
        // tempatnya saat soal berganti sendiri.
        <AnswerOption
          key={i}
          letter={HURUF[i]}
          state={terkunci ? "dimmed" : "idle"}
          disabled={terkunci}
          aria-pressed={dipilih}
          onClick={() => onPilih(i as Pilihan)}
          className={classNames(
            "justify-center",
            rapat
              ? "min-h-11! px-3! py-[7px]! leading-5! [&>span]:gap-2.5!"
              : "min-h-[50px] py-[9px]! leading-[21px]! max-md:min-h-[54px]",
            dipilih && "border-accent-line! bg-accent-tint!",
            dipilih && terkunci && "text-ink-2!",
            className,
          )}
          letterClassName={classNames(
            rapat
              ? "size-auto! w-3.5! justify-start! border-0! bg-transparent! text-[13px]! leading-5! font-bold!"
              : "size-[26px]! rounded-[8px]! text-xs! font-bold! max-md:size-7!",
            rapat
              ? dipilih && !terkunci
                ? "text-accent-edge!"
                : "text-ink-2!"
              : dipilih
                ? "border-accent! bg-accent! text-on-accent!"
                : !terkunci && "border-control!",
          )}
        >
          {teks}
        </AnswerOption>
      );
    })}
  </>
);

export default Opsi;
