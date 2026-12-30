import React from "react";

import Gegi from "@/components/brand/Gegi";
import { ROUTES } from "@/routes";

/** Pijakan tangga level: ajakan ke tes level (/tes-level, tanpa login). */
const TesLevel = () => (
  <div className="pijak">
    <div className="kata-p">
      <h3>Kamu di anak tangga yang mana?</h3>
      <p>
        Cek dengan 20 soal, sekitar 10 menit. Gratis, dan nggak perlu daftar.
        Hasilnya perkiraan, misalnya A2–B1.
      </p>
      <a className="btn biru" href={ROUTES.TES_LEVEL}>
        Cek levelku
      </a>
    </div>
    <div className="contoh-p" aria-hidden="true">
      <div className="secarik" lang="en">
        <p>
          My sister <u /> in Bandung.
        </p>
        <span>live</span>
        <span>lives</span>
      </div>
      <Gegi mood="berpikir" size={300} lazy />
    </div>
  </div>
);

export default TesLevel;
