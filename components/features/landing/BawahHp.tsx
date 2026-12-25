"use client";

import classNames from "classnames";
import React, { useEffect, useState } from "react";

import TombolWa from "./TombolWa";

/** Tombol yang menempel di bawah layar HP, dari Beda sampai sebelum cara
 * mulai dan penutup (keduanya punya tombol sendiri). */
const BawahHp = ({ wa }: { wa: string }) => {
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const terlihat: Record<string, boolean> = {};
    const catat = (perubahan: IntersectionObserverEntry[]) => {
      for (const e of perubahan) terlihat[e.target.id] = e.isIntersecting;
      setTampil(terlihat.beda && !terlihat.mulai && !terlihat.penutup);
    };
    const amati = new IntersectionObserver(catat);
    // Beda dihitung juga setelah terlewati, walau pengunjungnya melompat.
    const lewat = new IntersectionObserver(catat, {
      rootMargin: "99999px 0px 0px",
    });
    lewat.observe(document.getElementById("beda")!);
    amati.observe(document.getElementById("mulai")!);
    amati.observe(document.getElementById("penutup")!);
    return () => {
      amati.disconnect();
      lewat.disconnect();
    };
  }, []);

  return (
    <div className={classNames("bawah-hp", tampil && "naik-b")}>
      <TombolWa wa={wa}>Minta akses lewat WhatsApp</TombolWa>
    </div>
  );
};

export default BawahHp;
