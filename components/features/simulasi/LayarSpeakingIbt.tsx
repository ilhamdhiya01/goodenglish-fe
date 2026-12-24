import classNames from "classnames";
import React from "react";

import { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import type { SoalBicaraIbt } from "@/lib/simulasi/tulis-bicara-ibt";

import { TEBAL } from "./Bagian";
import { Merekam } from "./LayarSpeaking";

// Isi layar Speaking iBT: audionya diputar, lalu merekam. Tidak ada tombol sama
// sekali, dan kalimat atau pertanyaannya tidak ditulis. Alurnya di
// BagianSpeaking.

const Tengah = ({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) => (
  <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
    <div
      className={classNames(
        "flex w-full flex-col items-center text-center max-md:pb-5 md:m-auto md:w-[460px] md:gap-[26px] md:py-6",
        className,
      )}
    >
      {children}
    </div>
  </div>
);

const Kemajuan = ({ tugas, ke, dari }: SoalBicaraIbt) => {
  const ulang = tugas === "ulang";
  return (
    <div className="flex flex-col gap-2">
      <span
        aria-hidden
        className={classNames("flex", ulang ? "gap-1.5" : "gap-2")}
      >
        {Array.from({ length: dari }, (_, i) => (
          <span
            key={i}
            className={classNames(
              "h-1.5 rounded-[3px]",
              ulang ? "w-[22px] md:w-[26px]" : "w-[34px]",
              i < ke ? "bg-accent" : "bg-line",
            )}
          />
        ))}
      </span>
      <span className="text-[14.5px] leading-5 font-semibold text-ink-2">
        {ulang ? "Sentence" : "Question"} {ke} of {dari}
      </span>
    </div>
  );
};

export const DengarIbt = ({ soal }: { soal: SoalBicaraIbt }) => {
  const ulang = soal.tugas === "ulang";
  return (
    <Tengah className="max-md:gap-[26px] max-md:px-6 max-md:pt-[110px]">
      <Kemajuan {...soal} />
      <PulseOrb size={104} playing />
      <div className="flex flex-col gap-1.5">
        <h1 className={classNames("m-0 text-xl leading-[27px]", TEBAL)}>
          {ulang ? "Listen to the sentence" : "The interviewer is speaking"}
        </h1>
        <p className="m-0 text-ink-2">
          {ulang
            ? soal.konteks
            : "Listen to the question, then answer. Recording starts on its own when the question ends. There is no preparation time."}
        </p>
      </div>
    </Tengah>
  );
};

export const RekamIbt = ({
  soal,
  jalan,
  detik,
}: {
  soal: SoalBicaraIbt;
  jalan: boolean;
  detik: number;
}) => {
  const ulang = soal.tugas === "ulang";
  return (
    <Tengah
      className={
        ulang
          ? "max-md:gap-[26px] max-md:px-5 max-md:pt-[140px]"
          : "max-md:m-auto max-md:gap-[22px] max-md:px-5 max-md:pt-5"
      }
    >
      <Kemajuan {...soal} />
      <h1 className={classNames("m-0 text-[22px] leading-7", TEBAL)}>
        {ulang ? "Repeat the sentence" : "Speak now"}
      </h1>
      <Merekam mundur jalan={jalan} detik={detik} batas={soal.detik} />
      <p className="m-0 max-w-[400px] text-[14.5px] leading-[21px] text-ink-2">
        {ulang
          ? "Say it exactly as you heard it, only once."
          : `Answer the interviewer’s question. You have ${soal.detik} seconds.`}
      </p>
    </Tengah>
  );
};
