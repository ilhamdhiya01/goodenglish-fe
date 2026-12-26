import React from "react";

/** Lampu di samping judul, hanya di HP. Sinarnya memakai gradien Jendela. */
export const LampuHp = () => (
  <svg className="lampu-hp" viewBox="0 0 96 132" aria-hidden="true">
    <circle className="sinar" cx="48" cy="92" r="190" fill="url(#cb-snr)" />
    <g className="lampu">
      <path d="M48-40V44" stroke="#0a1130" strokeWidth="5" />
      <path d="M2 88a46 48 0 0 1 92 0z" fill="#ffc21a" />
      <path d="M2 88h92v8H2z" fill="#e39f00" />
      <ellipse className="bohlam" cx="48" cy="98" rx="26" ry="9" />
    </g>
  </svg>
);

/** Jendela di belakang Gegi. Langitnya mengikuti `data-waktu` di coba.css. */
export const Jendela = () => (
  <svg className="jendela" viewBox="0 0 320 420" aria-hidden="true">
    <defs>
      <linearGradient id="cb-lg-pagi" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#78abff" />
        <stop offset=".26" stopColor="#bcd3ff" />
        <stop offset=".44" stopColor="#ffe4cf" />
        <stop offset=".6" stopColor="#ffdf9c" />
      </linearGradient>
      <linearGradient id="cb-lg-siang" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a7ff2" />
        <stop offset=".62" stopColor="#bfe0ff" />
      </linearGradient>
      <linearGradient id="cb-lg-sore" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d2502c" />
        <stop offset=".62" stopColor="#ffc878" />
      </linearGradient>
      <linearGradient id="cb-lg-malam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0b1233" />
        <stop offset=".62" stopColor="#2c418f" />
      </linearGradient>
      <radialGradient id="cb-snr">
        <stop offset="0" stopColor="#ffe39a" stopOpacity=".62" />
        <stop offset=".3" stopColor="#c9a8b8" stopOpacity=".26" />
        <stop offset="1" stopColor="#8f9cf0" stopOpacity="0" />
      </radialGradient>
      <clipPath id="cb-lkg">
        <path d="M14 420V160a146 146 0 0 1 292 0v260z" />
      </clipPath>
    </defs>
    <path className="kusen" d="M0 420V160a160 160 0 0 1 320 0v260z" />
    <g clipPath="url(#cb-lkg)">
      <path
        className="lg lg-pagi"
        d="M14 420V160a146 146 0 0 1 292 0v260z"
        fill="url(#cb-lg-pagi)"
      />
      <path
        className="lg lg-siang"
        d="M14 420V160a146 146 0 0 1 292 0v260z"
        fill="url(#cb-lg-siang)"
      />
      <path
        className="lg lg-sore"
        d="M14 420V160a146 146 0 0 1 292 0v260z"
        fill="url(#cb-lg-sore)"
      />
      <path
        className="lg lg-malam"
        d="M14 420V160a146 146 0 0 1 292 0v260z"
        fill="url(#cb-lg-malam)"
      />
      <g className="bintang">
        <circle cx="140" cy="58" r="2.4" />
        <circle cx="190" cy="108" r="2" />
        <circle cx="236" cy="132" r="2.4" />
        <circle cx="52" cy="150" r="2" />
        <circle cx="142" cy="140" r="2" />
        <circle cx="284" cy="148" r="2.2" />
      </g>
      <circle className="surya" r="36" />
      <path
        className="sabit"
        d="M96 78a34 34 0 1 0 26 48 30 30 0 0 1-26-48z"
        fill="#fff3cf"
      />
      <g className="awan">
        <path d="M176 138a13 13 0 0 1 4-25 20 20 0 0 1 37-7 16 16 0 0 1 25 14 9 9 0 0 1 0 18z" />
        <path d="M34 122a9 9 0 0 1 3-17 13 13 0 0 1 24-4 11 11 0 0 1 16 10 6 6 0 0 1 0 11z" />
      </g>
      <path className="bukit" d="M0 196q46-40 96-14t92-6 132 4v240H0z" />
      <path
        className="rumah"
        d="M0 420V236l40-34 40 34h8v-38h12v-14h12v14h40v52h72v-14l46-38 46 38h14v184z"
      />
      <path
        className="jdl"
        d="M32 238h16v18H32zM98 212h13v15H98zM122 212h13v15h-13zM252 232h13v15h-13zM276 232h13v15h-13z"
      />
    </g>
    <path className="palang" d="M160 14v406M14 214h292" />
    <circle className="sinar" cx="252" cy="100" r="250" fill="url(#cb-snr)" />
    <g className="lampu">
      <path d="M252-420V34" stroke="#0a1130" strokeWidth="5" />
      <path d="M206 78a46 48 0 0 1 92 0z" fill="#ffc21a" />
      <path d="M206 78h92v8h-92z" fill="#e39f00" />
      <ellipse className="bohlam" cx="252" cy="88" rx="26" ry="9" />
    </g>
  </svg>
);
