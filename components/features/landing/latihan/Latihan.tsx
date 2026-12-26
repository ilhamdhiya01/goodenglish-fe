"use client";

import React, { useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

import { gerakanMinimal } from "../gerak";
import { Baca, Grammar, Kosakata, Lafal, Simak, TanyaAi } from "./Ubin";

const JUMLAH = 6;

/** Enam latihan yang bisa dicoba: berjajar di komputer, digeser di HP. */
const Latihan = () => {
  const geser = useRef<HTMLDivElement>(null);
  const [ke, setKe] = useState(0);
  const hp = useMediaQuery("(max-width: 899px)");

  /** Kartu yang paling kiri di layar. */
  const posisi = () => {
    const g = geser.current!;
    if (g.scrollLeft >= g.scrollWidth - g.clientWidth - 4) return JUMLAH - 1;
    const x = g.scrollLeft + 80;
    return [...g.children].findLastIndex(
      (u) => (u as HTMLElement).offsetLeft - g.offsetLeft <= x,
    );
  };
  const keKartu = (i: number) =>
    geser.current!.children[
      Math.max(0, Math.min(JUMLAH - 1, i))
    ].scrollIntoView({
      block: "nearest",
      inline: "start",
      behavior: gerakanMinimal() ? "auto" : "smooth",
    });

  return (
    <section className="latihan" id="materi">
      <div className="wrap">
        <div className="kepala">
          <h2>Coba dulu latihannya.</h2>
          <p className="lead">
            Ini boleh dicoba tanpa daftar. Di aplikasi, soal yang salah dan kata
            yang kamu simpan nanti muncul lagi di Ulang.
          </p>
        </div>
        <div
          ref={geser}
          className="mozaik"
          role="group"
          aria-label="Contoh latihan"
          tabIndex={hp ? 0 : undefined}
          onScroll={() => setKe(posisi())}
          onKeyDown={(e) => {
            const arah = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
            if (!hp || !arah || e.target !== e.currentTarget) return;
            e.preventDefault();
            keKartu(posisi() + arah);
          }}
        >
          <Baca />
          <Kosakata />
          <Grammar />
          <Simak />
          <Lafal />
          <TanyaAi />
        </div>
        <div className="geser">
          <span>
            {ke + 1} dari {JUMLAH}
          </span>
          <div>
            <button
              type="button"
              aria-label="Latihan sebelumnya"
              onClick={() => keKartu(posisi() - 1)}
            >
              <LuChevronLeft className="i" />
            </button>
            <button
              type="button"
              aria-label="Latihan berikutnya"
              onClick={() => keKartu(posisi() + 1)}
            >
              <LuChevronRight className="i" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Latihan;
