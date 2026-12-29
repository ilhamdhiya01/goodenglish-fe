import "./landing.css";

import React from "react";

import Logo from "@/components/brand/Logo";
import { ROUTES } from "@/routes";

import { gabarito } from "./font";
import IsiPrivasi from "./IsiPrivasi";
import TombolWa from "./TombolWa";

interface HalamanPrivasiProps {
  simulasi: boolean;
  penanggung: string;
}

/** Halaman `/privasi`. Isinya sama dengan dialog di landing page. */
const HalamanPrivasi = ({ simulasi, penanggung }: HalamanPrivasiProps) => (
  <div className={`landing ${gabarito.variable}`}>
    <header className="papan">
      <div className="wrap">
        <a
          className="logo"
          href={ROUTES.ROOT}
          aria-label="GoodEnglish, ke halaman depan"
        >
          <Logo />
        </a>
      </div>
    </header>
    <main className="wrap priv-h">
      <h1>Kebijakan privasi</h1>
      <div className="priv-i">
        <IsiPrivasi judul="h2" simulasi={simulasi} penanggung={penanggung} />
      </div>
      <p>
        Ada yang mau ditanyakan soal datamu?{" "}
        <TombolWa pesan="tanya">Tanya admin di WhatsApp</TombolWa>
      </p>
    </main>
  </div>
);

export default HalamanPrivasi;
