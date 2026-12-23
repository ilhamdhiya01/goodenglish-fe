import classNames from "classnames";
import React from "react";

import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import type { SetTes } from "@/lib/simulasi/daftar-set";
import type { HasilSimulasi, TujuanAktif } from "@/lib/simulasi/hasil";
import { type NilaiItp, nilaiJawaban } from "@/lib/simulasi/nilai-itp";
import {
  nilaiJawabanToeic,
  type NilaiToeic,
  saranToeic,
} from "@/lib/simulasi/nilai-toeic";
import {
  banyakSalah,
  type BarisNilai,
  barisNilai,
  saranNaik,
} from "@/lib/simulasi/saran-itp";
import type { Rentang } from "@/lib/simulasi/skor-itp";
import { NAMA_BAGIAN, teksRentang } from "@/lib/simulasi/tampilan-itp";
import { INFO_TES } from "@/lib/simulasi/tes";

import { BARIS_AKSI, Kotak, Layar, TEBAL } from "./Bagian";
import { TOMBOL } from "./LayarUjian";

const desimal = (n: number) => n.toLocaleString("id-ID");
const awalKecil = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Satu kalimat di bawah skor; kosong kalau tanpa target. */
const kalimatTarget = (
  nilai: NilaiItp | NilaiToeic,
  target: number | null,
  penuh: boolean,
): string | null => {
  const { skor, patokan, jarak } = nilai;
  if (patokan === null || jarak === null) return null;
  // Rentang TOEIC lebar, jadi target di dalamnya disebut apa adanya.
  const letak = "letak" in nilai ? nilai.letak : null;
  if (letak === "dalam")
    return `${penuh ? "Target" : "Patokan"} ada di dalam rentang ini`;
  if (jarak === 0)
    return penuh
      ? `Target ${target} tercapai`
      : `Patokan untuk target ${target} tercapai`;
  const tujuan = penuh ? "target" : `patokan target ${target}`;
  return skor[1] >= patokan
    ? `Tinggal sedikit lagi ke ${tujuan}`
    : `Kurang sekitar ${desimal(jarak)} poin dari ${tujuan}`;
};

/** Letak skor di antara nilai terendah dan tertinggi, dengan garis target. */
const BilahSkor = ({
  nilai: { skor, patokan },
  batas: [min, maks],
  penuh,
}: {
  nilai: NilaiItp | NilaiToeic;
  /** Skor terendah dan tertinggi. */
  batas: Rentang;
  penuh: boolean;
}) => {
  const persen = (n: number) => ((n - min) / (maks - min)) * 100;
  const label =
    patokan === null
      ? null
      : `${penuh ? "Target" : "Patokan"} ${desimal(patokan)}`;
  return (
    <div
      role="img"
      aria-label={`Perkiraan skor ${teksRentang(skor)} di skala ${min} sampai ${maks}${label ? `. ${label}` : ""}`}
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
        {min}
      </span>
      <span className="absolute top-10 right-0 text-xs leading-4 text-ink-2">
        {maks}
      </span>
    </div>
  );
};

const Baris = ({
  nama,
  benar,
  jumlah,
  kanan,
  rinci,
  sorot,
}: Omit<BarisNilai, "rinci"> & {
  kanan: string;
  rinci: Omit<BarisNilai, "rinci">[];
  /** Yang disebut di saran. */
  sorot: boolean;
}) => (
  <li className="flex flex-col gap-[7px] border-t border-line py-2.5 md:py-3">
    <div className="flex items-baseline gap-2.5">
      <h4
        className={classNames("m-0 flex-1 text-[15px] leading-[21px]", TEBAL)}
      >
        {nama}
      </h4>
      <span className="text-[13.5px] leading-[19px] text-ink-2">
        {benar} dari {jumlah} benar
      </span>
      <span
        className={classNames(
          "min-w-[72px] text-right text-base leading-[22px]",
          TEBAL,
        )}
      >
        {kanan}
      </span>
    </div>
    <span aria-hidden className="h-2 rounded-full bg-empty">
      <span
        style={{ width: `${(benar / jumlah) * 100}%` }}
        className={classNames(
          "block h-2 rounded-full",
          sorot ? "bg-accent" : "bg-control/75",
        )}
      />
    </span>
    {rinci.length > 0 && (
      <span className="text-[13px] leading-[18px] text-ink-2">
        {rinci.map((r) => `${r.nama} ${r.benar}/${r.jumlah}`).join(" · ")}
      </span>
    )}
  </li>
);

interface HasilProps {
  set: SetTes;
  /** Nomor set, 1–3. */
  no: number;
  hasil: HasilSimulasi;
  ulangan: boolean;
  target: TujuanAktif["target"];
  ke: string;
  /** Tombol pertama: "Kerjakan Set 2", "Bagian lain". */
  lanjut: { label: string; onClick: () => void };
  onBahas: () => void;
  onKembali: () => void;
}

// Hasil ujian penuh, atau hasil satu bagian dari mode Per bagian.
const Hasil = ({
  set,
  no,
  hasil,
  ulangan,
  target,
  ke,
  lanjut,
  onBahas,
  onKembali,
}: HasilProps) => {
  const toeic =
    "structure" in set
      ? null
      : nilaiJawabanToeic(set, hasil.mode, hasil.jawaban, target);
  const nilai =
    "structure" in set
      ? nilaiJawaban(set, hasil.mode, hasil.jawaban, target)
      : toeic!;
  const { nama, skor: batas } = INFO_TES[toeic ? "toeic" : "itp"];
  const penuh = hasil.mode === "penuh";
  const kalimat = kalimatTarget(nilai, target, penuh);

  const naik =
    !toeic && penuh && target !== null ? saranNaik(nilai.bagian, target) : null;
  const naikToeic = toeic && penuh ? saranToeic(toeic.bagian) : null;
  const sorot = (naik ?? naikToeic)?.bagian;
  const kelompok = penuh ? [] : barisNilai(nilai.bagian[0]);
  const lemah = penuh ? null : banyakSalah(kelompok);

  const saran = naik ? (
    <>
      Paling cepat naik lewat <b>{NAMA_BAGIAN[naik.bagian].pendek}</b>. Kalau
      dari {naik.dari} jadi {naik.jadi} benar, perkiraannya jadi{" "}
      {teksRentang(naik.skor)}.
    </>
  ) : naikToeic ? (
    <>
      Paling cepat naik lewat <b>{NAMA_BAGIAN[naikToeic.bagian].pendek}</b>,
      terutama {naikToeic.part}: {naikToeic.benar} dari {naikToeic.jumlah}{" "}
      benar.
    </>
  ) : lemah ? (
    <>
      Paling banyak salah di <b>{lemah.nama}</b>
      {lemah.jenis &&
        // "teks ganda dan tiga" (TOEIC Part 7) tanpa kata "soal".
        `, terutama ${/^Teks /.test(lemah.jenis) ? "" : "soal "}${awalKecil(lemah.jenis)}`}
      .
    </>
  ) : null;

  const asal = toeic
    ? {
        penuh:
          "ETS tidak menerbitkan tabel skor TOEIC, jadi rentangnya sengaja lebar. Pegang jumlah benarnya.",
        bagian:
          "ETS tidak menerbitkan tabel skor TOEIC, jadi pegang jumlah benarnya.",
      }
    : {
        penuh:
          "Dihitung dengan tabel resmi buku latihan ETS. Skor tes asli bisa lebih tinggi atau lebih rendah.",
        bagian:
          "Dihitung dengan tabel resmi buku latihan ETS; skor tes asli bisa berbeda.",
      };
  const catatan = penuh
    ? asal.penuh
    : `${
        nilai.patokan === null
          ? ""
          : `Target ${target} berarti rata-rata ${desimal(nilai.patokan)} di tiap bagian. `
      }Skor total hanya keluar di ujian penuh. ${asal.bagian}`;

  return (
    <Layar
      judul={`Hasil ${nama}`}
      ke={ke}
      onKembali={onKembali}
      className="max-w-[960px]"
    >
      <div className="grid gap-[13px] @min-[50rem]:grid-cols-[400px_minmax(0,1fr)] @min-[50rem]:items-start @min-[50rem]:gap-x-14">
        <div className="flex flex-col gap-[13px] max-md:contents md:gap-[22px]">
          <div className="flex flex-col gap-0.5">
            <span className="text-[14.5px] leading-5 font-semibold text-ink-2">
              Perkiraan skor{" "}
              {penuh
                ? `Set ${no}`
                : `${NAMA_BAGIAN[nilai.bagian[0].bagian].pendek}, Set ${no}`}
              {ulangan && " · Ulangan"}
            </span>
            <h2 className="m-0 text-[50px] leading-14 font-extrabold tracking-[-0.02em] tabular-nums md:text-[60px] md:leading-[66px]">
              {teksRentang(nilai.skor)}
            </h2>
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
          <BilahSkor
            nilai={nilai}
            batas={batas[penuh ? "total" : "bagian"]}
            penuh={penuh}
          />
          <ActionBar className={classNames(BARIS_AKSI, "max-md:flex-row!")}>
            <div className="flex w-full gap-2.5">
              <Button
                className={classNames(TOMBOL, "flex-1")}
                onClick={lanjut.onClick}
              >
                {lanjut.label}
              </Button>
              <Button
                variant="accent"
                className={classNames(TOMBOL, "flex-1")}
                onClick={onBahas}
              >
                Lihat pembahasan
              </Button>
            </div>
          </ActionBar>
          <p className="m-0 text-[12.5px] leading-[17px] text-ink-2 max-md:order-1 md:text-[13px] md:leading-[19px]">
            {catatan}
          </p>
        </div>
        <section className="flex min-w-0 flex-col gap-[13px] md:gap-4">
          <h3 className="m-0 text-[17px] leading-[23px] font-bold max-md:sr-only">
            {penuh ? "Per bagian" : toeic ? "Per part" : "Per jenis soal"}
          </h3>
          <ul className="m-0 list-none p-0">
            {penuh
              ? nilai.bagian.map((n) => {
                  const baris = barisNilai(n);
                  return (
                    <Baris
                      key={n.bagian}
                      nama={NAMA_BAGIAN[n.bagian].pendek}
                      benar={n.benar}
                      jumlah={n.jumlah}
                      kanan={teksRentang(n.skor)}
                      rinci={baris}
                      sorot={sorot === n.bagian}
                    />
                  );
                })
              : kelompok.map((b) => (
                  <Baris
                    key={b.nama}
                    {...b}
                    kanan={`${Math.round((b.benar / b.jumlah) * 100)}%`}
                    sorot={lemah?.nama === b.nama}
                  />
                ))}
          </ul>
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
};

export default Hasil;
