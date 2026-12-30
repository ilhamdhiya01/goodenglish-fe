"use client";

import classNames from "classnames";
import React, { useState } from "react";

import Button from "@/components/ui/button";
import Card from "@/components/ui/card";

import { BUNYI, type Bunyi, JUMLAH_KATA } from "./data";
import { Gambar } from "./gambar";
import { LATAR } from "./Potongan";

// Pelafalan › Ucapkan: pilih bunyinya, lalu mulai. Pasangan pertama tiap bunyi
// sekaligus menjelaskan latihannya.
const Ucapkan = ({ onMulai }: { onMulai: (bunyi: Bunyi) => void }) => {
  const [bunyi, setBunyi] = useState(BUNYI[0]);
  return (
    <div className="flex flex-col gap-6 max-md:gap-5">
      <Card
        plain
        pad="sm"
        className="gap-0! overflow-clip p-0! max-md:overflow-visible md:grid! md:grid-cols-[1.15fr_1fr]"
      >
        <div
          aria-hidden
          className="grid grid-cols-2 overflow-clip max-md:rounded-[18px] md:min-h-[300px]"
        >
          {bunyi.pasangan[0].map(({ teks }, i) => (
            <span
              key={teks}
              className={classNames(
                "relative grid items-end overflow-clip px-2.5 pt-[46px] pb-4 md:px-3.5 md:pt-14 md:pb-[26px]",
                i ? LATAR.krem : LATAR.biru,
              )}
            >
              <b
                lang="en"
                className="absolute top-2.5 left-3.5 text-[21px] text-[#1f1e1d] max-md:font-extrabold md:top-3.5 md:left-[18px] md:text-2xl"
              >
                {teks}
              </b>
              <Gambar
                key={teks}
                kata={teks}
                className="w-full origin-bottom animate-[gegi-in_300ms_var(--ease-lompat)] overflow-visible"
              />
            </span>
          ))}
        </div>
        <div className="flex flex-col items-start justify-center gap-2 pt-[18px] md:gap-3 md:p-7">
          <h2 className="m-0 text-[25px] leading-[1.15] font-extrabold text-balance text-ink md:text-[29px] md:font-bold">
            {bunyi.judul}
          </h2>
          <p className="m-0 text-pretty text-ink-2">
            Beda satu bunyi, beda juga artinya. Ucapkan satu kata, nanti
            gambarnya mengikuti kata yang kedengaran.
          </p>
          <Button
            variant="dark"
            size="lg"
            onClick={() => onMulai(bunyi)}
            className="mt-1"
          >
            Mulai, {JUMLAH_KATA} kata
          </Button>
        </div>
      </Card>

      <div className="flex flex-col gap-2.5">
        <h3 id="pilih-bunyi" className="m-0 text-[15px] font-bold text-ink">
          Mau latihan bunyi yang mana?
        </h3>
        <div
          role="group"
          aria-labelledby="pilih-bunyi"
          className="grid gap-2 md:grid-cols-3 md:gap-2.5"
        >
          {BUNYI.map((b) => (
            <button
              key={b.id}
              type="button"
              aria-pressed={b === bunyi}
              onClick={() => setBunyi(b)}
              className={classNames(
                "flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-lg border-2 px-3.5 py-2.5 text-left focus-ring transition-colors md:min-h-[66px] md:flex-col md:items-start md:justify-center md:gap-0.5 flat:border",
                b === bunyi
                  ? "border-active-line bg-active"
                  : "border-line bg-surface hover:bg-sunken",
              )}
            >
              <span className="text-base leading-[22px] font-bold text-ink">
                {b.nama}
              </span>
              <span
                lang="en"
                className="shrink-0 text-[13px] leading-[18px] text-ink-2"
              >
                {b.pasangan[0].map((k) => k.teks).join(", ")}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Ucapkan;
