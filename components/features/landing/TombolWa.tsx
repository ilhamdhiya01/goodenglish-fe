import React from "react";

import { PAKET, WA_ADMIN } from "@/const/kontak.constant";

// Nama di baris terakhir, supaya pembeli langsung mengetik di sana.
const beli = ({ nama, harga }: { nama: string; harga: string }) =>
  `Halo Admin, aku mau beli GoodEnglish ${nama} yang ${harga}.\n` +
  "Sudah pernah coba gratis: ya / belum\nNamaku: ";

/** Pesan yang sudah terisi waktu chat admin dibuka. */
export const PESAN = {
  basic: beli(PAKET.basic),
  premium: beli(PAKET.premium),
  coba: "Halo Admin, aku mau coba GoodEnglish gratis dulu.\nNamaku: ",
  tanya: "Halo Admin, aku mau tanya soal GoodEnglish.\n",
};

interface TombolWaProps {
  pesan: keyof typeof PESAN;
  className?: string;
  children: React.ReactNode;
}

const TombolWa = ({ pesan, className, children }: TombolWaProps) => (
  <a
    className={className}
    href={`https://wa.me/${WA_ADMIN}?text=${encodeURIComponent(PESAN[pesan])}`}
    target="_blank"
    rel="noopener noreferrer"
  >
    {children}
  </a>
);

export default TombolWa;
