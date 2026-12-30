import React from "react";

import { COBA } from "@/const/kontak.constant";

import DuaPaket from "./DuaPaket";
import TombolCoba from "./TombolCoba";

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
        </div>
      </div>
      <div className="icip" id="coba">
        <svg className="cup" viewBox="0 0 46 43" aria-hidden="true">
          <path d="M5 4h36l-5 34q-1 5-6 5H16q-5 0-6-5z" fill="#fff" />
          <path d="M29 4h12l-5 34q-1 5-6 5h-5z" fill="#e6e0d0" />
          <ellipse cx="23" cy="5" rx="19" ry="5" fill="#fdfcf9" />
          <ellipse cx="23" cy="5.5" rx="15.5" ry="3.4" fill="#7a3d22" />
        </svg>
        <h3>
          Belum yakin? Coba gratis{" "}
          <span className="utuh">{COBA.hari} hari</span>.
        </h3>
        <p>
          Semua isi Premium bisa dicoba, dengan jatah {COBA.tanya} pertanyaan ke
          AI dan {COBA.sesi} sesi Main peran sehari, plus {COBA.ngobrol} kali
          Ngobrol Live. Habis itu berhenti sendiri, nggak ada tagihan. Kalau
          lanjut beli dalam {COBA.simpan} hari, progresmu masih ada.
        </p>
        <TombolCoba />
      </div>
      <DuaPaket simulasi={simulasi} />
    </div>
    <div className="meja-h" aria-hidden="true" />
  </section>
);

export default Harga;
