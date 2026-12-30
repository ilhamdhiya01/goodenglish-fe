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
      <span className="biasa">Masuknya pakai akun Google. </span>
      Nggak ada tagihan setelahnya. Kalau cocok,{" "}
      <b>{PAKET.premium.harga.replace(" ", "\u00a0")} sekali bayar</b>, lengkap
      dengan{"\u00a0"}AI. <a href="#harga">Lihat harga</a>
    </p>
  </div>
);

export default AjakCoba;
