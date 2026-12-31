"use client";

import { useEffect } from "react";

import { GA_ID, SITUS } from "@/const/situs.constant";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...isi: unknown[]) => void;
  }
}

// Uni Eropa, Islandia, Liechtenstein, Norwegia, Inggris, Swiss: cookie perlu
// izin dulu, jadi di sana GA berjalan tanpa cookie.
const PERLU_IZIN =
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(
    " ",
  );

const IKLAN_MATI = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

const pasang = (config: object) => {
  window.dataLayer = [];
  // GA hanya membaca objek `arguments`, bukan array biasa.
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  const { gtag } = window;
  gtag("consent", "default", { ...IKLAN_MATI, analytics_storage: "granted" });
  gtag("consent", "default", {
    ...IKLAN_MATI,
    analytics_storage: "denied",
    region: PERLU_IZIN,
  });
  gtag("js", new Date());
  gtag("config", GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ...config,
  });

  // Skripnya menunggu halamannya selesai dimuat.
  const muat = () => {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.append(s);
  };
  if (document.readyState === "complete") muat();
  else window.addEventListener("load", muat, { once: true });
};

interface AnalitikProps {
  /** Halaman pertama setelah coba gratis dimulai: dihitung sebagai `sign_up`. */
  cobaDimulai?: boolean;
}

/** Google Analytics, hanya di halaman yang memasangnya (halaman depan, tes
 * level, sambutan coba gratis) dan hanya di alamat aslinya, supaya tes dan
 * komputer developer tidak ikut terhitung. */
const Analitik = ({ cobaDimulai = false }: AnalitikProps) => {
  useEffect(() => {
    if (!GA_ID || location.origin !== SITUS) return;
    // GA mencatat sendiri tiap perpindahan halaman. Tanpa ini, halaman belajar
    // yang dibuka dari sini ikut terkirim.
    const mati = `ga-disable-${GA_ID}`;
    const saklar = window as unknown as Record<string, boolean>;
    saklar[mati] = false;
    if (!window.gtag)
      // Kembali dari Google bukan berarti Google yang mendatangkannya.
      pasang(cobaDimulai ? { ignore_referrer: true } : {});
    if (cobaDimulai) window.gtag!("event", "sign_up", { method: "Google" });
    return () => {
      saklar[mati] = true;
    };
  }, [cobaDimulai]);
  return null;
};

export default Analitik;
