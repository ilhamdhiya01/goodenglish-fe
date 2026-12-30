"use client";

import React, { useRef, useState } from "react";

import { PAKET } from "@/const/kontak.constant";

import { gerakanMinimal } from "./gerak";
import KartuPaket from "./KartuPaket";
import TombolWa from "./TombolWa";

type Jenis = keyof typeof PAKET;

/** Dua kartu paket: berdampingan di layar lebar, digeser di HP. Di HP kedua
 * harganya tetap terbaca di tombol atas, walau kartunya belum digeser. */
const DuaPaket = ({ simulasi }: { simulasi: boolean }) => {
  const geser = useRef<HTMLDivElement>(null);
  const [aktif, setAktif] = useState<Jenis>("premium");

  const keKartu = (jenis: Jenis) =>
    geser.current!.scrollTo({
      left: jenis === "premium" ? 0 : geser.current!.scrollWidth,
      behavior: gerakanMinimal() ? "auto" : "smooth",
    });

  return (
    <>
      <div className="pilih-p" role="group" aria-label="Pilih paket">
        {(["premium", "basic"] as const).map((jenis) => (
          <button
            key={jenis}
            type="button"
            aria-pressed={aktif === jenis}
            onClick={() => keKartu(jenis)}
          >
            <b>{PAKET[jenis].nama}</b>
            <span>{PAKET[jenis].harga}</span>
          </button>
        ))}
      </div>
      <div
        ref={geser}
        className="geser-p"
        onScroll={(e) => {
          const g = e.currentTarget;
          const tengah = (g.scrollWidth - g.clientWidth) / 2;
          setAktif(g.scrollLeft > tengah ? "basic" : "premium");
        }}
      >
        <KartuPaket
          jenis="basic"
          slogan="Belajar sendiri, tanpa AI."
          simulasi={simulasi}
          tombol={
            <TombolWa pesan="basic" className="btn tepi">
              Beli Basic lewat WhatsApp
            </TombolWa>
          }
        />
        <KartuPaket
          jenis="premium"
          slogan="Semua isi Basic, plus ngobrol dengan AI."
          simulasi={simulasi}
          tombol={
            <TombolWa pesan="premium" className="btn cta">
              Beli Premium lewat WhatsApp
            </TombolWa>
          }
        />
      </div>
    </>
  );
};

export default DuaPaket;
