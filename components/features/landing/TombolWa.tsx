import React from "react";

import { PAKET, WA_ADMIN } from "@/const/kontak.constant";

// Nama di baris terakhir, supaya pembeli langsung mengetik di sana.
const beli = ({ nama, harga }: { nama: string; harga: string }) =>
  `Halo Admin, aku mau beli GoodEnglish ${nama} yang ${harga}.\n` +
  "Email waktu coba gratis (kalau pernah): \nNamaku: ";

/** Pesan yang sudah terisi waktu chat admin dibuka. */
export const PESAN = {
  basic: beli(PAKET.basic),
  premium: beli(PAKET.premium),
  coba: "Halo Admin, aku mau coba GoodEnglish gratis dulu.\nNamaku: ",
  tanya: "Halo Admin, aku mau tanya soal GoodEnglish.\n",
};

/** Atribut tautan yang membuka chat admin dengan pesan ini. */
export const keWa = (pesan: string) => ({
  href: `https://wa.me/${WA_ADMIN}?text=${encodeURIComponent(pesan)}`,
  target: "_blank",
  rel: "noopener noreferrer",
});

interface TombolWaProps {
  pesan: keyof typeof PESAN;
  className?: string;
  children: React.ReactNode;
}

const TombolWa = ({ pesan, className, children }: TombolWaProps) => (
  <a className={className} {...keWa(PESAN[pesan])}>
    {children}
  </a>
);

export default TombolWa;
