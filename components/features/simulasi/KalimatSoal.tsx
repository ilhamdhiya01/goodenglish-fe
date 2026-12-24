import classNames from "classnames";
import React from "react";

import type { SoalRumpang, SoalSalah } from "@/lib/simulasi/simulasi.types";
import { HURUF, pecahKalimat } from "@/lib/simulasi/tampilan-itp";
import type { Pilihan } from "@/lib/simulasi/ujian";

import Opsi from "./Opsi";

const PERINTAH = "m-0 font-semibold text-ink-2";

/** Kalimat dengan satu tempat kosong ("___"). */
export const KalimatRumpang = ({ kalimat }: { kalimat: string }) => {
  const [awal, akhir] = kalimat.split("___");
  return (
    <p className="m-0 text-xl leading-[1.6] font-semibold md:text-[23px]">
      {awal}
      <span
        role="img"
        aria-label="blank"
        className="inline-block w-[84px] border-b-2 border-ink md:w-[110px]"
      >
        &nbsp;
      </span>
      {akhir}
    </p>
  );
};

const Rumpang = ({
  soal,
  nilai,
  onJawab,
}: {
  soal: SoalRumpang;
  nilai?: Pilihan;
  onJawab: (p: Pilihan) => void;
}) => (
  <div className="flex w-full flex-col gap-[22px] md:m-auto md:w-[min(760px,100%-48px)] md:gap-[26px] md:py-6">
    <p className={PERINTAH}>
      Choose the word or phrase that best completes the sentence.
    </p>
    <KalimatRumpang kalimat={soal.kalimat} />
    <div
      role="group"
      aria-label={`Question ${soal.no}`}
      className="flex flex-col gap-2 md:gap-2.5"
    >
      <Opsi pilihan={soal.pilihan} nilai={nilai} onPilih={onJawab} />
    </div>
  </div>
);

const Salah = ({
  soal,
  nilai,
  onJawab,
}: {
  soal: SoalSalah;
  nilai?: Pilihan;
  onJawab: (p: Pilihan) => void;
}) => (
  <div className="flex w-full flex-col gap-5 md:m-auto md:w-[min(800px,100%-48px)] md:gap-[26px] md:py-6">
    <p className={PERINTAH}>Choose the underlined part that is incorrect.</p>
    <p className="m-0 text-[21px] leading-[1.7] font-semibold md:text-[25px] md:leading-[1.75]">
      {pecahKalimat(soal.kalimat).map(({ teks, pilihan }, i) => {
        if (pilihan === null) {
          // Tanda baca menempel ke bagian bergaris di depannya.
          const tanda = i ? (/^[^\s\w]+/.exec(teks)?.[0] ?? "") : "";
          return (
            <React.Fragment key={i}>
              {tanda && <span className="-ml-1.5">{tanda}</span>}
              {teks.slice(tanda.length)}
            </React.Fragment>
          );
        }
        const dipilih = nilai === pilihan;
        return (
          <button
            key={i}
            type="button"
            aria-pressed={dipilih}
            aria-label={`${HURUF[pilihan]}: ${teks}`}
            onClick={() => onJawab(pilihan)}
            className={classNames(
              "inline-flex min-h-[54px] max-w-full cursor-pointer flex-col items-center rounded-md px-1.5 py-0.5 align-top focus-ring md:min-h-[58px]",
              dipilih ? "bg-accent-tint" : "hover:bg-sunken",
            )}
          >
            <span
              className={classNames(
                "border-b-2 leading-[1.35]",
                dipilih ? "border-accent" : "border-ink",
              )}
            >
              {teks}
            </span>
            <span
              className={classNames(
                "text-sm leading-5 font-bold",
                dipilih ? "text-accent-edge" : "text-ink-2",
              )}
            >
              {HURUF[pilihan]}
            </span>
          </button>
        );
      })}
    </p>
  </div>
);

/** Satu soal Structure (kalimat rumpang) atau Written Expression. */
const KalimatSoal = ({
  soal,
  ...rest
}: {
  soal: SoalRumpang | SoalSalah;
  nilai?: Pilihan;
  onJawab: (p: Pilihan) => void;
}) => (
  <div
    // Kalimat yang panjang mulai dari atas lagi di tiap soal.
    key={soal.no}
    className="flex min-h-0 flex-1 flex-col overflow-y-auto max-md:px-5 max-md:pt-9 max-md:pb-5 md:px-6"
  >
    {soal.tipe === "rumpang" ? (
      <Rumpang soal={soal} {...rest} />
    ) : (
      <Salah soal={soal} {...rest} />
    )}
  </div>
);

export default KalimatSoal;
