import classNames from "classnames";
import React, { useState } from "react";

import Button from "@/components/ui/button";
import Pill from "@/components/ui/pill";
import { ringkasanReading } from "@/lib/simulasi/soal-toeic";
import type { SetToeic } from "@/lib/simulasi/toeic.types";
import type { CatatanBagian } from "@/lib/simulasi/ujian";

import { gayaNomor, namaNomor } from "./DaftarNomor";
import { TOMBOL } from "./LayarUjian";

const SARINGAN = [
  ["semua", "All"],
  ["kosong", "Unanswered"],
  ["ditandai", "Marked"],
] as const;

interface TinjauToeicProps {
  set: SetToeic;
  catatan: CatatanBagian;
  /** Soal yang terakhir terbuka. */
  kini: number;
  onBuka: (no: number) => void;
  onSelesai: () => void;
}

// Isi layar Review: semua nomor Reading dengan keadaannya. Ketuk nomor untuk
// membukanya.
const TinjauToeic = ({
  set,
  catatan,
  kini,
  onBuka,
  onSelesai,
}: TinjauToeicProps) => {
  const [saring, setSaring] = useState<(typeof SARINGAN)[number][0]>("semua");
  const r = ringkasanReading(set, catatan);
  const semua = [...r.terjawab, ...r.kosong].sort((a, b) => a - b);
  const tampil = saring === "semua" ? semua : r[saring];

  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-[18px] pb-5 md:px-8 md:pt-11">
        <h1 className="sr-only">Review</h1>
        <div className="mx-auto flex max-w-[1000px] flex-col gap-3.5 md:gap-5">
          <div className="flex flex-col gap-3.5 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-5">
            <div className="flex justify-between md:gap-9">
              {(
                [
                  [r.terjawab.length, "answered"],
                  [r.kosong.length, "unanswered"],
                  [r.ditandai.length, "marked"],
                ] as const
              ).map(([n, teks]) => (
                <span
                  key={teks}
                  className="flex items-baseline gap-[7px] text-[14.5px] leading-5 font-semibold text-ink-2"
                >
                  <b className="text-2xl leading-[34px] font-extrabold text-ink md:text-[28px]">
                    {n}
                  </b>
                  {teks}
                </span>
              ))}
            </div>
            <div role="group" aria-label="Show" className="flex gap-2">
              {SARINGAN.map(([id, teks]) => (
                <Pill
                  key={id}
                  on={saring === id}
                  onClick={() => setSaring(id)}
                  className="min-h-10! px-3.5! font-bold!"
                >
                  {teks}
                </Pill>
              ))}
            </div>
          </div>
          {tampil.length ? (
            <div className="grid grid-cols-7 gap-[7px] md:grid-cols-10 lg:grid-cols-20">
              {tampil.map((no) => {
                const ada = catatan.jawaban[no] !== undefined;
                const tanda = r.ditandai.includes(no);
                return (
                  <button
                    key={no}
                    type="button"
                    aria-current={no === kini || undefined}
                    aria-label={`${namaNomor(no, ada)}${tanda ? ", marked" : ""}`}
                    onClick={() => onBuka(no)}
                    className={classNames(
                      "relative h-11 md:h-[38px]",
                      gayaNomor(no === kini, ada),
                    )}
                  >
                    {no}
                    {tanda && (
                      <span className="absolute -top-[5px] -right-[5px] size-3.5 rounded-full border-2 border-surface bg-ilustrasi" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <p role="status" className="m-0 text-ink-2">
              {saring === "kosong"
                ? "No unanswered questions."
                : "No marked questions."}
            </p>
          )}
        </div>
      </div>
      <footer className="flex shrink-0 items-center gap-2.5 border-t border-line bg-surface px-4 pt-3 pb-[max(20px,env(safe-area-inset-bottom))] md:h-[72px] md:justify-between md:px-6 md:py-0">
        <Button
          onClick={() => onBuka(kini)}
          className={classNames(TOMBOL, "max-md:flex-1")}
        >
          Back to question {kini}
        </Button>
        <Button variant="accent" onClick={onSelesai} className={TOMBOL}>
          <span>
            Finish<span className="max-md:hidden"> Reading</span>
          </span>
        </Button>
      </footer>
    </>
  );
};

export default TinjauToeic;
