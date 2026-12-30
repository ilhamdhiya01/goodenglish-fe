import React from "react";
import { FaInstagram, FaTiktok } from "react-icons/fa6";

import Gegi from "@/components/brand/Gegi";
import Logo from "@/components/brand/Logo";
import { COBA, SOSIAL, WA_ADMIN } from "@/const/kontak.constant";
import { ROUTES } from "@/routes";

import KeCoba from "./KeCoba";
import { menu } from "./menu";
import Tenda from "./Tenda";

/** "6287729175496" jadi "0877-2917-5496". */
const NOMOR = `0${WA_ADMIN.slice(2)}`.replace(/(\d{4})(\d{4})/, "$1-$2-");

const Penutup = ({ simulasi }: { simulasi: boolean }) => (
  <footer className="tutup gelap" id="penutup">
    <Tenda id="bawah" turun={9} />
    <div className="wrap ajak">
      <div>
        <h2>Giliranmu ngomong.</h2>
        <p className="lead">
          Mulai dari satu kalimat dulu. Salah nggak apa-apa, namanya juga
          latihan.
        </p>
        <div className="aksi">
          <KeCoba>Coba gratis {COBA.hari} hari</KeCoba>
          <a className="btn garis" href="#harga">
            Lihat harga
          </a>
        </div>
      </div>
      <Gegi mood="senang" size={300} lazy />
    </div>
    <div className="kaki-h">
      <div className="wrap">
        <a className="logo" href="#awal" aria-label="GoodEnglish, ke atas">
          <Logo onDark />
        </a>
        <nav aria-label="Kaki halaman">
          {menu(simulasi).map(([id, nama]) => (
            <a key={id} href={`#${id}`}>
              {nama}
            </a>
          ))}
          <a href={ROUTES.TES_LEVEL}>Tes level</a>
          <a href={ROUTES.PRIVASI}>Privasi</a>
        </nav>
        <div className="kontak">
          <span className="tanda">WhatsApp admin: {NOMOR}</span>
          <a href={SOSIAL.instagram} target="_blank" rel="noopener noreferrer">
            <FaInstagram className="i" />
            Instagram
          </a>
          <a href={SOSIAL.tiktok} target="_blank" rel="noopener noreferrer">
            <FaTiktok className="i" />
            TikTok
          </a>
        </div>
        {/* Wajib menurut lisensi model suaranya (BE tts-supertonic/README.md). */}
        <p>Suara di halaman ini dibuat oleh AI.</p>
        {simulasi && (
          <p>
            TOEFL, TOEIC, dan IELTS adalah merek milik pemiliknya masing-masing.
            GoodEnglish tidak berafiliasi dengan mereka, dan simulasi di
            aplikasi ini tidak dibuat atau disetujui oleh mereka.
          </p>
        )}
      </div>
    </div>
  </footer>
);

export default Penutup;
