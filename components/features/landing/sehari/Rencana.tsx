import classNames from "classnames";
import React from "react";
import type { IconType } from "react-icons";
import {
  LuBookOpen,
  LuCheck,
  LuCirclePlus,
  LuHeadphones,
  LuMessagesSquare,
  LuNewspaper,
  LuPencil,
  LuPuzzle,
  LuRotateCcw,
} from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";

import type { IdLangkah, Langkah } from "../data";

const IKON: Record<IdLangkah, IconType> = {
  ulang: LuRotateCcw,
  kata: LuBookOpen,
  masuk: LuNewspaper,
  bentuk: LuPuzzle,
  pakai: LuPencil,
  lancar: LuHeadphones,
  plus: LuCirclePlus,
  peran: LuMessagesSquare,
};

/** Bola satu langkah; tercentang kalau sudah selesai. */
export const Bola = ({ l, beres }: { l: Langkah; beres: boolean }) => {
  const Ikon = beres ? LuCheck : IKON[l.id];
  return (
    <span
      className="bl"
      style={{ "--b": l.warna } as React.CSSProperties}
      aria-hidden="true"
    >
      <Ikon className="i" />
    </span>
  );
};

/** Keadaan hari ini, dipakai komputer, HP, dan bola di luar HP. */
export interface Hari {
  langkah: Langkah[];
  beres: IdLangkah[];
  /** Nomor langkah yang bolanya di depan. */
  depan: number;
  menit: number;
}

export const jumlahBeres = ({ langkah, beres }: Hari) =>
  langkah.filter((l) => beres.includes(l.id)).length;

const SINAR = Array.from({ length: 9 }, (_, i) => i * 20 - 80);

/** Sapaan "Selamat pagi" dengan matahari terbit. */
export const Sapaan = ({ id }: { id: string }) => (
  <div className="slmt">
    <svg viewBox="0 0 52 52" aria-hidden="true">
      <defs>
        <radialGradient id={`mth-${id}`} cx=".35" cy=".3" r=".78">
          <stop offset="0" stopColor="#fff8dc" />
          <stop offset=".4" stopColor="#ffd24d" />
          <stop offset="1" stopColor="#e88f08" />
        </radialGradient>
        <linearGradient id={`bkt-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f1e1" />
          <stop offset="1" stopColor="#d6c8a4" />
        </linearGradient>
      </defs>
      <g fill="#f7b32b">
        {SINAR.map((s) => (
          <path
            key={s}
            d="M24.6 7.5 26 2.5l1.4 5z"
            transform={`rotate(${s} 26 28)`}
          />
        ))}
      </g>
      <circle cx="26" cy="28" r="13" fill={`url(#mth-${id})`} />
      <path
        d="M3 46.5C9 37 18 33 26 33S43 37 49 46.5Q49 48 47 48H5Q3 48 3 46.5Z"
        fill={`url(#bkt-${id})`}
      />
    </svg>
    Selamat pagi
  </div>
);

export const TabRencana = () => (
  <>
    <span className="on">Hari ini</span>
    <span>Minggu ini</span>
    <span>Progres</span>
  </>
);

/** "2/6 langkah · 25 menit"; angkanya membesar sebentar saat bertambah. */
export const Hitungan = ({ hari }: { hari: Hari }) => {
  const n = jumlahBeres(hari);
  const teks = `${n}/${hari.langkah.length} langkah`;
  return (
    <p className={classNames("jml", n > 0 && "baru")}>
      <b key={teks}>{teks}</b> · {hari.menit} menit
    </p>
  );
};

/** "Mulai: Ulang", "Lanjut: Kata", atau "Selesai". */
export const ajakanMulai = (hari: Hari) => {
  const n = jumlahBeres(hari);
  if (n === hari.langkah.length) return "Selesai";
  return `${n ? "Lanjut" : "Mulai"}: ${hari.langkah[hari.depan].nama}`;
};

interface OrbitHariProps {
  hari: Hari;
  /** Bola yang diklik (hanya di komputer). */
  pilih?: (i: number) => void;
}

/** Orbit langkah mengelilingi Gegi, seperti di halaman Rencana. */
export const OrbitHari = ({ hari, pilih }: OrbitHariProps) => {
  const { langkah, beres, depan } = hari;
  const n = langkah.length;
  const usai = jumlahBeres(hari) === n;
  return (
    <>
      <div
        className="oval"
        style={
          { "--n": n, "--r": `${(depan * 360) / n}deg` } as React.CSSProperties
        }
      >
        <Gegi mood={usai ? "bangga" : "biasa"} size={300} />
        <ul>
          {langkah.map((l, i) => {
            // 1 = paling depan, -1 = di belakang Gegi.
            const maju = Math.sin(
              ((61 - ((i - depan) * 360) / n) * Math.PI) / 180,
            );
            return (
              <li
                key={l.id}
                data-langkah={l.id}
                className={classNames(
                  maju > -0.12 && "dpn",
                  i === depan && !usai && "akt",
                  beres.includes(l.id) && "beres",
                )}
                style={
                  {
                    "--i": i,
                    zIndex: Math.round(20 + maju * 15),
                  } as React.CSSProperties
                }
                onClick={pilih && (() => pilih(i))}
              >
                <Bola l={l} beres={beres.includes(l.id)} />
                <b>{l.nama}</b>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="ket-r">
        <b>{usai ? "Selesai untuk hari ini." : langkah[depan].nama}</b>
        <span>{usai ? "Sampai besok." : langkah[depan].isi}</span>
      </p>
    </>
  );
};
