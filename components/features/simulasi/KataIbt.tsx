import classNames from "classnames";
import React, { useEffect, useRef } from "react";

import type { KelompokKata } from "@/lib/simulasi/ibt.types";
import { kataUtuh } from "@/lib/simulasi/soal-ibt";
import type { Jawaban } from "@/lib/simulasi/ujian";

import { TEBAL } from "./Bagian";
import { perlihatkan } from "./gulir";

interface KataIbtProps {
  k: KelompokKata;
  /** Nomor lubang yang sedang diisi. */
  kini: number;
  jawaban: Jawaban;
  onJawab: (no: number, isi: string) => void;
  onBuka: (no: number) => void;
}

// Complete the Words: satu paragraf dengan sepuluh lubang. Tiap lubang satu
// kolom ketik yang transparan di atas kotak hurufnya; huruf kolomnya monospace
// dan selebar kotak, supaya kursor dan sentuhannya jatuh di huruf yang benar.
const KataIbt = ({ k, kini, jawaban, onJawab, onBuka }: KataIbtProps) => {
  const teks = useRef<HTMLParagraphElement>(null);
  const potongan = kataUtuh(k);

  const ke = (no: number) => {
    const el = teks.current?.querySelector<HTMLInputElement>(
      `[data-kolom="${no}"]`,
    );
    if (!el) return;
    el.focus({ preventScroll: true });
    el.setSelectionRange(el.value.length, el.value.length);
    perlihatkan(el);
  };
  // Di layar sentuh kolom ketik langsung membuka papan ketik.
  const awal = useRef(kini);
  useEffect(() => {
    if (!matchMedia("(pointer: coarse)").matches) ke(awal.current);
  }, []);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-[18px] pb-5 md:px-6 md:pt-[72px]">
      <div className="mx-auto flex max-w-[760px] flex-col gap-3.5 md:gap-[26px]">
        <div className="flex flex-col gap-1">
          <h1
            className={classNames(
              "m-0 text-[17px] leading-[26px] md:text-[19px]",
              TEBAL,
            )}
          >
            Fill in the missing letters
          </h1>
          <p className="m-0 text-[14.5px] leading-5 text-ink-2">
            Questions {k.soal[0].no}–{k.soal.at(-1)!.no}
          </p>
        </div>
        <p
          ref={teks}
          className="m-0 text-[17px] leading-8 md:text-[21px] md:leading-10"
        >
          {potongan.map((p, i) => {
            if (typeof p === "string")
              return (
                <span
                  key={i}
                  // Di antara lubang jarak katanya sedikit lebih lebar.
                  className={
                    i > 0 && i < potongan.length - 1
                      ? "[word-spacing:1.6px] md:[word-spacing:3.4px]"
                      : undefined
                  }
                >
                  {p}
                </span>
              );
            const { no, tampil, hilang, depan, belakang } = p;
            const n = hilang.length;
            const nilai = String(jawaban[no] ?? "");
            const aktif = no === kini;
            return (
              <span
                key={i}
                className="my-[3.5px] inline-flex items-center gap-0.5 whitespace-nowrap md:my-1"
              >
                <span>
                  {depan}
                  {tampil}
                </span>
                <span className="relative inline-flex gap-0.5">
                  {Array.from({ length: n }, (_, j) => (
                    <span
                      key={j}
                      aria-hidden
                      className={classNames(
                        "inline-flex h-[25px] w-[15px] items-center justify-center rounded-t-[3px] border-b-2 md:h-7 md:w-[17px]",
                        aktif
                          ? "border-accent bg-accent-tint"
                          : "border-ink-2 bg-sunken",
                      )}
                    >
                      {nilai[j]}
                    </span>
                  ))}
                  <input
                    type="text"
                    data-kolom={no}
                    aria-label={`Question ${no}, starts with "${tampil}", ${n} ${n === 1 ? "letter" : "letters"} missing`}
                    value={nilai}
                    maxLength={n}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    onFocus={() => onBuka(no)}
                    onChange={(e) => {
                      const isi = e.target.value
                        .replace(/\P{L}/gu, "")
                        .slice(0, n);
                      onJawab(no, isi);
                      if (isi.length === n && nilai.length < n) ke(no + 1);
                    }}
                    onKeyDown={(e) => {
                      if (e.nativeEvent.isComposing) return;
                      const maju = e.key === "Enter";
                      if (!maju && !(e.key === "Backspace" && !nilai)) return;
                      e.preventDefault();
                      ke(no + (maju ? 1 : -1));
                    }}
                    // Tulisannya digambar kotak di belakangnya.
                    className="absolute -inset-y-1.5 left-0 w-[calc(100%+6px)] border-0 bg-transparent p-0 pl-0.5 font-mono text-[17px] tracking-[calc(17px-1ch)] caret-accent outline-2 outline-transparent [-webkit-text-fill-color:transparent] md:text-[21px] md:tracking-[calc(19px-1ch)]"
                  />
                </span>
                {belakang && <span>{belakang}</span>}
              </span>
            );
          })}
        </p>
      </div>
    </div>
  );
};

export default KataIbt;
