import classNames from "classnames";
import React, { useEffect, useRef } from "react";

import AnswerOption, {
  type AnswerState,
} from "@/components/shared/patterns/answer-option/AnswerOption";
import { HURUF } from "@/lib/simulasi/tampilan-itp";

import { Kotak } from "./Bagian";

// Potongan bahan soal di pembahasan, dipakai semua tes.

export const KALIMAT =
  "m-0 text-lg leading-[1.6] font-semibold md:text-[19px] md:leading-[1.6]";

/** Kalimat dengan satu tempat kosong ("___"). */
export const KalimatKosong = ({ kalimat }: { kalimat: string }) => {
  const [awal, akhir] = kalimat.split("___");
  return (
    <p lang="en" className={KALIMAT}>
      {awal}
      <span
        role="img"
        aria-label="blank"
        className="inline-block w-[72px] border-b-2 border-ink"
      >
        &nbsp;
      </span>
      {akhir}
    </p>
  );
};

/** Satu pilihan yang sudah dijawab. */
export const OpsiBahas = ({
  huruf,
  state,
  note,
  children,
}: {
  huruf: string;
  state: AnswerState;
  note?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <AnswerOption
    letter={huruf}
    disabled
    state={state}
    note={note}
    className="min-h-[50px] justify-center py-[10px]! leading-[21px]! max-md:min-h-[50px]!"
    letterClassName={classNames(
      "size-7! rounded-[8px]! text-xs! font-bold!",
      state === "wrong" && "text-bad!",
    )}
  >
    <span lang="en">{children}</span>
  </AnswerOption>
);

/** Semua pilihan satu soal, dengan kuncinya dan pilihan pelajar. */
export const JawabanPilihan = ({
  pilihan,
  kunci,
  jawab,
  kenapaSalah,
  perbaikan,
}: {
  pilihan: readonly string[];
  kunci: number;
  jawab: unknown;
  kenapaSalah?: readonly string[];
  /** Written Expression: yang seharusnya tertulis. */
  perbaikan?: string;
}) => (
  <div className="flex flex-col gap-2">
    {pilihan.map((teks, i) => (
      <OpsiBahas
        key={i}
        huruf={HURUF[i]}
        state={i === kunci ? "correct" : i === jawab ? "wrong" : "dimmed"}
        note={
          perbaikan !== undefined && i === kunci ? (
            <>
              Seharusnya: <b lang="en">{perbaikan}</b>
            </>
          ) : i === jawab ? (
            kenapaSalah?.[i] || null
          ) : null
        }
      >
        {teks}
      </OpsiBahas>
    ))}
  </div>
);

/** Naskah audio, diakhiri pertanyaannya. */
export const Naskah = ({
  naskah,
  tanya,
  label = "Question",
}: {
  naskah: { oleh: string; teks: string }[];
  tanya: string;
  label?: string;
}) => (
  <Kotak>
    <div className="flex flex-col gap-1.5">
      <h3 className="m-0 text-sm leading-5 font-bold text-ink-2">Naskah</h3>
      {naskah.map((n, i) => (
        <p key={i} lang="en" className="m-0">
          <b>{n.oleh}:</b> {n.teks}
        </p>
      ))}
      <p lang="en" className="m-0">
        <b>{label}:</b> {tanya}
      </p>
    </div>
  </Kotak>
);

/** Bacaan di dalam kotak yang bisa digulir. Kata yang ditanyakan (<mark>)
 * digeser ke tengahnya saat dibuka, jadi tiap soal harus memasangnya ulang. */
export const KotakGulir = ({
  label = "Bacaan",
  className,
  children,
}: {
  label?: string;
  className?: string;
  children: React.ReactNode;
}) => {
  const kotak = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = kotak.current;
    const kata = el?.querySelector("mark");
    if (!el) return;
    el.scrollTop = kata
      ? el.scrollTop +
        kata.getBoundingClientRect().top -
        el.getBoundingClientRect().top -
        el.clientHeight / 2
      : 0;
  }, []);
  return (
    <article
      ref={kotak}
      tabIndex={0}
      lang="en"
      aria-label={label}
      className={classNames(
        "max-h-[42dvh] overflow-y-auto rounded-md focus-ring md:max-h-[60dvh]",
        className,
      )}
    >
      {children}
    </article>
  );
};
