import classNames from "classnames";
import React from "react";

import { pecahRumpang } from "@/lib/simulasi/tampilan-toeic";
import type { Blok } from "@/lib/simulasi/toeic.types";

type Jenis<T extends Blok["tipe"]> = Extract<Blok, { tipe: T }>;

/** Rumpang bernomor; yang sedang dikerjakan disorot. */
export const Rumpang = ({ no, kini }: { no: number; kini?: number }) => {
  const Tag = no === kini ? "mark" : "span";
  return (
    <Tag
      className={classNames(
        "inline-block min-w-16 border-b-2 px-2 text-center leading-[22px] font-bold",
        no === kini
          ? "border-accent bg-accent-tint text-accent-edge"
          : "border-ink-2 text-ink-2",
      )}
    >
      {no}
    </Tag>
  );
};

const Tulisan = ({ teks, kini }: { teks: string; kini?: number }) =>
  pecahRumpang(teks).map(({ teks: t, no }, i) =>
    no === null ? (
      <React.Fragment key={i}>
        {/* Bukti di pembahasan (tandaiBukti). */}
        {t.split(/⟦([^⟧]*)⟧/).map((x, j) =>
          j % 2 ? (
            <mark key={j} className="bg-sorot text-ink">
              {x}
            </mark>
          ) : (
            x
          ),
        )}
      </React.Fragment>
    ) : (
      <Rumpang key={i} no={no} kini={kini} />
    ),
  );

/** Label dan nilainya. */
const Isian = ({ isi, kini }: { isi: [string, string][]; kini?: number }) => (
  <dl className="m-0 grid grid-cols-[fit-content(45%)_minmax(0,1fr)] gap-x-2.5 gap-y-0.5 text-sm leading-[21px]">
    {isi.map(([label, nilai], i) => (
      <React.Fragment key={i}>
        <dt className="min-w-16 text-ink-2">
          <Tulisan teks={label} kini={kini} />
        </dt>
        <dd className="m-0 font-semibold whitespace-pre-line">
          <Tulisan teks={nilai} kini={kini} />
        </dd>
      </React.Fragment>
    ))}
  </dl>
);

/** Tabel selebar kotaknya. Yang terlalu lebar digulir di dalam kotaknya. */
const Tabel = ({
  kolom,
  baris,
  kini,
}: Omit<Jenis<"tabel">, "tipe"> & { kini?: number }) => (
  <div
    role="group"
    aria-label="Table"
    tabIndex={0}
    className="overflow-x-auto focus-ring focus-visible:-outline-offset-2!"
  >
    <table className="w-full border-collapse text-left text-[15px] leading-[21px]">
      <thead className="bg-sunken">
        <tr>
          {kolom.map((k, i) => (
            <th
              key={i}
              scope="col"
              // Kolom pertama sedikit lebih lebar, seperti mock.
              style={{ width: `${(i ? 100 : 140) / (kolom.length + 0.4)}%` }}
              className="min-w-20 py-[7px] pr-2.5 align-top font-bold whitespace-pre-line first:pl-4 last:pr-4 md:py-[9px]"
            >
              <Tulisan teks={k} kini={kini} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {baris.map((b, i) => (
          <tr key={i} className="border-t border-line">
            {b.map((isi, j) => (
              <td
                key={j}
                className="py-[7px] pr-2.5 align-top whitespace-pre-line first:pl-4 last:pr-4 md:py-[9px]"
              >
                <Tulisan teks={isi} kini={kini} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Potongan = ({
  blok,
  kini,
}: {
  blok: Exclude<Blok, { tipe: "tabel" }>;
  kini?: number;
}) => {
  if (blok.tipe === "isian") return <Isian isi={blok.isi} kini={kini} />;
  if (blok.tipe === "daftar")
    return (
      <ul className="m-0 list-disc pl-5">
        {blok.isi.map((t, i) => (
          <li key={i} className="whitespace-pre-line">
            <Tulisan teks={t} kini={kini} />
          </li>
        ))}
      </ul>
    );
  if (blok.tipe === "judul")
    return (
      <h2 className="m-0 text-[17px] leading-6 font-bold whitespace-pre-line max-md:font-extrabold">
        <Tulisan teks={blok.teks} kini={kini} />
      </h2>
    );
  if (blok.tipe === "pesan")
    return (
      <div className="flex flex-col items-start gap-1">
        <span className="flex flex-wrap items-baseline gap-x-2 text-sm leading-5">
          <span className="font-bold">{blok.oleh}</span>
          <span className="text-[13px] text-ink-2">{blok.jam}</span>
        </span>
        <p className="m-0 max-w-full rounded-md bg-sunken px-3 py-2 whitespace-pre-line">
          <Tulisan teks={blok.teks} kini={kini} />
        </p>
      </div>
    );
  return (
    <p className="m-0 whitespace-pre-line">
      <Tulisan teks={blok.teks} kini={kini} />
    </p>
  );
};

/** Tabel dan kepala surat (isian pertama) selebar kotak; sisanya berjarak. */
const kelompokkan = (teks: Blok[]) => {
  const hasil: { lebar: boolean; isi: Blok[] }[] = [];
  teks.forEach((b, i) => {
    const lebar = b.tipe === "tabel" || (i === 0 && b.tipe === "isian");
    const akhir = hasil.at(-1);
    if (akhir && !akhir.lebar && !lebar) akhir.isi.push(b);
    else hasil.push({ lebar, isi: [b] });
  });
  return hasil;
};

interface KotakTeksProps {
  teks: Blok[];
  /** Part 6: nomor rumpang yang sedang dikerjakan. */
  kini?: number;
  /** Jarak antar potongan; Part 6 sedikit lebih renggang. */
  renggang?: boolean;
  /** Read in Daily Life di iBT: huruf dan jaraknya lebih besar. */
  ibt?: boolean;
}

const KOTAK_IBT = "bg-paper text-base leading-[25px] md:leading-[27px]";
/** Judul pertama besar; judul kedua tepat di bawahnya lebih kecil. */
const ISI_IBT =
  "gap-3.5 px-5 pt-[18px] pb-5 [&>h2]:text-lg [&>h2]:leading-[25px] [&>h2]:font-extrabold [&>h2+*]:-mt-0.5 [&>h2:not(:first-child)]:text-base [&>h2:not(:first-child)]:leading-6 [&>h2:not(:first-child)]:font-bold [&>h2+h2]:-mt-3.5";

/** Satu teks bacaan atau grafik di dalam kotaknya. */
export const KotakTeks = ({ teks, kini, renggang, ibt }: KotakTeksProps) => (
  <div
    className={classNames(
      "overflow-hidden rounded-md border border-line",
      ibt
        ? KOTAK_IBT
        : "bg-surface text-[15.5px] leading-6 md:text-base md:leading-[26px]",
    )}
  >
    {kelompokkan(teks).map(({ lebar, isi }, i) => {
      const [b] = isi;
      if (b.tipe === "tabel")
        return (
          <div
            key={i}
            className="border-line not-first:border-t not-last:border-b"
          >
            <Tabel kolom={b.kolom} baris={b.baris} kini={kini} />
          </div>
        );
      if (lebar && b.tipe === "isian")
        return (
          <div key={i} className="bg-sunken px-[18px] py-3">
            <Isian isi={b.isi} kini={kini} />
          </div>
        );
      return (
        <div
          key={i}
          className={classNames(
            "flex flex-col",
            ibt ? ISI_IBT : ["px-[18px] py-4", renggang ? "gap-3.5" : "gap-3"],
          )}
        >
          {isi.map(
            (x, j) =>
              x.tipe !== "tabel" && <Potongan key={j} blok={x} kini={kini} />,
          )}
        </div>
      );
    })}
  </div>
);

/** Satu sampai tiga teks yang ditanyakan bersama, berurutan ke bawah. */
const TeksBertumpuk = ({ teks }: { teks: Blok[][] }) =>
  teks.length === 1 ? (
    <KotakTeks teks={teks[0]} />
  ) : (
    <div className="flex flex-col gap-6">
      {teks.map((t, i) => {
        const nama = `Text ${i + 1} of ${teks.length}`;
        return (
          <div key={i} role="group" aria-label={nama}>
            <span
              aria-hidden
              className="block pb-1.5 text-[13px] leading-[18px] font-bold text-ink-2"
            >
              {nama}
            </span>
            <KotakTeks teks={t} />
          </div>
        );
      })}
    </div>
  );

export default TeksBertumpuk;
