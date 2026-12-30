import classNames from "classnames";
import React, { useEffect, useRef } from "react";

import Gegi from "@/components/brand/Gegi";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import FocusHeader from "@/components/ui/focus-header";

import type { Giliran } from "./data";
import { Gambar } from "./gambar";
import { DUA_TOMBOL, LATAR } from "./Potongan";

/** Yang terakhir terjadi dengan satu kata; kosong kalau dilewati. */
export type Hasil = "pas" | "ulang" | "salah" | "yakin" | "samar";

const KET: Record<Exclude<Hasil, "salah">, string> = {
  pas: "Langsung pas",
  ulang: "Pas setelah diulang",
  yakin: "Menurutmu sudah benar",
  samar: "Belum jelas",
};

interface SelesaiProps {
  daftar: Giliran[];
  hasil: (Hasil | undefined)[];
  onUlangi: (kata: Giliran[]) => void;
  onKeluar: () => void;
}

/** Daftar katanya, tanpa skor: yang ketukar bisa langsung diulang. */
const Selesai = ({ daftar, hasil, onUlangi, onKeluar }: SelesaiProps) => {
  const judul = useRef<HTMLHeadingElement>(null);
  useEffect(() => judul.current?.focus({ preventScroll: true }), []);
  const salah = daftar.filter((_, i) => hasil[i] === "salah");
  const adaPas = hasil.some((h) => h === "pas" || h === "ulang");
  return (
    <div className="flex flex-col gap-[18px]">
      <FocusHeader title="Ucapkan" onBack={onKeluar} />
      <header className="flex items-center gap-[18px]">
        <Gegi
          mood={salah.length ? "senang" : adaPas ? "berhasil" : "biasa"}
          size={112}
          className="max-md:size-[88px]"
        />
        <div>
          <h1
            ref={judul}
            tabIndex={-1}
            className="m-0 text-2xl leading-[30px] font-extrabold text-balance text-ink outline-none md:text-[27px] md:leading-[34px] md:font-bold"
          >
            {salah.length
              ? `${salah.length} kata masih ketukar`
              : adaPas
                ? "Nggak ada yang ketukar"
                : "Belum ada yang kedengaran pas"}
          </h1>
          <p className="m-0 text-pretty text-ink-2">
            {salah.length
              ? "Ulangi yang ini saja. Pelan-pelan nggak apa-apa."
              : adaPas
                ? "Besok coba bunyi yang lain, ya."
                : "Kalau suaramu susah ditangkap, coba lagi di tempat yang lebih sepi."}
          </p>
        </div>
      </header>
      <ul className="m-0 grid list-none gap-2.5 p-0 md:grid-cols-2">
        {daftar.map(({ kata, mirip }, i) => {
          const h = hasil[i];
          const pas = h === "pas" || h === "ulang";
          return (
            <li
              key={kata.teks}
              className={classNames(
                "grid grid-cols-[84px_1fr] items-center gap-x-3.5 rounded-xl border p-3",
                pas
                  ? "border-ok-line bg-ok-bg"
                  : h === "salah"
                    ? "border-line bg-warn-bg"
                    : "border-line bg-sunken",
              )}
            >
              <span
                aria-hidden
                className={classNames(
                  "row-span-2 grid overflow-clip rounded-md",
                  pas ? LATAR.pas : h === "salah" ? LATAR.salah : LATAR.biru,
                )}
              >
                <Gambar kata={h === "salah" ? mirip.teks : kata.teks} />
              </span>
              <b
                lang="en"
                className="block self-end text-[19px] leading-6 text-ink"
              >
                {kata.teks}
              </b>
              <span className="self-start text-sm leading-5 text-ink-2">
                {h === "salah"
                  ? `Masih kedengaran ${mirip.teks}`
                  : h
                    ? KET[h]
                    : "Dilewati"}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="m-0 max-w-[62ch] text-sm text-pretty text-ink-2">
        Pengeceknya komputer, jadi bisa keliru. Kalau ragu, bandingkan sendiri
        dengan contohnya.
      </p>
      <div className="flex gap-2.5">
        <ActionBar className={salah.length ? DUA_TOMBOL : undefined}>
          <Button
            variant={salah.length ? "outline" : "dark"}
            size="lg"
            onClick={onKeluar}
          >
            {salah.length ? "Selesai" : "Pilih bunyi lain"}
          </Button>
          {salah.length > 0 && (
            <Button variant="dark" size="lg" onClick={() => onUlangi(salah)}>
              Ulangi {salah.length} kata
            </Button>
          )}
        </ActionBar>
      </div>
    </div>
  );
};

export default Selesai;
