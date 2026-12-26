import React from "react";

import { PILIHAN_MENIT } from "../data";
import {
  ajakanMulai,
  type Hari,
  Hitungan,
  jumlahBeres,
  OrbitHari,
  Sapaan,
  TabRencana,
} from "./Rencana";

interface KomputerProps {
  hari: Hari;
  perangkat: "komputer" | "tablet";
  tema: string;
  /** Langkah yang diklik; dibuka di HP. */
  buka: (i: number) => void;
  mulai: () => void;
}

/** Halaman Rencana di komputer atau tablet: bingkainya foto aplikasi, bagian
 * tengahnya hidup. Yang bisa dipakai adalah HP-nya; di sini klik hanya jalan
 * pintas untuk mouse. */
const Komputer = ({ hari, perangkat, tema, buka, mulai }: KomputerProps) => (
  <div
    className="km alat"
    role="img"
    aria-label={`Halaman Rencana di ${perangkat}, tema ${tema}, ${jumlahBeres(hari)} dari ${hari.langkah.length} langkah selesai`}
  >
    <i className="lt" />
    <div className="ren">
      <Sapaan id="km" />
      <p className="sub">
        Senin · Minggu 1 · Kenalan &amp; rutinitas harian ·{" "}
        {hari.langkah.length} langkah, {hari.menit} menit hari ini.
      </p>
      <span className="mul" onClick={mulai}>
        {ajakanMulai(hari)}
      </span>
      <div className="tabs">
        <TabRencana />
        <span className="pl-w">
          {PILIHAN_MENIT.map((m) => (
            <span key={m} className={m === hari.menit ? "on" : undefined}>
              {m} mnt
            </span>
          ))}
        </span>
      </div>
      <Hitungan hari={hari} />
      <OrbitHari hari={hari} pilih={buka} />
      <span className="buka" onClick={() => buka(hari.depan)}>
        Buka
      </span>
    </div>
  </div>
);

export default Komputer;
