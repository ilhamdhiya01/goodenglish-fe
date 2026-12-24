import classNames from "classnames";
import React, { useLayoutEffect, useRef } from "react";

import { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";
import {
  bolehJawab,
  type JadwalListening,
  posisiListening,
} from "@/lib/simulasi/jadwal-itp";
import type { SetItp } from "@/lib/simulasi/simulasi.types";
import { sesudahJeda, TEKS_PETUNJUK } from "@/lib/simulasi/tampilan-itp";
import type { JawabanPilihan, Pilihan } from "@/lib/simulasi/ujian";

import LayarUjian from "./LayarUjian";
import Opsi from "./Opsi";

export const ANGKA = ["Zero", "One", "Two", "Three", "Four", "Five", "Six"];
const SEKALI = "Plays once. The question is spoken, not written.";
const TEBAL = "font-bold max-md:font-extrabold";

/** Bilah dan hitungan mundur jeda. `sisa` dan `lama` dalam milidetik. */
export const HitungMundur = ({
  sisa,
  lama,
  berikut,
  className,
}: {
  sisa: number;
  lama: number;
  berikut: string;
  className: string;
}) => {
  const detik = Math.max(0, Math.ceil(sisa / 1000));
  return (
    <>
      <span
        aria-hidden
        className={classNames(
          "h-1.5 max-w-full overflow-hidden rounded-[3px] bg-line",
          className,
        )}
      >
        <span
          className="block h-full rounded-[3px] bg-accent"
          style={{ width: `${(sisa / lama) * 100}%` }}
        />
      </span>
      <span className="text-[13.5px] leading-[19px] font-semibold text-ink-2 tabular-nums">
        {berikut} in {detik} second{detik === 1 ? "" : "s"}
      </span>
    </>
  );
};

/** Layar petunjuk satu part, selama dibacakan. */
export const IsiPetunjuk = ({
  part,
  teks,
}: {
  part: string | number;
  teks: string;
}) => (
  <div className="flex min-h-0 flex-1 flex-col overflow-y-auto max-md:px-6 max-md:pt-[72px] max-md:pb-6">
    <div className="flex w-full flex-col items-center gap-[26px] text-center md:m-auto md:w-[520px] md:py-6">
      <PulseOrb size={96} playing />
      <div className="flex flex-col gap-2">
        <h1 className={classNames("m-0 text-[22px] leading-7", TEBAL)}>
          Part {part} directions
        </h1>
        <p className="m-0 text-base leading-[25px]">{teks}</p>
        <p className="m-0 text-[14.5px] leading-[21px] text-ink-2">
          You do not lose points for wrong answers. Part {part} starts when the
          directions end.
        </p>
      </div>
    </div>
  </div>
);

interface LayarListeningProps {
  set: SetItp;
  jadwal: JadwalListening;
  /** Milidetik sejak bagian ini dimulai. */
  lewat: number;
  sisa: number;
  jawaban: JawabanPilihan;
  onJawab: (no: number, p: Pilihan) => void;
  onKeluar: () => void;
}

// Layar selama audio berjalan. Semuanya mengikuti jadwal: petunjuk, satu soal
// (Part A), atau semua soal satu rekaman (Part B dan C). Tidak ada tombol
// putar, jeda, maupun ulang.
const LayarListening = ({
  set,
  jadwal,
  lewat,
  sisa,
  jawaban,
  onJawab,
  onKeluar,
}: LayarListeningProps) => {
  const daftar = useRef<HTMLDivElement>(null);
  const langkah = posisiListening(jadwal, lewat)?.langkah;
  const no = langkah?.no ?? null;

  // Part B dan C: layar pindah sendiri ke soal yang sedang ditanyakan. Fokus
  // keyboard ikut, karena soal yang ditinggalkan terkunci.
  useLayoutEffect(() => {
    const kini = daftar.current?.querySelector<HTMLElement>("[aria-current]");
    if (!kini) return;
    if (daftar.current?.contains(document.activeElement))
      kini.focus({ preventScroll: true });
    kini.scrollIntoView();
  }, [no]);

  if (!langkah) return null;
  const { part, jenis, rekaman } = langkah;
  const jeda = jenis === "jeda";
  const total = set.listening.reduce((n, r) => n + r.soal.length, 0);
  const layar = (
    judulHp: string,
    posisi: string | undefined,
    isi: React.ReactNode,
  ) => (
    <LayarUjian
      judulHp={judulHp}
      subHp="Listening"
      sub={`Section 1 · Listening, Part ${part}`}
      posisi={posisi}
      sisa={() => sisa}
      inggris
      onKeluar={onKeluar}
    >
      {isi}
    </LayarUjian>
  );

  if (rekaman === null)
    return layar(
      `Part ${part} directions`,
      undefined,
      <IsiPetunjuk part={part} teks={TEKS_PETUNJUK[part]} />,
    );

  const { soal } = set.listening[rekaman];
  const mundur = (className: string) => (
    <HitungMundur
      sisa={langkah.selesai - lewat}
      lama={langkah.selesai - langkah.mulai}
      berikut={sesudahJeda(jadwal, langkah)}
      className={className}
    />
  );

  if (part === "A")
    return layar(
      `Part A · ${no} of ${total}`,
      `Question ${no} of ${total}`,
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto max-md:px-5 max-md:pt-10 max-md:pb-5">
        <div className="flex w-full flex-col gap-7 md:m-auto md:w-[560px] md:py-6">
          <div className="flex flex-col items-center gap-5">
            <PulseOrb size={96} playing={!jeda} />
            <div className="flex min-h-[88px] flex-col items-center gap-2.5 text-center">
              <h1
                className={classNames("m-0 text-[19px] leading-[26px]", TEBAL)}
              >
                {jeda ? "Choose your answer" : "Playing"}
              </h1>
              {jeda ? (
                mundur("w-[220px]")
              ) : (
                <p className="m-0 text-[14.5px] leading-[21px] text-ink-2">
                  {SEKALI}
                </p>
              )}
            </div>
          </div>
          <div
            role="group"
            aria-label={`Question ${no}`}
            className="flex flex-col gap-2.5"
          >
            <Opsi
              pilihan={soal[0].pilihan}
              nilai={jawaban[soal[0].no]}
              onPilih={(p) => onJawab(soal[0].no, p)}
            />
          </div>
        </div>
      </div>,
    );

  // Part B dan C
  const sejenis = set.listening.filter((r) => r.part === part);
  const ke = sejenis.indexOf(set.listening[rekaman]) + 1;
  const nama = part === "B" ? "conversation" : "talk";
  const n = soal.length;
  const rentang = n > 1 ? `${soal[0].no}–${soal[n - 1].no}` : `${soal[0].no}`;
  const ditanya = no !== null;
  return layar(
    `Part ${part} · ${no ?? rentang} of ${total}`,
    `${ditanya || n === 1 ? "Question" : "Questions"} ${no ?? rentang} of ${total}`,
    <div
      className={classNames(
        "flex min-h-0 flex-1 flex-col md:items-center md:justify-center",
        ditanya ? "md:gap-[18px]" : "md:gap-[26px]",
      )}
    >
      <div
        className={classNames(
          "flex w-full shrink-0 items-center gap-4 border-line px-5 md:max-w-[948px] md:gap-5 md:px-6 md:pt-5",
          ditanya ? "max-md:border-b max-md:py-3.5" : "max-md:pt-5",
        )}
      >
        <PulseOrb size={60} playing={!jeda} className="md:hidden" />
        <PulseOrb size={64} playing={!jeda} className="max-md:hidden" />
        <div
          className={classNames(
            "flex min-w-0 flex-col",
            jeda ? "gap-1.5" : "gap-0.5",
          )}
        >
          <h1 className={classNames("m-0 text-[17px] leading-[23px]", TEBAL)}>
            {ditanya
              ? `Question ${no}`
              : `Playing: ${nama} ${ke} of ${sejenis.length}`}
          </h1>
          {jeda ? (
            mundur("w-[200px] md:w-[220px]")
          ) : (
            <p className="m-0 text-[14.5px] leading-[21px] text-ink-2">
              {ditanya
                ? SEKALI
                : `Plays once. ${ANGKA[n] ?? n} spoken question${n === 1 ? " follows" : "s follow"}.`}
            </p>
          )}
        </div>
      </div>
      <div
        ref={daftar}
        className={classNames(
          "min-h-0 w-full overflow-y-auto px-5 pb-5 motion-safe:scroll-smooth max-md:flex max-md:flex-1 max-md:flex-col md:grid md:max-w-[948px] md:grid-cols-2 md:gap-x-8 md:px-6",
          ditanya
            ? "max-md:gap-1 max-md:pt-1 md:gap-y-1.5"
            : "max-md:gap-5 max-md:pt-5 md:gap-y-[22px]",
        )}
      >
        {soal.map((s) => (
          <div
            key={s.no}
            role="group"
            tabIndex={-1}
            aria-label={`Question ${s.no}`}
            aria-current={s.no === no || undefined}
            className={classNames(
              "flex shrink-0 scroll-mt-20 flex-col gap-1.5 outline-none",
              ditanya && "-mx-3 rounded-[10px] border px-[11px] pt-2 pb-[11px]",
              s.no === no ? "border-accent" : "border-transparent",
            )}
          >
            <span aria-hidden className="leading-[21px] font-bold text-ink-2">
              {s.no}
            </span>
            <Opsi
              rapat
              pilihan={s.pilihan}
              nilai={jawaban[s.no]}
              terkunci={!bolehJawab(jadwal, s.no, Math.max(0, lewat))}
              onPilih={(p) => onJawab(s.no, p)}
            />
          </div>
        ))}
      </div>
    </div>,
  );
};

export default LayarListening;
