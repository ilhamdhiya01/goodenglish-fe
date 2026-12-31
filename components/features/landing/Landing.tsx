import "./landing.css";

import React from "react";

import Analitik from "@/components/shared/analitik";
import type { DataPemilik } from "@/const/kontak.constant";

import BawahHp from "./BawahHp";
import Beda from "./Beda";
import DialogPrivasi from "./DialogPrivasi";
import { gabarito } from "./font";
import { GERAK_SCRIPT } from "./gerak";
import Harga from "./Harga";
import IsiPrivasi from "./IsiPrivasi";
import Kedai from "./Kedai";
import Kepala from "./Kepala";
import Latihan from "./latihan/Latihan";
import Level from "./Level";
import Malam from "./Malam";
import Mulai from "./Mulai";
import Ngobrol from "./Ngobrol";
import Penghitung from "./Penghitung";
import Penutup from "./Penutup";
import Sehari from "./sehari/Sehari";
import Simulasi from "./Simulasi";
import Tanya from "./Tanya";

interface LandingProps {
  data: DataPemilik;
  simulasi: boolean;
}

/** Halaman `/` untuk yang belum masuk. Ke backend hanya mengirim
 * hitungan (`Penghitung`). */
const Landing = ({ data, simulasi }: LandingProps) => (
  // GERAK_SCRIPT menambah kelas sebelum React berjalan.
  <div className={`landing ${gabarito.variable}`} suppressHydrationWarning>
    <script dangerouslySetInnerHTML={{ __html: GERAK_SCRIPT }} />
    <Kepala simulasi={simulasi} />
    <main>
      <Kedai simulasi={simulasi} />
      <Malam />
      <Ngobrol />
      <Beda />
      <Harga simulasi={simulasi} />
      <Mulai lamaBalasan={data.lamaBalasan} />
      <Sehari />
      <Latihan />
      <Level />
      {simulasi && <Simulasi />}
      <Tanya simulasi={simulasi} />
    </main>
    <Penutup simulasi={simulasi} />
    <BawahHp />
    <Penghitung />
    <Analitik />
    <DialogPrivasi>
      <IsiPrivasi simulasi={simulasi} penanggung={data.privasi} />
    </DialogPrivasi>
  </div>
);

export default Landing;
