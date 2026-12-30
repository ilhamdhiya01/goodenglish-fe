"use client";

import classNames from "classnames";
import React, { useEffect, useState } from "react";

import KeCoba from "./KeCoba";

/** Bagian yang sudah punya tombolnya sendiri. */
const PUNYA_TOMBOL = ["harga", "mulai", "penutup"];

/** Tombol yang menempel di bawah layar HP, mulai dari Situasi. */
const BawahHp = () => {
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const terlihat: Record<string, boolean> = {};
    const catat = (perubahan: IntersectionObserverEntry[]) => {
      for (const e of perubahan) terlihat[e.target.id] = e.isIntersecting;
      setTampil(terlihat.situasi && !PUNYA_TOMBOL.some((id) => terlihat[id]));
    };
    const amati = new IntersectionObserver(catat);
    // Situasi dihitung juga setelah terlewati, walau pengunjungnya melompat.
    const lewat = new IntersectionObserver(catat, {
      rootMargin: "99999px 0px 0px",
    });
    lewat.observe(document.getElementById("situasi")!);
    for (const id of PUNYA_TOMBOL) amati.observe(document.getElementById(id)!);
    return () => {
      amati.disconnect();
      lewat.disconnect();
    };
  }, []);

  return (
    <nav
      aria-label="Harga dan coba gratis"
      className={classNames("bawah-hp", tampil && "naik-b")}
    >
      <a className="btn tepi" href="#harga">
        Lihat harga
      </a>
      <KeCoba />
    </nav>
  );
};

export default BawahHp;
