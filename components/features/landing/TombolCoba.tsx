"use client";

import React, { useState } from "react";

import GoogleMark from "@/components/brand/GoogleMark";
import { isInAppBrowser } from "@/lib/helpers/in-app-browser.helper";
import { API_AUTH_GOOGLE_TRIAL } from "@/routes";

import TombolWa from "./TombolWa";

/** Coba gratis lewat Google. Google menolak browser di dalam aplikasi
 * (Instagram, TikTok), jadi di sana pengunjungnya diminta pindah dulu. */
const TombolCoba = () => {
  const [pindah, setPindah] = useState(false);
  const [disalin, setDisalin] = useState(false);

  return (
    <div className="lewat">
      <a
        className="btn"
        href={API_AUTH_GOOGLE_TRIAL}
        rel="nofollow"
        data-hitung="trial_google"
        onClick={(e) => {
          if (!isInAppBrowser(navigator.userAgent)) return;
          e.preventDefault();
          setPindah(true);
        }}
      >
        <GoogleMark />
        Coba gratis <span className="sr">dengan akun Google</span>
      </a>
      <div role="status">
        {pindah && (
          <div className="pindah">
            Google nggak bisa dibuka dari dalam aplikasi ini. Buka{" "}
            <b>goodenglish.my.id</b> di Chrome atau Safari, ya.{" "}
            <button
              type="button"
              onClick={() =>
                void navigator.clipboard
                  ?.writeText(`${window.location.origin}/#coba`)
                  .then(() => setDisalin(true))
                  // Tidak diizinkan: alamatnya sudah tertulis di atas.
                  .catch(() => {})
              }
            >
              {disalin ? "Alamat disalin" : "Salin alamat"}
            </button>
          </div>
        )}
      </div>
      <span>
        Nggak punya akun Google?{" "}
        <TombolWa pesan="coba">Minta lewat WhatsApp</TombolWa>
      </span>
    </div>
  );
};

export default TombolCoba;
