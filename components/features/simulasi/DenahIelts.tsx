import React from "react";

import type { BentukDenah, Denah } from "@/lib/simulasi/ielts.types";
import { SISI_HURUF } from "@/lib/simulasi/tampilan-ielts";

const PANAH = { atas: "↑", kanan: "→", bawah: "↓", kiri: "←" } as const;
const LEBAR_LABEL = 0.58;
const HURUF_DENAH = "ABCDEFGH";

/** Label di tengah bentuknya. Di HP gambarnya mengecil, jadi hurufnya
 * dibesarkan selama masih muat di `lebar` dan `tinggi`. */
const Label = ({
  x,
  y,
  teks,
  ukuran,
  lebar,
  tinggi,
  className,
}: {
  x: number;
  y: number;
  teks: string;
  ukuran: number;
  lebar: number;
  tinggi: number;
  className: string;
}) => {
  const muat = Math.min(
    (lebar * 0.94) / (teks.length * LEBAR_LABEL),
    tinggi * 0.78,
  );
  const desktop = Math.min(ukuran, muat);
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fontWeight={700}
      style={
        {
          "--besar": `${desktop}px`,
          "--besar-hp": `${Math.max(desktop, Math.min(21, muat))}px`,
        } as React.CSSProperties
      }
      className={`text-[length:var(--besar)] max-md:text-[length:var(--besar-hp)] ${className}`}
    >
      {teks}
    </text>
  );
};

const Bentuk = ({ b }: { b: BentukDenah }) => {
  if (b.jenis === "jalan")
    return (
      <path
        d={b.d}
        fill="none"
        strokeWidth={16}
        strokeLinecap="round"
        className="stroke-denah-jalan"
      />
    );
  if (b.jenis === "bulat") {
    const air = b.warna === "air";
    return (
      <>
        <ellipse
          cx={b.x}
          cy={b.y}
          rx={b.rx}
          ry={b.ry}
          strokeWidth={air ? 2 : 0}
          className={
            air ? "fill-denah-air stroke-denah-air-line" : "fill-denah-pohon"
          }
        />
        {b.label && (
          <Label
            x={b.x}
            y={b.y}
            teks={b.label}
            ukuran={17}
            lebar={b.rx * 1.8}
            tinggi={b.ry * 1.6}
            className={air ? "fill-on-denah-air" : "fill-ink"}
          />
        )}
      </>
    );
  }
  const gelap = b.warna === "gelap";
  return (
    <>
      <rect
        x={b.x}
        y={b.y}
        width={b.lebar}
        height={b.tinggi}
        strokeWidth={gelap ? 0 : 2}
        className={gelap ? "fill-ink" : "fill-surface stroke-ink-2"}
      />
      {b.label && (
        <Label
          x={b.x + b.lebar / 2}
          y={b.y + b.tinggi / 2}
          teks={b.label}
          ukuran={15}
          lebar={b.lebar}
          tinggi={b.tinggi}
          className={gelap ? "fill-paper" : "fill-ink"}
        />
      )}
    </>
  );
};

/** Warna kotak huruf di pembahasan. */
const NADA = {
  benar: {
    kotak: "fill-ok-bg stroke-ok",
    huruf: "fill-ok",
  },
  salah: {
    kotak: "fill-bad-bg stroke-bad",
    huruf: "fill-bad",
  },
  biasa: { kotak: "fill-surface stroke-ink", huruf: "fill-ink" },
};

/** Denah Listening Part 2, digambar dari datanya. */
const DenahIelts = ({
  denah,
  kunci,
  pilih,
}: {
  denah: Denah;
  /** Pembahasan: huruf yang benar dan yang dipilih, ditandai di denahnya. */
  kunci?: number;
  pilih?: number;
}) => (
  <svg
    role="img"
    aria-label={
      kunci === undefined
        ? denah.alt
        : `${denah.alt}. Correct answer: ${HURUF_DENAH[kunci]}`
    }
    viewBox={`0 0 ${denah.lebar} ${denah.tinggi}`}
    className="block w-full rounded-[10px]"
  >
    <rect
      width={denah.lebar}
      height={denah.tinggi}
      className={
        denah.latar === "taman" ? "fill-denah-taman" : "fill-denah-gedung"
      }
    />
    {denah.bentuk.map((b, i) => (
      <Bentuk key={i} b={b} />
    ))}
    {denah.utara && (
      <text
        x={denah.lebar - 32}
        y={36}
        textAnchor="middle"
        fontWeight={700}
        className="fill-ink-2 text-[16px] max-md:text-[19px]"
      >
        N {PANAH[denah.utara]}
      </text>
    )}
    {denah.huruf.map(([x, y], i) => {
      const nada =
        NADA[i === kunci ? "benar" : i === pilih ? "salah" : "biasa"];
      return (
        <g key={i}>
          <rect
            x={x - SISI_HURUF / 2}
            y={y - SISI_HURUF / 2}
            width={SISI_HURUF}
            height={SISI_HURUF}
            rx={6}
            strokeWidth={2}
            className={nada.kotak}
          />
          <text
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            fontWeight={700}
            className={`text-[19px] max-md:text-[21px] ${nada.huruf}`}
          >
            {HURUF_DENAH[i]}
          </text>
        </g>
      );
    })}
  </svg>
);

export default DenahIelts;
