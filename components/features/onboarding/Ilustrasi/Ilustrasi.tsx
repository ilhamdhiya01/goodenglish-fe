import type { ReactNode } from "react";

/* Ilustrasi kartu pembuka; path disalin dari mock v2 ("Alur pembuka dengan ilustrasi").
   Warna lewat token tema, jadi ikut Gelap/Buku/Retro. */

// Cincin durasi: busur = menit/60 dari keliling (2π·27 ≈ 169.6).
const cincin = (n: number) => (
  <>
    <circle
      className="fill-surface stroke-line"
      cx="75"
      cy="40"
      r="27"
      strokeWidth="8"
    />
    <circle
      className="stroke-accent"
      cx="75"
      cy="40"
      r="27"
      fill="none"
      strokeWidth="8"
      strokeLinecap="round"
      strokeDasharray={`${Math.round((1696 * n) / 60) / 10} 200`}
      transform="rotate(-90 75 40)"
    />
    <text
      className="fill-ink"
      x="75"
      y="47"
      textAnchor="middle"
      fontSize="20"
      fontWeight="800"
    >
      {n}
    </text>
  </>
);

const GAMBAR: Record<NamaIlustrasi, { vb: string; isi: ReactNode }> = {
  harian: {
    vb: "0 0 150 80",
    isi: (
      <>
        <rect
          className="fill-surface stroke-line"
          x="10"
          y="10"
          width="80"
          height="30"
          rx="10"
        />
        <rect
          className="fill-control/60"
          x="21"
          y="19"
          width="46"
          height="5"
          rx="2.5"
        />
        <rect
          className="fill-line"
          x="21"
          y="28"
          width="30"
          height="5"
          rx="2.5"
        />
        <rect
          className="fill-accent"
          x="58"
          y="44"
          width="80"
          height="27"
          rx="10"
        />
        <rect
          className="fill-surface"
          x="69"
          y="55"
          width="40"
          height="5"
          rx="2.5"
        />
        <rect
          className="fill-surface/65"
          x="114"
          y="55"
          width="13"
          height="5"
          rx="2.5"
        />
        <circle className="fill-ilustrasi" cx="30" cy="58" r="11" />
        <circle className="fill-ink" cx="26" cy="56" r="1.6" />
        <circle className="fill-ink" cx="34" cy="56" r="1.6" />
        <path
          className="stroke-ink"
          d="M25.5 61q4.5 4 9 0"
          fill="none"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </>
    ),
  },
  kerja: {
    vb: "0 0 150 80",
    isi: (
      <>
        <rect
          className="fill-surface stroke-line"
          x="12"
          y="12"
          width="88"
          height="56"
          rx="8"
        />
        <circle className="fill-ilustrasi" cx="28" cy="28" r="7" />
        <rect
          className="fill-control/60"
          x="41"
          y="22"
          width="44"
          height="5"
          rx="2.5"
        />
        <rect
          className="fill-line"
          x="41"
          y="31"
          width="28"
          height="4"
          rx="2"
        />
        <rect
          className="fill-line"
          x="22"
          y="45"
          width="68"
          height="4"
          rx="2"
        />
        <rect
          className="fill-line"
          x="22"
          y="54"
          width="48"
          height="4"
          rx="2"
        />
        <path
          className="stroke-ink"
          d="M110 36v-6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6"
          fill="none"
          strokeWidth="3"
        />
        <rect
          className="fill-ink"
          x="98"
          y="35"
          width="40"
          height="30"
          rx="6"
        />
        <rect className="fill-accent" x="98" y="47" width="40" height="3" />
        <rect
          className="fill-ilustrasi"
          x="114"
          y="44"
          width="8"
          height="9"
          rx="2"
        />
      </>
    ),
  },
  "luar-negeri": {
    vb: "0 0 150 80",
    isi: (
      <>
        <path
          className="stroke-accent"
          d="M40 22Q86 -8 126 24"
          fill="none"
          strokeWidth="2"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        <circle className="fill-ilustrasi" cx="40" cy="22" r="3.5" />
        <rect
          className="fill-surface stroke-line"
          x="10"
          y="28"
          width="92"
          height="42"
          rx="8"
        />
        <rect className="fill-ink" x="20" y="37" width="22" height="7" rx="2" />
        <path
          className="stroke-control/60"
          d="M47 40.5h10m-3-3l3 3-3 3"
          fill="none"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          className="fill-control/60"
          x="62"
          y="37"
          width="12"
          height="7"
          rx="2"
        />
        <rect
          className="fill-line"
          x="20"
          y="51"
          width="38"
          height="4"
          rx="2"
        />
        <rect
          className="fill-line"
          x="20"
          y="59"
          width="26"
          height="4"
          rx="2"
        />
        <path className="stroke-line" d="M80 32v34" strokeDasharray="3 3" />
        <rect className="fill-ink" x="86" y="38" width="2" height="22" />
        <rect className="fill-ink" x="90" y="38" width="1.5" height="22" />
        <rect className="fill-ink" x="93.5" y="38" width="3" height="22" />
        <circle className="fill-accent" cx="126" cy="30" r="13" />
        <path className="fill-surface" d="M119 31l14-7-5 14-3-5.5z" />
      </>
    ),
  },
  baru: {
    vb: "28 8 98 64",
    isi: (
      <>
        <circle className="fill-ilustrasi" cx="112" cy="22" r="10" />
        <rect
          className="fill-line"
          x="30"
          y="64"
          width="90"
          height="5"
          rx="2.5"
        />
        <path
          className="stroke-ink"
          d="M75 64V38"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          className="fill-accent"
          d="M75 50C60 50 54 40 54 30C68 30 75 38 75 50z"
        />
        <path
          className="fill-ink"
          d="M75 42C90 42 96 32 96 22C82 22 75 30 75 42z"
        />
      </>
    ),
  },
  tahu: {
    vb: "18 10 114 62",
    isi: (
      <>
        <rect
          className="fill-line"
          x="26"
          y="50"
          width="20"
          height="18"
          rx="4"
        />
        <rect
          className="fill-accent"
          x="52"
          y="38"
          width="20"
          height="30"
          rx="4"
        />
        <rect
          className="fill-line"
          x="78"
          y="26"
          width="20"
          height="42"
          rx="4"
        />
        <rect
          className="fill-line"
          x="104"
          y="14"
          width="20"
          height="54"
          rx="4"
        />
        <circle className="fill-ink" cx="62" cy="24" r="8" />
        <path
          className="stroke-surface"
          d="M58 24l3 3 5-6"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  tes: {
    vb: "12 4 130 72",
    isi: (
      <>
        <rect
          className="fill-surface stroke-line"
          x="18"
          y="8"
          width="84"
          height="64"
          rx="8"
        />
        <rect
          className="fill-control/60"
          x="28"
          y="17"
          width="52"
          height="5"
          rx="2.5"
        />
        <circle
          className="stroke-control/60"
          cx="32"
          cy="35"
          r="4"
          fill="none"
          strokeWidth="1.6"
        />
        <rect
          className="fill-line"
          x="42"
          y="32.5"
          width="46"
          height="5"
          rx="2.5"
        />
        <circle className="fill-accent" cx="32" cy="48" r="4.5" />
        <rect
          className="fill-control/60"
          x="42"
          y="45.5"
          width="36"
          height="5"
          rx="2.5"
        />
        <circle
          className="stroke-control/60"
          cx="32"
          cy="61"
          r="4"
          fill="none"
          strokeWidth="1.6"
        />
        <rect
          className="fill-line"
          x="42"
          y="58.5"
          width="42"
          height="5"
          rx="2.5"
        />
        <circle className="fill-ink" cx="122" cy="40" r="15" />
        <path className="fill-surface" d="M114 37h4l5-4v14l-5-4h-4z" />
        <path
          className="stroke-ilustrasi"
          d="M127 35q4 5 0 10"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    ),
  },
  d15: { vb: "40 5 70 70", isi: cincin(15) },
  d25: { vb: "40 5 70 70", isi: cincin(25) },
  d40: { vb: "40 5 70 70", isi: cincin(40) },
};

export type NamaIlustrasi =
  | "harian"
  | "kerja"
  | "luar-negeri"
  | "baru"
  | "tahu"
  | "tes"
  | "d15"
  | "d25"
  | "d40";

export const Ilustrasi = ({
  nama,
  className,
}: {
  nama: NamaIlustrasi;
  className?: string;
}) => (
  <svg aria-hidden="true" viewBox={GAMBAR[nama].vb} className={className}>
    {GAMBAR[nama].isi}
  </svg>
);
