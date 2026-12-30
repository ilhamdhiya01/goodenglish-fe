import React from "react";

import { COBA, PAKET } from "@/const/kontak.constant";
import { API_AUTH_GOOGLE_TRIAL } from "@/routes";

import TombolWa from "./TombolWa";

/** Ajakan di layar pertama: tombol, syaratnya, dan harganya. */
const AjakCoba = () => (
  <div className="aksi ajak-c">
    <a
      className="btn cta biasa"
      href={API_AUTH_GOOGLE_TRIAL}
      rel="nofollow"
      data-hitung="trial_google"
    >
      Coba gratis {COBA.hari} hari
    </a>
    <TombolWa pesan="coba" className="btn cta dalam">
      Coba gratis {COBA.hari} hari lewat WhatsApp
    </TombolWa>
    <p>
      <span className="biasa">Masuk pakai akun Google. </span>
      Habis {COBA.hari} hari berhenti sendiri, nggak ditagih. Kalau mau lanjut,{" "}
      {PAKET.premium.nama}{" "}
      <b>{PAKET.premium.harga.replace(" ", "\u00a0")}, bayar sekali</b>.{" "}
      <a href="#harga">Lihat harga</a>
    </p>
  </div>
);

export default AjakCoba;
