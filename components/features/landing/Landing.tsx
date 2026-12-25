import "./landing.css";

import { Gabarito } from "next/font/google";
import React from "react";

import type { DataPemilik } from "@/const/kontak.constant";

import BawahHp from "./BawahHp";
import Beda from "./Beda";
import DialogPrivasi from "./DialogPrivasi";
import DialogWa from "./DialogWa";
import { GERAK_SCRIPT } from "./gerak";
import IsiPrivasi from "./IsiPrivasi";
import Kedai from "./Kedai";
import Kepala from "./Kepala";
import Latihan from "./latihan/Latihan";
import Level from "./Level";
import Malam from "./Malam";
import Mulai from "./Mulai";
import Penutup from "./Penutup";
import Sehari from "./sehari/Sehari";
import Simulasi from "./Simulasi";
import Situasi from "./Situasi";
import Tanya from "./Tanya";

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
  // GERAK_SCRIPT menambah kelas sebelum React berjalan.
  <div className={`landing ${gabarito.variable}`} suppressHydrationWarning>
    <script dangerouslySetInnerHTML={{ __html: GERAK_SCRIPT }} />
    <Kepala wa={data.wa} simulasi={simulasi} />
    <main>
      <Kedai wa={data.wa} simulasi={simulasi} />
      <Malam />
      <Beda />
      <Situasi />
      <Sehari wa={data.wa} />
      <Latihan />
      <Level />
      {simulasi && <Simulasi />}
      <Mulai data={data} />
      <Tanya data={data} simulasi={simulasi} />
    </main>
    <Penutup wa={data.wa} simulasi={simulasi} />
    <BawahHp wa={data.wa} />
    {!data.wa && <DialogWa />}
    <DialogPrivasi>
      <IsiPrivasi simulasi={simulasi} penanggung={data.privasi} />
    </DialogPrivasi>
  </div>
);

export default Landing;
