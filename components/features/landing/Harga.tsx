import classNames from "classnames";
import React from "react";
import { LuCheck, LuX } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import {
  COBA,
  HARGA_SAMPAI,
  JATAH,
  NAIK_PAKET,
  PAKET,
} from "@/const/kontak.constant";

import { GambarGelas } from "./GambarKedai";
import TombolWa from "./TombolWa";

interface Isi {
  tebal: string;
  teks: string;
  /** Hanya di Premium; dicoret di Basic. */
  ai?: boolean;
}

const isiPaket = (simulasi: boolean): Isi[] => [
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
    tebal: "31 situasi ngobrol",
    teks: `, ${JATAH.sesi} sesi sehari`,
    ai: true,
  },
  { tebal: `${JATAH.tanya} pertanyaan ke AI`, teks: " sehari", ai: true },
  ...(simulasi
    ? [{ tebal: "Catatan AI", teks: " buat Writing dan Speaking", ai: true }]
    : []),
];

interface KartuProps {
  paket: { nama: string; harga: string; normal: string };
  slogan: string;
  /** Paket ini memuat fitur AI. */
  ai?: boolean;
  simulasi: boolean;
  gambar: React.ReactNode;
  tombol: React.ReactNode;
  catatan: string;
}

const Kartu = ({
  paket,
  slogan,
  ai,
  simulasi,
  gambar,
  tombol,
  catatan,
}: KartuProps) => (
  <article className={classNames("kb", ai && "ai gelap")}>
    <div className="adegan" aria-hidden="true">
      {gambar}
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
        {isiPaket(simulasi).map((x) => {
          const teks = (
            <>
              <b>{x.tebal}</b>
              {x.teks}
            </>
          );
          return x.ai && !ai ? (
            <li key={x.tebal} className="tdk">
              <LuX className="i" />
              <span>
                <span className="sr">Tidak termasuk: </span>
                <s>{teks}</s>
              </span>
            </li>
          ) : (
            <li key={x.tebal}>
              <LuCheck className="i" />
              <span>{teks}</span>
            </li>
          );
        })}
      </ul>
      <p className="kecil">{catatan}</p>
    </div>
  </article>
);

/** Dua paket sekali bayar, dan coba gratis di mejanya. */
const Harga = ({ simulasi }: { simulasi: boolean }) => (
  <section className="harga" id="harga">
    <div className="wrap rak">
      <div className="rak-k">
        <h2>Cukup bayar sekali.</h2>
        <div className="sub">
          <p className="lead">
            Nggak ada langganan. Mau ngobrol dengan AI? Ambil Premium. Kalau
            latihan sendiri, Basic cukup.
          </p>
          <a className="ke-coba" href="#coba">
            Coba gratis dulu
          </a>
        </div>
      </div>
      <Kartu
        paket={PAKET.basic}
        slogan="Belajar sendiri, tanpa AI."
        simulasi={simulasi}
        gambar={
          <>
            <Gegi mood="belajar" size={300} className="gegi" />
            <p className="hafal">
              <b>borrow</b>meminjam
            </p>
            <GambarGelas className="cup" />
          </>
        }
        tombol={
          <TombolWa pesan="basic" className="btn tepi">
            Beli Basic lewat WhatsApp
          </TombolWa>
        }
        catatan={`Nanti bisa naik ke Premium, tambah ${NAIK_PAKET}.`}
      />
      <Kartu
        paket={PAKET.premium}
        slogan="Semua isi Basic, plus ngobrol dengan AI."
        ai
        simulasi={simulasi}
        gambar={
          <>
            <i className="atap-k" />
            <Gegi mood="bicara" size={300} className="gegi napas" />
            <p className="ucap">What can I get for you?</p>
            <p className="ucap aku">Two lattes, please.</p>
          </>
        }
        tombol={
          <TombolWa pesan="premium" className="btn cta">
            Beli Premium lewat WhatsApp
          </TombolWa>
        }
        catatan="Jatah AI terisi lagi tiap pukul 00.00 WIB."
      />
    </div>
    <div className="meja-h gelap">
      <div className="wrap icip" id="coba">
        <svg className="cup" viewBox="0 0 46 43" aria-hidden="true">
          <path d="M5 4h36l-5 34q-1 5-6 5H16q-5 0-6-5z" fill="#fff" />
          <path d="M29 4h12l-5 34q-1 5-6 5h-5z" fill="#e6e0d0" />
          <ellipse cx="23" cy="5" rx="19" ry="5" fill="#fdfcf9" />
          <ellipse cx="23" cy="5.5" rx="15.5" ry="3.4" fill="#7a3d22" />
        </svg>
        <h3>
          Masih ragu? Coba gratis <span className="utuh">{COBA.hari} hari</span>
          .
        </h3>
        <p>
          Semua isi Premium bisa dicoba, dengan jatah {COBA.tanya} pertanyaan ke
          AI dan {COBA.sesi} sesi ngobrol sehari. Habis itu berhenti sendiri,
          nggak ada tagihan. Kalau lanjut beli dalam {COBA.simpan} hari,
          progresmu masih ada.
        </p>
        <TombolWa pesan="coba" className="btn">
          Coba gratis lewat WhatsApp
        </TombolWa>
      </div>
    </div>
  </section>
);

export default Harga;
