import classNames from "classnames";
import React from "react";
import { LuArrowDown } from "react-icons/lu";

import type { KelompokIsian } from "@/lib/simulasi/ielts.types";
import { pecahRumpang } from "@/lib/simulasi/tampilan-toeic";
import type { Blok } from "@/lib/simulasi/toeic.types";

type Kolom = (no: number) => React.ReactNode;

/** Tulisan dengan kolom jawaban di tempat kosongnya. */
const Tulisan = ({ teks, kolom }: { teks: string; kolom: Kolom }) =>
  pecahRumpang(teks).map(({ teks: t, no }, i) => (
    <React.Fragment key={i}>{no === null ? t : kolom(no)}</React.Fragment>
  ));

/** Baris formulir: label, lalu isinya sejajar dengan kolomnya. */
const Isian = ({ isi, kolom }: { isi: [string, string][]; kolom: Kolom }) => (
  <dl className="m-0">
    {isi.map(([label, nilai], i) => (
      <div
        key={i}
        className={classNames(
          "grid min-h-14 grid-cols-[96px_minmax(0,1fr)] items-center gap-3 border-line px-4 py-1.5 md:min-h-[58px] md:grid-cols-[190px_minmax(0,1fr)] md:px-6",
          "not-first:border-t",
        )}
      >
        <dt className="text-sm leading-[19px] text-ink-2 md:text-[15px]">
          <Tulisan teks={label} kolom={kolom} />
        </dt>
        <dd className="m-0 flex flex-wrap items-center gap-[7px] [&>[data-soal]]:m-0">
          {pecahRumpang(nilai).map(({ teks, no }, j) =>
            no === null ? (
              <span key={j} className="whitespace-pre-line">
                {teks.trim()}
              </span>
            ) : (
              <React.Fragment key={j}>{kolom(no)}</React.Fragment>
            ),
          )}
        </dd>
      </div>
    ))}
  </dl>
);

const Tabel = ({
  kolom: kepala,
  baris,
  isi,
}: {
  kolom: string[];
  baris: string[][];
  isi: Kolom;
}) => (
  <div
    role="group"
    aria-label="Table"
    tabIndex={0}
    className="overflow-x-auto focus-ring focus-visible:-outline-offset-2!"
  >
    <table className="w-full border-collapse text-left">
      <thead className="bg-sunken">
        <tr>
          {kepala.map((k, i) => (
            <th
              key={i}
              scope="col"
              className="min-w-28 px-3 py-2.5 align-top font-bold first:pl-4 last:pr-4 lg:first:pl-6 lg:last:pr-6"
            >
              <Tulisan teks={k} kolom={isi} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {baris.map((b, i) => (
          <tr key={i} className="border-t border-line">
            {b.map((teks, j) => (
              <td
                key={j}
                className="px-3 py-2 whitespace-pre-line first:pl-4 last:pr-4 lg:first:pl-6 lg:last:pr-6"
              >
                <Tulisan teks={teks} kolom={isi} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Potongan = ({ blok, kolom }: { blok: Blok; kolom: Kolom }) => {
  if (blok.tipe === "isian") return <Isian isi={blok.isi} kolom={kolom} />;
  if (blok.tipe === "tabel")
    return <Tabel kolom={blok.kolom} baris={blok.baris} isi={kolom} />;
  if (blok.tipe === "daftar")
    return (
      <ul className="m-0 list-disc py-2.5 pr-4 pl-9 md:pr-6 md:pl-11">
        {blok.isi.map((t, i) => (
          <li key={i} className="py-1 whitespace-pre-line">
            <Tulisan teks={t} kolom={kolom} />
          </li>
        ))}
      </ul>
    );
  if (blok.tipe === "judul")
    return (
      <h3 className="m-0 bg-sunken px-4 py-3.5 text-base leading-[22px] font-bold md:px-6">
        <Tulisan teks={blok.teks} kolom={kolom} />
      </h3>
    );
  return (
    <div data-paragraf className="px-4 py-3.5 whitespace-pre-line md:px-6">
      <Tulisan teks={blok.teks} kolom={kolom} />
    </div>
  );
};

/**
 * Isi soal yang dilengkapi dengan mengetik atau memilih kata. `isi` sudah
 * diberi nomor (nomoriRumpang); `kolom` menggambar tempat kosongnya.
 */
const IsianIelts = ({
  jenis,
  isi,
  kolom,
}: {
  jenis: KelompokIsian["jenis"];
  isi: Blok[];
  kolom: Kolom;
}) => {
  // Paragrafnya <div>, karena Select juga <div>. Kalimat dan jawaban singkat
  // berdiri sendiri, seperti soal lain.
  if (jenis === "Kalimat" || jenis === "Jawaban singkat")
    return (
      <div className="flex flex-col gap-3 md:gap-4">
        {isi.map((b, i) => (
          <div
            key={i}
            className="m-0 text-[15.5px] leading-[25px] font-semibold md:text-base md:leading-[26px]"
          >
            {"teks" in b && <Tulisan teks={b.teks} kolom={kolom} />}
          </div>
        ))}
      </div>
    );
  if (jenis === "Bagan")
    return (
      <ol className="m-0 flex list-none flex-col items-center gap-1.5 p-0 text-[15.5px] leading-[25px] md:text-base md:leading-[26px]">
        {isi.map((b, i) => (
          <React.Fragment key={i}>
            <li className="w-full rounded-[10px] border border-line bg-surface px-4 py-3 text-center">
              {"teks" in b && <Tulisan teks={b.teks} kolom={kolom} />}
            </li>
            {i < isi.length - 1 && (
              <li aria-hidden className="text-ink-2">
                <LuArrowDown size={18} />
              </li>
            )}
          </React.Fragment>
        ))}
      </ol>
    );
  return (
    <div
      className={classNames(
        "overflow-hidden rounded-[10px] border border-line bg-surface text-[15px] leading-[26px] [&>*+*]:border-t [&>*+*]:border-line",
        // Potongan tulisan yang berurutan dibaca sebagai satu catatan.
        "[&>[data-paragraf]+[data-paragraf]]:border-t-0 [&>[data-paragraf]+[data-paragraf]]:pt-0 [&>[data-paragraf]+ul]:border-t-0 [&>[data-paragraf]+ul]:pt-0 [&>ul+[data-paragraf]]:border-t-0",
      )}
    >
      {isi.map((b, i) => (
        <Potongan key={i} blok={b} kolom={kolom} />
      ))}
    </div>
  );
};

export default IsianIelts;
