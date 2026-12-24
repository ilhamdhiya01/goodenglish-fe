import classNames from "classnames";
import React from "react";

import Button from "@/components/ui/button";
import type { KelompokIelts } from "@/lib/simulasi/ielts.types";
import { nomorPart } from "@/lib/simulasi/soal-ielts";
import { jumlahTerjawab } from "@/lib/simulasi/tampilan-itp";
import type { Jawaban } from "@/lib/simulasi/ujian";

import { gayaNomor, namaNomor } from "./DaftarNomor";
import { TOMBOL } from "./LayarUjian";

interface TinjauIeltsProps {
  bagian: "Listening" | "Reading";
  /** Audio Listening sudah habis: 2 menit terakhir. */
  audioHabis?: boolean;
  part: { kelompok: KelompokIelts[] }[];
  jawaban: Jawaban;
  /** Soal yang terakhir terbuka. */
  kini: number;
  onBuka: (no: number) => void;
  /** Kosong selama bagiannya belum boleh diselesaikan. */
  onSelesai?: () => void;
}

// Isi layar Review: nomor tiap part dengan keadaannya. Ketuk nomor untuk
// membukanya.
const TinjauIelts = ({
  bagian,
  audioHabis,
  part,
  jawaban,
  kini,
  onBuka,
  onSelesai,
}: TinjauIeltsProps) => (
  <>
    <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-[18px] pb-5 md:px-6 md:pt-9">
      <div className="mx-auto flex max-w-[760px] flex-col gap-[18px] md:gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="m-0 text-[21px] leading-[30px] font-extrabold md:text-2xl md:leading-[30px] md:font-bold">
            {audioHabis ? "Check your answers" : "Review your answers"}
          </h1>
          <p className="m-0 text-ink-2">
            {audioHabis && "The recording has ended. "}Choose a number to go
            back to that question.
          </p>
        </div>
        {part.map((p, i) => {
          const nomor = nomorPart(p);
          return (
            <section
              key={i}
              aria-label={`Part ${i + 1}`}
              className="flex flex-col gap-2"
            >
              <div className="flex items-center gap-3">
                <h2 className="m-0 text-base leading-[22px] font-bold">
                  Part {i + 1}
                </h2>
                <span className="text-sm leading-5 text-ink-2">
                  {jumlahTerjawab(nomor, jawaban)} of {nomor.length} answered
                </span>
              </div>
              <div className="grid grid-cols-7 gap-[7px] md:grid-cols-14">
                {nomor.map((no) => {
                  const ada = jawaban[no] !== undefined;
                  return (
                    <button
                      key={no}
                      type="button"
                      aria-label={namaNomor(no, ada)}
                      onClick={() => onBuka(no)}
                      className={classNames(
                        "h-11 md:h-10",
                        gayaNomor(false, ada),
                      )}
                    >
                      {no}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
    <footer className="flex shrink-0 items-center gap-2.5 border-t border-line bg-surface px-4 pt-3 pb-[max(20px,env(safe-area-inset-bottom))] md:h-[72px] md:justify-between md:px-6 md:py-0">
      <Button
        onClick={() => onBuka(kini)}
        className={classNames(TOMBOL, "max-md:flex-1")}
      >
        Back to question {kini}
      </Button>
      {onSelesai && (
        <Button variant="accent" onClick={onSelesai} className={TOMBOL}>
          <span>
            Finish<span className="max-md:hidden"> {bagian}</span>
          </span>
        </Button>
      )}
    </footer>
  </>
);

export default TinjauIelts;
