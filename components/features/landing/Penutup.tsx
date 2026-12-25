import Link from "next/link";
import React from "react";

import Gegi from "@/components/brand/Gegi";
import Logo from "@/components/brand/Logo";
import { ROUTES } from "@/routes";

import { menu } from "./menu";
import Tenda from "./Tenda";
import TombolWa from "./TombolWa";

interface PenutupProps {
  wa: string;
  simulasi: boolean;
}

const Penutup = ({ wa, simulasi }: PenutupProps) => (
  <footer className="tutup gelap" id="penutup">
    <Tenda id="bawah" turun={9} />
    <div className="wrap ajak">
      <div>
        <h2>Giliranmu ngomong.</h2>
        <p className="lead">
          Tulis ke admin, terima tokenmu, lalu mulai dari satu kalimat. Salah
          dulu tidak apa-apa.
        </p>
        <div className="aksi">
          <TombolWa wa={wa}>Minta akses lewat WhatsApp</TombolWa>
          <Link className="btn garis" href={ROUTES.ACCESS} prefetch={false}>
            Sudah punya akses? Masuk
          </Link>
        </div>
      </div>
      <Gegi mood="senang" size={300} />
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
          <a href="#privasi">Privasi</a>
        </nav>
        {wa && <span className="tanda">WhatsApp admin: +{wa}</span>}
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
