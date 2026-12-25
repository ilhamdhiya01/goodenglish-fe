import Link from "next/link";
import React from "react";

import Logo from "@/components/brand/Logo";
import { ROUTES } from "@/routes";

import { menu } from "./menu";
import TombolWa from "./TombolWa";

interface KepalaProps {
  wa: string;
  simulasi: boolean;
}

const Kepala = ({ wa, simulasi }: KepalaProps) => (
  <header className="papan">
    <div className="wrap">
      <a className="logo" href="#awal" aria-label="GoodEnglish, ke atas">
        <Logo />
      </a>
      <nav aria-label="Isi halaman">
        {menu(simulasi).map(([id, nama]) => (
          <a key={id} href={`#${id}`}>
            {nama}
          </a>
        ))}
      </nav>
      <Link className="masuk" href={ROUTES.ACCESS} prefetch={false}>
        <span className="pt">Punya akses? </span>Masuk
      </Link>
      <TombolWa wa={wa}>Minta akses</TombolWa>
    </div>
  </header>
);

export default Kepala;
