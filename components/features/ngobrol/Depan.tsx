import classNames from "classnames";
import React from "react";
import { LuMic } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import { MENIT_NGOBROL, namaTopik, TOPIK } from "@/const/ngobrol.constant";
import type { Obrolan, Pengaturan, TopikId } from "@/lib/ngobrol/ngobrol.types";
import {
  teksHari,
  teksJatah,
  teksLama,
  teksPengaturan,
} from "@/lib/ngobrol/tampilan";

import {
  Baris,
  DaftarBaris,
  Judul,
  JudulBagian,
  Layar,
  TEBAL,
  TOMBOL,
} from "./Potongan";

interface DepanProps {
  topik: TopikId;
  /** Topik yang disarankan hari ini. */
  hariIni: TopikId;
  /** Sisa obrolan; `null` = tanpa batas. */
  sisa: number | null;
  /** Sedang coba gratis. */
  coba?: boolean;
  pengaturan: Pengaturan;
  terakhir: Obrolan | null;
  /** Sedang meminta sambungan. */
  sibuk?: boolean;
  onTopik: (id: TopikId) => void;
  onAtur: () => void;
  onRiwayat: () => void;
  onMulai: () => void;
  onKembali: () => void;
}

/** "Rutinitas pagi · hari ini · 4 mnt 20 dtk" */
export const ringkasObrolan = (o: Obrolan) =>
  `${namaTopik(o.topik)} · ${teksHari(o.mulai).replace(/^[HK]/, (h) => h.toLowerCase())} · ${teksLama(o.detik)}`;

// Halaman depan: pilih topik, lalu mulai.
const Depan = ({
  topik,
  hariIni,
  sisa,
  coba,
  pengaturan,
  terakhir,
  sibuk,
  onTopik,
  onAtur,
  onRiwayat,
  onMulai,
  onKembali,
}: DepanProps) => {
  const dipilih = TOPIK.find((t) => t.id === topik) ?? TOPIK[0];
  const batas = [
    teksJatah(sisa, coba),
    `maksimal ${MENIT_NGOBROL} menit per obrolan`,
  ]
    .filter(Boolean)
    .join(" · ")
    .replace(/^m/, "M");
  return (
    <Layar judul="Ngobrol Live" onKembali={onKembali}>
      <div className="flex items-center gap-5 max-md:hidden">
        <div className="min-w-0 flex-1">
          <Judul>Ngobrol Live</Judul>
          <p className="m-0 mt-1 text-ink-2">{batas}</p>
        </div>
        <Button variant="cta" disabled={sibuk} onClick={onMulai}>
          <LuMic aria-hidden size={17} />
          Mulai ngobrol
        </Button>
      </div>
      <Card
        tone="ink"
        className="max-md:flat:border-transparent max-md:flat:bg-accent-tint"
      >
        <div className="flex items-center gap-3 md:gap-4">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p
              className={classNames(
                "m-0 text-[13.5px] leading-5 text-accent-edge md:text-[13px]",
                TEBAL,
              )}
            >
              {topik === hariIni ? "Topik hari ini" : "Topik pilihanmu"}
            </p>
            <h2
              className={classNames(
                "m-0 text-xl leading-[25px] md:text-[19px]",
                TEBAL,
              )}
            >
              {dipilih.nama}
            </h2>
            <p className="m-0 text-sm leading-5 text-ink-2">
              AI menyapa duluan. Kamu jawab dengan suara, tanpa menekan tombol.
            </p>
          </div>
          <Gegi mood="bicara" size={84} />
        </div>
        <div>
          <JudulBagian>Coba pakai</JudulBagian>
          <ul className="m-0 mt-1.5 -mb-2 list-none p-0">
            {dipilih.coba.map((k) => (
              <li
                key={k.en}
                className="flex border-t border-accent-line py-2 max-md:flex-col max-md:gap-px md:items-baseline md:gap-3.5"
              >
                <span
                  lang="en"
                  className="shrink-0 font-bold md:w-[210px] md:text-[14.5px]"
                >
                  {k.en}
                </span>
                <span className="text-[13.5px] leading-[19px] text-ink-2">
                  {k.id}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Card>
      <section className="flex flex-col gap-2.5">
        <JudulBagian>Ganti topik</JudulBagian>
        <div
          role="group"
          aria-label="Ganti topik"
          className="flex flex-wrap gap-2"
        >
          {TOPIK.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={t.id === topik}
              onClick={() => onTopik(t.id)}
              className={classNames(
                "min-h-11 cursor-pointer rounded-md border px-[15px] text-[14.5px] font-bold focus-ring md:min-h-[38px] md:px-3.5 md:text-[13.5px] md:font-semibold",
                t.id === topik
                  ? "border-accent bg-accent-tint text-accent-edge"
                  : "border-line bg-surface text-ink hover:bg-sunken",
              )}
            >
              {t.nama}
            </button>
          ))}
        </div>
      </section>
      <DaftarBaris dua>
        <Baris
          judul="Pengaturan"
          sub={teksPengaturan(pengaturan)}
          onClick={onAtur}
        />
        <Baris
          judul="Riwayat ngobrol"
          sub={terakhir ? ringkasObrolan(terakhir) : "Belum ada obrolan"}
          onClick={terakhir ? onRiwayat : undefined}
        />
      </DaftarBaris>
      <div className="md:hidden">
        <ActionBar>
          <Button
            variant="cta"
            disabled={sibuk}
            onClick={onMulai}
            className={TOMBOL}
          >
            Mulai ngobrol
          </Button>
          <p className="m-0 text-center text-[13.5px] leading-5 text-ink-2">
            {batas}
          </p>
        </ActionBar>
      </div>
    </Layar>
  );
};

export default Depan;
