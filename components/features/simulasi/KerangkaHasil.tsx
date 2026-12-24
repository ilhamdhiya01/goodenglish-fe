import classNames from "classnames";
import React from "react";

import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import type { BarisNilai } from "@/lib/simulasi/saran-itp";
import type { Rentang } from "@/lib/simulasi/skor-itp";
import { teksRentang } from "@/lib/simulasi/tampilan-itp";

import { BARIS_AKSI, Kotak, Layar, TEBAL } from "./Bagian";
import { TOMBOL } from "./LayarUjian";

/** Dua tombol berdampingan harus muat di HP 360 px. */
const TOMBOL_HASIL = classNames(TOMBOL, "flex-1 max-md:px-3!");

// Potongan halaman hasil yang dipakai Hasil (ITP dan TOEIC), HasilIelts, dan HasilIbt.

export const desimal = (n: number) => n.toLocaleString("id-ID");
/** Rata-rata nilai 0–5 iBT, satu angka di belakang koma. */
export const rata = (n: number) => desimal(Math.round(n * 10) / 10);

/** Letak skor di antara nilai terendah dan tertinggi, dengan garis target. */
export const BilahSkor = ({
  skor,
  patokan,
  sebutan = "Target",
  batas: [min, maks],
  teks = teksRentang,
}: {
  skor: Rentang;
  patokan: number | null;
  sebutan?: "Target" | "Patokan";
  /** Skor terendah dan tertinggi. */
  batas: Rentang;
  teks?: (r: Rentang) => string;
}) => {
  const persen = (n: number) => ((n - min) / (maks - min)) * 100;
  const label = patokan === null ? null : `${sebutan} ${desimal(patokan)}`;
  return (
    <div
      role="img"
      aria-label={`Perkiraan skor ${teks(skor)} di skala ${min} sampai ${maks}${label ? `. ${label}` : ""}`}
      className="relative h-[58px]"
    >
      <span className="absolute inset-x-0 top-6 h-2.5 rounded-full bg-empty" />
      <span
        style={{
          left: `min(${persen(skor[0])}%, 100% - 10px)`,
          width: `${persen(skor[1]) - persen(skor[0])}%`,
        }}
        className="absolute top-6 h-2.5 min-w-2.5 rounded-full bg-accent"
      />
      {patokan !== null && (
        <>
          <span
            style={{ left: `min(${persen(patokan)}%, 100% - 2px)` }}
            className="absolute top-[17px] h-6 w-0.5 bg-ink"
          />
          <span
            style={{ left: `clamp(36px, ${persen(patokan)}%, 100% - 36px)` }}
            className="absolute -top-1 -translate-x-1/2 text-[13px] leading-[18px] font-bold whitespace-nowrap"
          >
            {label}
          </span>
        </>
      )}
      <span className="absolute top-10 left-0 text-xs leading-4 text-ink-2">
        {min} terendah
      </span>
      <span className="absolute top-10 right-0 text-xs leading-4 text-ink-2">
        {maks} tertinggi
      </span>
    </div>
  );
};

/** Satu bagian atau satu jenis soal. */
export const BarisHasil = ({
  nama,
  ket,
  kanan,
  persen,
  rinci,
  sorot,
  children,
}: {
  nama: string;
  /** "27 dari 50 benar" */
  ket: string;
  /** Skor atau persennya; kosong kalau tidak ditampilkan. */
  kanan?: string;
  persen?: number;
  rinci?: string;
  /** Yang disebut di saran. */
  sorot?: boolean;
  children?: React.ReactNode;
}) => (
  <li className="flex flex-col gap-[7px] border-t border-line py-2.5 md:py-3">
    <div className="flex items-baseline gap-2.5">
      <h4
        className={classNames("m-0 flex-1 text-[15px] leading-[21px]", TEBAL)}
      >
        {nama}
      </h4>
      <span className="text-[13.5px] leading-[19px] text-ink-2">{ket}</span>
      {kanan && (
        <span
          className={classNames(
            "min-w-[72px] text-right text-base leading-[22px]",
            TEBAL,
          )}
        >
          {kanan}
        </span>
      )}
    </div>
    {persen !== undefined && (
      <span aria-hidden className="h-2 rounded-full bg-empty">
        <span
          style={{ width: `${persen}%` }}
          className={classNames(
            "block h-2 rounded-full",
            sorot ? "bg-accent" : "bg-control/75",
          )}
        />
      </span>
    )}
    {rinci && (
      <span className="text-[13px] leading-[18px] text-ink-2">{rinci}</span>
    )}
    {children}
  </li>
);

/** "Part A 17/30 · Part B 4/7" */
export const teksRinci = (rinci: BarisNilai["rinci"]) =>
  rinci.map((r) => `${r.nama} ${r.benar}/${r.jumlah}`).join(" · ");

/** Ukuran angka skornya. */
export const KELAS_SKOR =
  "m-0 text-[50px] leading-14 font-extrabold tracking-[-0.02em] tabular-nums md:text-[60px] md:leading-[66px]";

interface KerangkaHasilProps {
  judul: string;
  ke: string;
  /** "Perkiraan skor Set 1" */
  atas: string;
  skor: React.ReactNode;
  /** Kalimat di bawah skornya. */
  kalimat: string | null;
  bilah: React.ReactNode;
  lanjut: { label: string; onClick: () => void };
  /** Tombol utama; kosong kalau tidak ada yang bisa dibuka. */
  utama?: { label: string; onClick: () => void };
  catatan: string;
  /** "Per bagian" */
  rinci: string;
  baris: React.ReactNode;
  saran: React.ReactNode;
  onKembali: () => void;
}

/** Susunan halaman hasil semua tes: skor dan tombol di kiri, rinciannya di
 * kanan. */
const KerangkaHasil = ({
  judul,
  ke,
  atas,
  skor,
  kalimat,
  bilah,
  lanjut,
  utama,
  catatan,
  rinci,
  baris,
  saran,
  onKembali,
}: KerangkaHasilProps) => (
  <Layar judul={judul} ke={ke} onKembali={onKembali} className="max-w-[960px]">
    <div className="grid gap-[13px] @min-[50rem]:grid-cols-[400px_minmax(0,1fr)] @min-[50rem]:items-start @min-[50rem]:gap-x-14">
      <div className="flex flex-col gap-[13px] max-md:contents md:gap-[22px]">
        <div className="flex flex-col gap-0.5">
          <span className="text-[14.5px] leading-5 font-semibold text-ink-2">
            {atas}
          </span>
          {skor}
          {kalimat && (
            <span
              className={classNames(
                "text-base leading-6 md:text-[17px]",
                TEBAL,
              )}
            >
              {kalimat}
            </span>
          )}
        </div>
        {bilah}
        <ActionBar className={classNames(BARIS_AKSI, "max-md:flex-row!")}>
          <div className="flex w-full gap-2.5">
            <Button className={TOMBOL_HASIL} onClick={lanjut.onClick}>
              {lanjut.label}
            </Button>
            {utama && (
              <Button
                variant="accent"
                className={TOMBOL_HASIL}
                onClick={utama.onClick}
              >
                {utama.label}
              </Button>
            )}
          </div>
        </ActionBar>
        <p className="m-0 text-[12.5px] leading-[17px] text-ink-2 max-md:order-1 md:text-[13px] md:leading-[19px]">
          {catatan}
        </p>
      </div>
      <section className="flex min-w-0 flex-col gap-[13px] md:gap-4">
        <h3 className="m-0 text-[17px] leading-[23px] font-bold max-md:sr-only">
          {rinci}
        </h3>
        <ul className="m-0 list-none p-0">{baris}</ul>
        {saran && (
          <div className="max-md:-order-1">
            <Kotak saran>
              <p className="m-0 text-[14.5px] leading-[22px]">{saran}</p>
            </Kotak>
          </div>
        )}
      </section>
    </div>
  </Layar>
);

export default KerangkaHasil;
