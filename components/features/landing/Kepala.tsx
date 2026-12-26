import Link from "next/link";
import React from "react";

import Logo from "@/components/brand/Logo";
import { ROUTES } from "@/routes";

import { menu } from "./menu";

const Kepala = ({ simulasi }: { simulasi: boolean }) => (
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
        <span className="pt">Sudah punya akses? </span>Masuk
      </Link>
      <a className="btn cta" href="#harga">
        Lihat harga
      </a>
    </div>
  </header>
);

export default Kepala;
