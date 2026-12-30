import classNames from "classnames";
import React from "react";
import { LuCheck, LuX } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import {
  HARGA_SAMPAI,
  JATAH,
  NAIK_PAKET,
  PAKET,
} from "@/const/kontak.constant";

import { GambarGelas } from "./GambarKedai";

interface Isi {
  tebal: string;
  teks: string;
  /** Yang tidak didapat di paket ini. */
  tidak?: boolean;
}

const ISI: Record<keyof typeof PAKET, (simulasi: boolean) => Isi[]> = {
  basic: (simulasi) => [
    { tebal: "Semua level", teks: ", A1 sampai C1" },
    { tebal: "6.500-an kosakata", teks: " dan Ulang harian" },
    ...(simulasi
      ? [
          { tebal: "4.000-an soal", teks: " dengan pembahasan" },
          { tebal: "12 simulasi tes", teks: " TOEFL, TOEIC, IELTS" },
        ]
      : [{ tebal: "2.450-an soal", teks: " grammar dengan alasannya" }]),
    { tebal: "Bacaan dan audio", teks: " baru tiap hari" },
    {
      tebal: "Tanpa fitur AI:",
      teks: ` Main peran, Ngobrol Live, Tanya AI${simulasi ? ", dan catatan AI" : ""}`,
      tidak: true,
    },
  ],
  premium: (simulasi) => [
    {
      tebal: "Semua isi Basic",
      teks: `: kosakata, soal, dan ${simulasi ? "simulasi tes" : "bacaan"}`,
    },
    { tebal: "31 situasi Main peran", teks: `, ${JATAH.sesi} sesi sehari` },
    { tebal: "Ngobrol Live", teks: `, ${JATAH.ngobrol} obrolan sehari` },
    { tebal: `${JATAH.tanya} pertanyaan ke AI`, teks: " sehari" },
    ...(simulasi
      ? [{ tebal: "Catatan AI", teks: " buat Writing dan Speaking" }]
      : []),
  ],
};

const GAMBAR = {
  basic: (
    <>
      <Gegi mood="belajar" size={300} lazy className="gegi" />
      <p className="hafal">
        <b>borrow</b>meminjam
      </p>
      <GambarGelas className="cup" />
    </>
  ),
  premium: (
    <>
      <i className="atap-k" />
      <Gegi mood="bicara" size={300} lazy className="gegi napas" />
      <p className="ucap">What can I get for you?</p>
      <p className="ucap aku">Two lattes, please.</p>
    </>
  ),
};

const CATATAN = {
  basic: `Nanti bisa naik ke Premium, tambah ${NAIK_PAKET.replace(" ", "\u00a0")}.`,
  premium: "Jatah AI terisi lagi tiap pukul 00.00 WIB.",
};

interface KartuPaketProps {
  jenis: keyof typeof PAKET;
  slogan: string;
  simulasi: boolean;
  tombol: React.ReactNode;
}

/** Kartu Basic atau Premium, di landing page dan di layar /coba. */
const KartuPaket = ({ jenis, slogan, simulasi, tombol }: KartuPaketProps) => {
  const ai = jenis === "premium";
  const paket = PAKET[jenis];
  return (
    <article className={classNames("kb", ai && "ai gelap")}>
      <div className="adegan" aria-hidden="true">
        {GAMBAR[jenis]}
      </div>
      <div className="kb-i">
        <div>
          <h3>{paket.nama}</h3>
          <p className="slogan">{slogan}</p>
        </div>
        <div>
          <p className="rp">
            <b>{paket.harga}</b>
            <span className="rp-s">
              <s>
                <span className="sr">Harga normal </span>
                {paket.normal}
              </s>
              <span>sekali bayar</span>
            </span>
          </p>
          <p className="pel">
            Harga peluncuran sampai <span className="utuh">{HARGA_SAMPAI}</span>
          </p>
        </div>
        {tombol}
        <hr />
        <ul>
          {ISI[jenis](simulasi).map(({ tebal, teks, tidak }) => (
            <li key={tebal} className={tidak ? "tdk" : undefined}>
              {tidak ? <LuX className="i" /> : <LuCheck className="i" />}
              <span>
                <b>{tebal}</b>
                {teks}
              </span>
            </li>
          ))}
        </ul>
        <p className="kecil">{CATATAN[jenis]}</p>
      </div>
    </article>
  );
};

export default KartuPaket;
