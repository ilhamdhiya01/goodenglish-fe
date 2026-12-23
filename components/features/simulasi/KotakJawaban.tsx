import classNames from "classnames";
import React from "react";

const NADA = {
  benar: { kotak: "border-ok-line bg-ok-bg", tanda: "border-ok-line text-ok" },
  salah: {
    kotak: "border-bad-line bg-bad-bg",
    tanda: "border-bad-line text-bad",
  },
  biasa: { kotak: "border-line bg-surface", tanda: "border-line text-ink-2" },
};

interface KotakJawabanProps {
  nada: keyof typeof NADA;
  /** "✓", "✕", atau huruf pilihannya. */
  tanda: string;
  /** Di kanan: "Jawabanmu". */
  ket?: string;
  /** Hanya untuk pembaca layar, kalau `ket` tidak ada. */
  nama?: string;
  note?: React.ReactNode;
  children: React.ReactNode;
}

// Jawaban yang bukan pilihan bersama: ketikan, huruf denah, dan contoh
// perbaikan. Ukurannya sama dengan OpsiBahas, tetapi teksnya bisa disalin.
const KotakJawaban = ({
  nada,
  tanda,
  ket,
  nama,
  note,
  children,
}: KotakJawabanProps) => (
  <div
    className={classNames(
      "flex min-h-[50px] flex-col justify-center gap-1.5 rounded-lg border-2 px-3.5 py-[11px] text-[15px] leading-[21px] font-semibold text-ink max-md:font-bold flat:border",
      NADA[nada].kotak,
    )}
  >
    <div className="flex items-center gap-3">
      <span
        aria-hidden
        className={classNames(
          "flex size-7 shrink-0 items-center justify-center rounded-[8px] border-2 bg-surface text-xs font-bold flat:border",
          NADA[nada].tanda,
        )}
      >
        {tanda}
      </span>
      {nama && <span className="sr-only">{nama}: </span>}
      <span lang="en" className="min-w-0 flex-1 wrap-break-word">
        {children}
      </span>
      {ket && (
        <span
          className={classNames(
            "shrink-0 text-[13px]",
            nada === "benar" ? "text-ok" : nada === "salah" && "text-bad",
          )}
        >
          {ket}
        </span>
      )}
    </div>
    {note && (
      <div className="pl-10 text-[13px] leading-[19px] font-medium text-ink-2">
        {note}
      </div>
    )}
  </div>
);

export default KotakJawaban;
