import "./landing.css";

import { Gabarito } from "next/font/google";
import React from "react";

import type { DataPemilik } from "@/const/kontak.constant";

import DialogPrivasi from "./DialogPrivasi";
import DialogWa from "./DialogWa";
import IsiPrivasi from "./IsiPrivasi";
import Kepala from "./Kepala";
import Penutup from "./Penutup";

// Judul landing page. Font lainnya dari app/layout.tsx.
const gabarito = Gabarito({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-gabarito",
  display: "swap",
});

interface LandingProps {
  data: DataPemilik;
  simulasi: boolean;
}

/** Halaman `/` untuk yang belum masuk. Tidak memanggil backend. */
const Landing = ({ data, simulasi }: LandingProps) => (
  <div className={`landing ${gabarito.variable}`}>
    <Kepala wa={data.wa} simulasi={simulasi} />
    <main id="awal" />
    <Penutup wa={data.wa} simulasi={simulasi} />
    {!data.wa && <DialogWa />}
    <DialogPrivasi>
      <IsiPrivasi simulasi={simulasi} penanggung={data.privasi} />
    </DialogPrivasi>
  </div>
);

export default Landing;
