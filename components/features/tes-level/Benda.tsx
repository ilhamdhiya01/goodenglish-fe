import React from "react";

import type { Benda as IsiBenda } from "./soal";

/** Teks dengan bagian kosong (`_`), terisi begitu ada yang dipilih. */
const Isian = ({ teks, isi }: { teks: string; isi?: string }) => {
  const [awal, akhir] = teks.split("_");
  if (akhir === undefined) return <>{teks}</>;
  return (
    <>
      {awal}
      <u>{isi ?? <span className="sr">(kosong)</span>}</u>
      {akhir}
    </>
  );
};

/** Yang dibaca sebelum pertanyaannya. Soal suara ditangani Dengar.tsx; di
 * pembahasan yang tampil naskahnya. */
const Benda = ({ b, isi }: { b: IsiBenda; isi?: string }) => {
  switch (b.jenis) {
    case "kalimat":
      return (
        <p className="isian" lang="en">
          <Isian teks={b.teks} isi={isi} />
        </p>
      );
    case "obrolan":
      return (
        <div className="obrol">
          <small>{b.nama}</small>
          <p lang="en">{b.teks}</p>
          {b.balas && b.balas !== "_" && (
            <p className="aku" lang="en">
              <Isian teks={b.balas} isi={isi} />
            </p>
          )}
        </div>
      );
    case "surat":
      return (
        <div className="surel">
          <small>Dari {b.dari}</small>
          <strong lang="en">{b.judul}</strong>
          <p lang="en">{b.teks}</p>
        </div>
      );
    case "artikel":
      return (
        <div className="bacaan" lang="en">
          <strong>{b.judul}</strong>
          <p>{b.teks}</p>
        </div>
      );
    case "papan":
      return (
        <div className="plang" lang="en">
          <strong>{b.judul}</strong>
          <p>{b.teks}</p>
        </div>
      );
    case "suara":
      return (
        <div className="naskah" lang="en">
          {b.naskah.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      );
  }
};

export default Benda;
