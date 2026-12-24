import classNames from "classnames";
import React, { useEffect, useRef } from "react";
import { LuEye, LuTimer, LuX } from "react-icons/lu";

import IconButton from "@/components/ui/icon-button";
import type { Tes } from "@/lib/simulasi/data";
import { jam, kabarSisa } from "@/lib/simulasi/tampilan-itp";

import { usePapanKetik, useSekarang } from "./hooks";

const NAMA_TES: Record<Tes, string> = {
  itp: "TOEFL ITP",
  toeic: "TOEIC",
  ielts: "IELTS",
  ibt: "TOEFL iBT",
};

/** Kepala layar Listening di luar soal. */
export const JUDUL_LISTENING: Record<Tes, string> = {
  itp: "Section 1 · Listening",
  toeic: "Listening",
  ielts: "Listening",
  ibt: "Listening",
};

interface LayarUjianProps {
  tes?: Tes;
  /** Kepala layar di HP: dua baris. */
  judulHp: string;
  subHp?: string;
  /** Kepala layar desktop, setelah nama tesnya. */
  sub: string;
  /** Desktop, di samping timer: "Question 12 of 50". */
  posisi?: string;
  /** Speaking: part ke berapa dari tiga. */
  tahap?: number;
  /** Sisa waktu pada `now`; kosong kalau waktunya tidak berjalan. */
  sisa?: (now: number) => number;
  /** TOEIC Reading: waktunya bisa disembunyikan. */
  onWaktu?: () => void;
  waktuTersembunyi?: boolean;
  /** Warna timer berubah mulai sisa waktu ini, milidetik (IELTS dan iBT
   * Writing). */
  hampirHabis?: number;
  /** IELTS desktop: baris petunjuk part di bawah kepala layar. */
  petunjuk?: { part: string; teks: string };
  /** iBT Listening: waktunya hanya untuk satu soal, jadi "1 minute left" tidak
   * dibacakan. */
  perSoal?: boolean;
  /** iBT desktop: Back dan Next di samping timer. */
  aksi?: React.ReactNode;
  /** Layar soal berbahasa Inggris, selain itu Indonesia. */
  inggris?: boolean;
  onKeluar: () => void;
  children: React.ReactNode;
}

/** Timer di kepala layar. Jamnya sendiri, supaya soal di bawahnya tidak ikut
 * digambar ulang tiap detik. */
const Waktu = ({
  sisa,
  hampirHabis = -1,
  onWaktu,
  tersembunyi,
  perSoal,
  ielts,
}: Pick<LayarUjianProps, "hampirHabis" | "onWaktu" | "perSoal"> & {
  sisa: (now: number) => number;
  tersembunyi?: boolean;
  ielts: boolean;
}) => {
  const ms = sisa(useSekarang((t) => Math.ceil(sisa(t) / 1000)));
  return (
    <>
      {onWaktu && (
        <button
          type="button"
          lang="en"
          onClick={onWaktu}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-[7px] rounded-md bg-sunken px-3 font-bold whitespace-nowrap tabular-nums focus-ring"
        >
          {!tersembunyi && (
            <>
              <LuTimer aria-hidden size={16} />
              {jam(ms)}
            </>
          )}
          <LuEye aria-hidden size={17} className="text-ink-2" />
          <span className={tersembunyi ? undefined : "sr-only"}>
            {tersembunyi ? "Show time" : "Hide time"}
          </span>
        </button>
      )}
      {!tersembunyi && (
        <>
          {!onWaktu && (
            <span
              role="timer"
              aria-label="Time left"
              lang="en"
              className={classNames(
                "inline-flex h-9 shrink-0 items-center gap-[7px] rounded-md px-3 font-bold whitespace-nowrap tabular-nums",
                ms <= hampirHabis ? "bg-warn-bg text-warn" : "bg-sunken",
                // Di tengah atas, seperti tes aslinya.
                ielts && "md:absolute md:left-1/2 md:-translate-x-1/2",
              )}
            >
              <LuTimer aria-hidden size={16} />
              {jam(ms)}
            </span>
          )}
          {!perSoal && (
            <span role="status" lang="en" className="sr-only">
              {kabarSisa(ms)}
            </span>
          )}
        </>
      )}
    </>
  );
};

// Kerangka semua layar ujian: kepala dengan timer dan ✕, lalu isinya. Menutupi
// seluruh layar. data-simulasi memperkecil sudut kotak di HP (globals.css).
const LayarUjian = ({
  tes = "itp",
  judulHp,
  subHp,
  sub,
  posisi,
  tahap,
  sisa,
  onWaktu,
  waktuTersembunyi,
  hampirHabis,
  petunjuk,
  perSoal,
  aksi,
  inggris,
  onKeluar,
  children,
}: LayarUjianProps) => {
  const main = useRef<HTMLElement>(null);
  // Layar berganti sendiri, jadi tombol yang tadi dipilih bisa sudah hilang.
  // Saat ujian baru dibuka, fokusnya masih di halaman Simulasi di belakang.
  useEffect(() => {
    if (document.activeElement?.matches("body, [data-simulasi]"))
      main.current?.focus({ preventScroll: true });
  }, []);
  const ielts = tes === "ielts";
  // Hanya IELTS dan iBT yang punya kolom ketik.
  const papan = usePapanKetik(ielts || tes === "ibt");

  return (
    <div
      data-simulasi
      data-papan-ketik={papan ? "" : undefined}
      style={
        papan
          ? { top: papan.atas, height: papan.tinggi, bottom: "auto" }
          : undefined
      }
      className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-paper text-[15px] leading-[22px] text-ink"
    >
      <header
        className={classNames(
          "flex shrink-0 items-center border-b border-line bg-surface pt-[env(safe-area-inset-top)] pr-1 pl-4 max-md:min-h-[59px] md:h-[61px] md:gap-2 md:bg-chrome md:pr-3 md:pl-6",
          ielts && "md:relative",
        )}
      >
        <div className="flex min-w-0 flex-1 flex-col md:hidden">
          <span className="-my-1 truncate py-1 leading-[19px] font-extrabold">
            {judulHp}
          </span>
          {subHp && (
            <span className="-my-1 truncate py-1 text-xs leading-4 font-semibold text-ink-2">
              {subHp}
            </span>
          )}
        </div>
        <div className="flex min-w-0 flex-1 items-baseline gap-3 max-md:hidden">
          <span className="shrink-0 font-bold">{NAMA_TES[tes]}</span>
          <span className="truncate text-sm font-semibold text-ink-2">
            {sub}
          </span>
        </div>
        {posisi && (
          <span
            className={classNames(
              "shrink-0 text-sm leading-5 font-semibold text-ink-2 max-md:hidden",
              !aksi && "pr-3.5",
            )}
          >
            {posisi}
          </span>
        )}
        {tahap && (
          <span aria-hidden className="flex shrink-0 gap-[5px] pr-1.5">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={classNames(
                  "h-1.5 w-3.5 rounded-[3px] md:w-[26px]",
                  n <= tahap ? "bg-accent" : "bg-sunken flat:bg-line",
                )}
              />
            ))}
          </span>
        )}
        {sisa && (
          <Waktu
            sisa={sisa}
            hampirHabis={hampirHabis}
            onWaktu={onWaktu}
            tersembunyi={waktuTersembunyi}
            perSoal={perSoal}
            ielts={ielts}
          />
        )}
        {aksi && (
          <div lang="en" className="ml-4 flex shrink-0 gap-2 max-md:hidden">
            {aksi}
          </div>
        )}
        <IconButton
          aria-label="Keluar dari simulasi"
          onClick={onKeluar}
          className="text-ink! md:size-11"
        >
          <LuX aria-hidden size={20} />
        </IconButton>
      </header>
      <main
        ref={main}
        tabIndex={-1}
        lang={inggris ? "en" : undefined}
        className="flex min-h-0 flex-1 flex-col outline-none"
      >
        {petunjuk && (
          <p className="m-0 flex shrink-0 items-baseline gap-3 border-b border-line bg-sunken px-6 py-[9px] leading-[21px] max-md:hidden">
            <b className="font-bold">{petunjuk.part}</b>
            <span>{petunjuk.teks}</span>
          </p>
        )}
        {children}
      </main>
    </div>
  );
};

/** Isi pendek dengan tombol: di HP tombolnya menempel di bawah layar, di
 * desktop semuanya di tengah. */
export const IsiTengah = ({
  className,
  lebar = "md:w-[480px]",
  aksi,
  children,
}: {
  /** Jarak atas isi di HP dan jarak ke tombol di desktop. */
  className: string;
  lebar?: string;
  aksi: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="flex min-h-0 flex-1 flex-col md:overflow-y-auto">
    <div
      className={classNames(
        "max-md:contents md:m-auto md:flex md:flex-col md:py-6",
        lebar,
      )}
    >
      <div
        className={classNames(
          "max-md:min-h-0 max-md:flex-1 max-md:overflow-y-auto max-md:px-5 max-md:pb-5",
          className,
        )}
      >
        {children}
      </div>
      <div className="flex shrink-0 gap-2.5 max-md:border-t max-md:border-line max-md:bg-surface max-md:px-4 max-md:pt-3 max-md:pb-[max(20px,env(safe-area-inset-bottom))]">
        {aksi}
      </div>
    </div>
  </div>
);

/** Ukuran tombol di layar ujian: 52px di HP, 44px di desktop. */
export const TOMBOL =
  "whitespace-nowrap px-5! max-md:min-h-[52px] max-md:text-base max-md:font-extrabold";

/** Baris "Lanjut dari … Soal 19". */
export const BarisRincian = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div className="flex justify-between gap-3.5 border-t border-line py-[13px] leading-[21px]">
    <dt className="text-ink-2">{label}</dt>
    <dd className="m-0 text-right font-bold">{children}</dd>
  </div>
);

export default LayarUjian;
