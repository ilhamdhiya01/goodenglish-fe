import classNames from "classnames";
import React, { useLayoutEffect, useRef, useState } from "react";

import type { Grafik } from "@/lib/simulasi/ielts.types";
import {
  angkaGrafik,
  letakNama,
  namaGrafikIelts,
  sumbuGrafik,
} from "@/lib/simulasi/soal-writing";

// Grafik IELTS Writing Task 1, digambar dari datanya selebar kotaknya. Tulisan
// di dalamnya selalu 12px, jadi gambarnya tidak diperbesar atau diperkecil.

const WARNA = [
  "text-grafik-1",
  "text-grafik-2",
  "text-grafik-3",
  "text-grafik-4",
  "text-grafik-5",
  "text-grafik-6",
];
/** Garis ketiga dan seterusnya putus-putus, supaya tidak hanya beda warna. */
const PUTUS = [undefined, undefined, "9 6", "2 6"];

const KIRI = 44;
const ATAS = 22;
const BAWAH = 30;
const BARIS = 15;

const Teks = ({ children, ...p }: React.SVGProps<SVGTextElement>) => (
  <text fontSize={12} className="fill-ink-2" {...p}>
    {children}
  </text>
);

/** Nama kategori dipecah per kata supaya muat di `lebar`. */
const pecahNama = (nama: string, lebar: number): string[] => {
  const muat = Math.max(4, Math.floor(lebar / 6.4));
  return nama.split(" ").reduce<string[]>((baris, kata) => {
    const akhir = baris.at(-1);
    if (akhir !== undefined && `${akhir} ${kata}`.length <= muat)
      return [...baris.slice(0, -1), `${akhir} ${kata}`];
    return [...baris, kata];
  }, []);
};

interface GambarProps {
  g: Grafik;
  lebar: number;
  tinggi: number;
}

const GarisBatang = ({ g, lebar, tinggi }: GambarProps) => {
  const batang = g.jenis === "batang";
  const n = g.kategori.length;
  const kanan = lebar - 8;
  // Titik garis mulai 8px dari sumbu; batang membagi lebarnya sama rata.
  const petak = batang ? (kanan - KIRI) / n : (lebar - 38 - 52) / (n - 1);
  const x = (i: number) => (batang ? KIRI + petak * (i + 0.5) : 52 + petak * i);
  const nama = g.kategori.map((k) => pecahNama(k, petak - 6));
  const alas =
    tinggi - BAWAH - (Math.max(...nama.map((b) => b.length)) - 1) * BARIS;
  const sumbu = sumbuGrafik(g);
  const y = (nilai: number) => alas - (nilai / sumbu.at(-1)!) * (alas - ATAS);
  const letak = letakNama(g);
  const tebal = Math.min(34, (petak * 0.72) / g.seri.length);

  return (
    <>
      {sumbu.map((s) => (
        <React.Fragment key={s}>
          <path d={`M${KIRI} ${y(s)}H${kanan}`} className="stroke-line" />
          <Teks x={KIRI - 8} y={y(s) + 4} textAnchor="end">
            {angkaGrafik(s, g.satuan)}
          </Teks>
        </React.Fragment>
      ))}
      {nama.map((baris, i) =>
        baris.map((t, j) => (
          <Teks
            key={`${i}-${j}`}
            x={x(i)}
            y={alas + 22 + j * BARIS}
            textAnchor="middle"
          >
            {t}
          </Teks>
        )),
      )}
      {g.seri.map((s, k) => (
        <g key={s.nama} className={WARNA[k]}>
          {batang ? (
            s.nilai.map((v, i) => (
              <rect
                key={i}
                x={x(i) + (k - g.seri.length / 2) * tebal}
                y={y(v)}
                width={tebal - 2}
                height={alas - y(v)}
                fill="currentColor"
              />
            ))
          ) : (
            <polyline
              points={s.nilai.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeDasharray={PUTUS[k]}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {letak && (
            <text
              x={x(n - 1)}
              y={y(s.nilai.at(-1)!) + (letak[k] === "atas" ? -10 : 16)}
              textAnchor="end"
              fontSize={14}
              fontWeight={700}
              fill="currentColor"
            >
              {s.nama}
            </text>
          )}
        </g>
      ))}
    </>
  );
};

/** Satu lingkaran per seri, berjajar, angkanya di luar potongannya. */
const Lingkaran = ({ g, lebar, tinggi }: GambarProps) => {
  const kolom = lebar / g.seri.length;
  const r = Math.min(kolom / 2 - 34, (tinggi - 24) / 2 - 22);
  const cy = 24 + (tinggi - 24) / 2;
  return g.seri.map((s, k) => {
    const cx = kolom * (k + 0.5);
    const total = s.nilai.reduce((a, b) => a + b, 0);
    const titik = (bagian: number, jarak: number) => {
      const sudut = bagian * 2 * Math.PI - Math.PI / 2;
      return [cx + jarak * Math.cos(sudut), cy + jarak * Math.sin(sudut)];
    };
    return (
      <g key={s.nama}>
        <text
          x={cx}
          y={14}
          textAnchor="middle"
          fontSize={14}
          fontWeight={700}
          className="fill-ink"
        >
          {s.nama}
        </text>
        {s.nilai.map((v, i) => {
          if (!v) return null;
          const awal = s.nilai.slice(0, i).reduce((a, b) => a + b, 0) / total;
          const akhir = awal + v / total;
          const [ax, ay] = titik(awal, r);
          const [bx, by] = titik(akhir, r);
          const [tx, ty] = titik((awal + akhir) / 2, r + 17);
          return (
            <g key={i} className={WARNA[i]}>
              {v === total ? (
                <circle cx={cx} cy={cy} r={r} fill="currentColor" />
              ) : (
                <path
                  d={`M${cx} ${cy}L${ax} ${ay}A${r} ${r} 0 ${v / total > 0.5 ? 1 : 0} 1 ${bx} ${by}Z`}
                  fill="currentColor"
                  className="stroke-surface"
                  strokeWidth={2}
                />
              )}
              <Teks x={tx} y={ty + 4} textAnchor="middle">
                {angkaGrafik(v, g.satuan)}
              </Teks>
            </g>
          );
        })}
      </g>
    );
  });
};

const Tabel = ({ g, className }: { g: Grafik; className?: string }) => (
  <table className={classNames("w-full border-collapse text-left", className)}>
    <thead>
      <tr>
        {[g.namaKategori, ...g.seri.map((s) => s.nama)].map((t) => (
          <th
            key={t}
            scope="col"
            className="border-b border-control px-3 py-2 align-bottom text-sm leading-5 font-bold"
          >
            {t}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {g.kategori.map((k, i) => (
        <tr key={k}>
          <th
            scope="row"
            className="border-t border-line px-3 py-2 leading-[22px] font-semibold"
          >
            {k}
          </th>
          {g.seri.map((s) => (
            <td
              key={s.nama}
              className="border-t border-line px-3 py-2 leading-[22px] tabular-nums"
            >
              {angkaGrafik(s.nilai[i], g.satuan)}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

/** Kotak warna atau potongan garis dengan namanya. */
const Keterangan = ({ g }: { g: Grafik }) => (
  <ul
    aria-hidden
    className="m-0 flex list-none flex-wrap justify-center gap-x-4 gap-y-1 p-0 px-3 pb-2 text-[13px] leading-5 font-semibold text-ink"
  >
    {(g.jenis === "lingkaran" ? g.kategori : g.seri.map((s) => s.nama)).map(
      (t, i) => (
        <li key={t} className="inline-flex items-center gap-1.5">
          <svg width={18} height={12} className={WARNA[i]}>
            {g.jenis === "garis" ? (
              <path
                d="M1.5 6H16.5"
                stroke="currentColor"
                strokeWidth={3}
                strokeDasharray={PUTUS[i] && "5 4"}
                strokeLinecap="round"
              />
            ) : (
              <rect x={3} width={12} height={12} rx={2} fill="currentColor" />
            )}
          </svg>
          {t}
        </li>
      ),
    )}
  </ul>
);

const GrafikIelts = ({ grafik: g }: { grafik: Grafik }) => {
  const kotak = useRef<HTMLDivElement>(null);
  const [lebar, setLebar] = useState(500);
  useLayoutEffect(() => {
    const el = kotak.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ukur = () => {
      // 0 selama tabnya tersembunyi di HP.
      if (el.clientWidth) setLebar(el.clientWidth);
    };
    ukur();
    const o = new ResizeObserver(ukur);
    o.observe(el);
    return () => o.disconnect();
  }, []);

  if (g.jenis === "tabel")
    return (
      <div
        tabIndex={0}
        role="group"
        aria-label={namaGrafikIelts(g)}
        className="overflow-x-auto rounded-xl border border-line bg-surface p-1 focus-ring max-md:rounded-md"
      >
        {g.satuan && (
          <p className="m-0 px-3 pt-2 text-[13px] leading-[18px] text-ink-2">
            {g.satuan}
          </p>
        )}
        <Tabel g={g} />
      </div>
    );

  const tinggi = lebar < 420 ? 190 : 250;
  return (
    <div className="rounded-xl border border-line bg-surface p-4 max-md:rounded-md max-md:px-[3px] max-md:py-1.5">
      {g.satuan !== "%" && (
        <p aria-hidden className="m-0 px-2 pb-1 text-xs leading-4 text-ink-2">
          {g.satuan}
        </p>
      )}
      <div ref={kotak}>
        <svg
          role="img"
          aria-label={namaGrafikIelts(g)}
          width={lebar}
          height={tinggi}
          viewBox={`0 0 ${lebar} ${tinggi}`}
          className="block max-w-full"
        >
          {g.jenis === "lingkaran" ? (
            <Lingkaran g={g} lebar={lebar} tinggi={tinggi} />
          ) : (
            <GarisBatang g={g} lebar={lebar} tinggi={tinggi} />
          )}
        </svg>
      </div>
      {!letakNama(g) && <Keterangan g={g} />}
      {/* Angkanya untuk pembaca layar. */}
      <div className="sr-only">
        <Tabel g={g} />
      </div>
    </div>
  );
};

export default GrafikIelts;
