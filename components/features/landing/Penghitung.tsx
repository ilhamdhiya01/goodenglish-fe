"use client";

import { useEffect } from "react";

import { hitung, type Peristiwa } from "./hitung";

/** Menghitung kunjungan, yang sampai ke harga, dan tombol `data-hitung` yang
 * ditekan. Demo kopi dihitung di Kedai. */
const Penghitung = () => {
  useEffect(() => {
    hitung("visit");
    const harga = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) hitung("price");
    });
    harga.observe(document.getElementById("harga")!);
    const tekan = (e: MouseEvent) => {
      const tombol = (e.target as Element).closest<HTMLElement>(
        "[data-hitung]",
      );
      if (tombol) hitung(tombol.dataset.hitung as Peristiwa);
    };
    document.addEventListener("click", tekan);
    return () => {
      harga.disconnect();
      document.removeEventListener("click", tekan);
    };
  }, []);
  return null;
};

export default Penghitung;
