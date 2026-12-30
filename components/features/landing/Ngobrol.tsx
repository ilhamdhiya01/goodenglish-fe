"use client";

import classNames from "classnames";
import React, { useState } from "react";

import NgobrolLive from "./NgobrolLive";
import { panah } from "./panah";
import Situasi from "./Situasi";
import { hentikanSuara } from "./suara";

const CARA = [
  {
    id: "main-peran",
    nama: "Main peran",
    isi: "Ada situasinya, boleh diketik",
  },
  {
    id: "ngobrol-live",
    nama: "Ngobrol Live",
    isi: "Pilih topik, langsung bicara",
  },
];

/** Dua cara ngobrol dengan AI di satu bagian. */
const Ngobrol = () => {
  const [cara, setCara] = useState(0);
  /** Pindah cara memulai ulang contohnya. */
  const [kunjungan, setKunjungan] = useState(0);

  const pilih = (i: number) => {
    if (i === cara) return;
    hentikanSuara();
    setKunjungan((n) => n + 1);
    setCara(i);
  };

  return (
    <section
      className={classNames("ngobrol", cara === 1 && "larut gelap")}
      id="situasi"
    >
      <div className="wrap">
        <div className="kepala">
          <h2>Dua cara ngobrol sama AI.</h2>
          <p className="lead">
            Lagi di tempat ramai? Ketik saja di Main peran. Mau latihan bicara
            langsung? Pilih Ngobrol Live, rasanya mirip teleponan.{" "}
            <span className="pkt">Keduanya di Premium</span>
          </p>
        </div>
        <div
          className="cara"
          role="tablist"
          aria-label="Cara ngobrol"
          onKeyDown={panah(pilih)}
        >
          {CARA.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={c.id}
              aria-controls={`isi-${c.id}`}
              aria-selected={i === cara}
              tabIndex={i === cara ? 0 : -1}
              onClick={() => pilih(i)}
            >
              <b>{c.nama}</b>
              <span>{c.isi}</span>
            </button>
          ))}
        </div>
        <div
          className="situasi-s"
          role="tabpanel"
          id="isi-main-peran"
          aria-labelledby="main-peran"
          hidden={cara !== 0}
        >
          <Situasi key={kunjungan} />
        </div>
        <div
          className="live"
          role="tabpanel"
          id="isi-ngobrol-live"
          aria-labelledby="ngobrol-live"
          hidden={cara !== 1}
        >
          <NgobrolLive key={kunjungan} />
        </div>
      </div>
    </section>
  );
};

export default Ngobrol;
