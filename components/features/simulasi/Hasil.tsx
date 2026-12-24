import React from "react";

import type { HasilSimulasi, TujuanAktif } from "@/lib/simulasi/hasil";
import { type NilaiItp, nilaiJawaban } from "@/lib/simulasi/nilai-itp";
import {
  nilaiJawabanToeic,
  type NilaiToeic,
  saranToeic,
} from "@/lib/simulasi/nilai-toeic";
import { banyakSalah, barisNilai, saranNaik } from "@/lib/simulasi/saran-itp";
import type { SetItp } from "@/lib/simulasi/simulasi.types";
import {
  awalKecil,
  NAMA_BAGIAN,
  teksRentang,
} from "@/lib/simulasi/tampilan-itp";
import { INFO_TES } from "@/lib/simulasi/tes";
import type { SetToeic } from "@/lib/simulasi/toeic.types";

import KerangkaHasil, {
  BarisHasil,
  BilahSkor,
  desimal,
  KELAS_SKOR,
  teksRinci,
} from "./KerangkaHasil";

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

export interface HasilProps {
  set: SetItp | SetToeic;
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

// ITP dan TOEIC; IELTS di HasilIelts.tsx. Hasil ujian penuh, atau hasil satu bagian dari mode Per bagian.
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
  let benar = 0;
  let jumlah = 0;
  for (const b of nilai.bagian) {
    benar += b.benar;
    jumlah += b.jumlah;
  }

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
    <KerangkaHasil
      judul={`Hasil ${nama}`}
      ke={ke}
      atas={`Perkiraan skor ${penuh ? "" : `${NAMA_BAGIAN[nilai.bagian[0].bagian].pendek}, `}Set ${no}${ulangan ? " · Ulangan" : ""}`}
      skor={
        <>
          <h2 className={KELAS_SKOR}>{teksRentang(nilai.skor)}</h2>
          <span className="text-[15px] leading-[22px] text-ink-2">
            {benar} dari {jumlah} benar
          </span>
        </>
      }
      kalimat={kalimat}
      bilah={
        <BilahSkor
          skor={nilai.skor}
          patokan={nilai.patokan}
          sebutan={penuh ? "Target" : "Patokan"}
          batas={batas[penuh ? "total" : "bagian"]}
        />
      }
      lanjut={lanjut}
      utama={{ label: "Lihat pembahasan", onClick: onBahas }}
      catatan={catatan}
      rinci={penuh ? "Per bagian" : toeic ? "Per part" : "Per jenis soal"}
      baris={
        penuh
          ? nilai.bagian.map((n) => (
              <BarisHasil
                key={n.bagian}
                nama={NAMA_BAGIAN[n.bagian].pendek}
                ket={`${n.benar} dari ${n.jumlah} benar`}
                kanan={teksRentang(n.skor)}
                persen={(n.benar / n.jumlah) * 100}
                rinci={teksRinci(barisNilai(n))}
                sorot={sorot === n.bagian}
              />
            ))
          : kelompok.map((b) => (
              <BarisHasil
                key={b.nama}
                nama={b.nama}
                ket={`${b.benar} dari ${b.jumlah} benar`}
                kanan={`${Math.round((b.benar / b.jumlah) * 100)}%`}
                persen={(b.benar / b.jumlah) * 100}
                rinci={teksRinci(b.rinci)}
                sorot={lemah?.nama === b.nama}
              />
            ))
      }
      saran={saran}
      onKembali={onKembali}
    />
  );
};

export default Hasil;
