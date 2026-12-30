import classNames from "classnames";
import React, { useEffect, useRef } from "react";

import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import FocusHeader from "@/components/ui/focus-header";
import SpeakButton from "@/components/ui/speak-button";

import type { Giliran } from "./data";
import { Gambar, Mulut } from "./gambar";
import { LATAR, Tulisan } from "./Potongan";

interface KenalanProps {
  giliran: Giliran;
  onMulai: () => void;
  onKeluar: () => void;
}

/** Dengar bedanya dan lihat bentuk mulutnya, sebelum diminta mengucapkan. */
const Kenalan = ({
  giliran: { kata, cara, mirip, caraMirip },
  onMulai,
  onKeluar,
}: KenalanProps) => {
  const judul = useRef<HTMLHeadingElement>(null);
  useEffect(() => judul.current?.focus({ preventScroll: true }), []);
  return (
    <div className="flex flex-col gap-3.5 md:gap-[18px]">
      <FocusHeader title="Ucapkan" onBack={onKeluar} />
      <Button onClick={onKeluar} className="self-start max-md:hidden">
        Keluar
      </Button>
      <header>
        <h1
          ref={judul}
          tabIndex={-1}
          className="m-0 text-2xl leading-[30px] font-extrabold text-ink outline-none md:text-[27px] md:leading-[34px] md:font-bold"
        >
          Dengar dulu bedanya
        </h1>
        <p className="m-0 text-ink-2">
          Perhatikan bentuk mulutnya, lalu tirukan sebisanya.
        </p>
      </header>
      <div className="grid gap-3 md:grid-cols-2 md:gap-4">
        {[
          { k: kata, c: cara, latar: LATAR.biru },
          { k: mirip, c: caraMirip, latar: LATAR.krem },
        ].map(({ k, c, latar }) => (
          <Card
            key={k.teks}
            pad="sm"
            className="grid! grid-cols-[132px_1fr] gap-0! overflow-clip p-0! md:block!"
          >
            <span
              aria-hidden
              className={classNames(
                "grid place-items-center overflow-clip p-3 md:h-[210px]",
                latar,
              )}
            >
              <Gambar
                kata={k.teks}
                className="w-full overflow-visible md:w-[218px]"
              />
            </span>
            <div className="flex flex-col justify-center gap-2 p-3.5 md:gap-3.5 md:p-[18px]">
              <div className="flex items-center justify-between gap-2.5">
                <span className="flex flex-col">
                  <Tulisan kata={k} className="text-[28px] md:text-[34px]" />
                  <span className="text-ink-2">{k.arti}</span>
                </span>
                <SpeakButton
                  size="lg"
                  text={k.teks}
                  title={`Dengar ${k.teks}`}
                />
              </div>
              <div className="flex items-center gap-2.5 text-sm leading-[19px] text-ink md:gap-3.5 md:text-[15px] md:leading-[22px]">
                <Mulut bentuk={c.mulut} className="w-[54px] shrink-0 md:w-21" />
                <p className="m-0">{c.tip}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <p className="m-0 max-w-[70ch] text-sm text-pretty text-ink-2">
        Habis ini browser minta izin pakai mikrofon. Suaramu dipakai buat
        mengecek katanya saja, lalu langsung dihapus.
      </p>
      <div className="flex">
        <ActionBar>
          <Button variant="dark" size="lg" onClick={onMulai}>
            Aku mau coba
          </Button>
        </ActionBar>
      </div>
    </div>
  );
};

export default Kenalan;
