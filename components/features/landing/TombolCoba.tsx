"use client";

import React, { useState } from "react";

import GoogleMark from "@/components/brand/GoogleMark";
import { SITUS } from "@/const/situs.constant";
import { API_AUTH_GOOGLE_TRIAL } from "@/routes";

import TombolWa from "./TombolWa";

/** Coba gratis lewat Google. Google menolak browser di dalam aplikasi
 * (Instagram, TikTok), jadi di sana WhatsApp yang didahulukan. */
const TombolCoba = () => {
  const [disalin, setDisalin] = useState(false);

  return (
    <div className="lewat">
      <a
        className="btn biasa"
        href={API_AUTH_GOOGLE_TRIAL}
        rel="nofollow"
        data-hitung="trial_google"
      >
        <GoogleMark />
        Coba gratis <span className="sr">dengan akun Google</span>
      </a>
      <span className="biasa">
        Nggak punya akun Google?{" "}
        <TombolWa pesan="coba">Minta lewat WhatsApp</TombolWa>
      </span>
      <TombolWa pesan="coba" className="btn cta dalam">
        Minta lewat WhatsApp
      </TombolWa>
      <div className="pindah dalam">
        <span>
          <b>Mau pakai akun Google?</b> Dari dalam aplikasi ini Google nggak
          bisa dibuka. Ketuk titik tiga di pojok atas, lalu pilih buka di
          browser.
        </span>
        <button
          type="button"
          className="btn"
          onClick={() =>
            void navigator.clipboard
              ?.writeText(`${SITUS}/#coba`)
              .then(() => setDisalin(true))
              // Tidak diizinkan: alamatnya sudah tertulis di tombolnya.
              .catch(() => {})
          }
        >
          {disalin ? "Alamat disalin" : `Salin alamat ${new URL(SITUS).host}`}
        </button>
      </div>
    </div>
  );
};

export default TombolCoba;
