import Link from "next/link";
import React from "react";
import { LuMessageSquare, LuVolume2 } from "react-icons/lu";

import { JATAH } from "@/const/kontak.constant";
import type { Obrolan } from "@/lib/ngobrol/ngobrol.types";
import { ROUTES } from "@/routes";

import { ringkasObrolan } from "./Depan";
import { Baris, DaftarBaris, JudulBagian, Kabar, Layar } from "./Potongan";

interface JatahHabisProps {
  /** Batasnya 0 dari admin: tidak ada jatah baru di hari Senin. */
  tanpaJatah?: boolean;
  /** Sedang coba gratis: jatahnya tidak terisi lagi. */
  coba?: boolean;
  terakhir: Obrolan | null;
  /** Kosong kalau token ini tidak punya menunya. */
  onMainPeran?: () => void;
  onPelafalan?: () => void;
  onRiwayat: () => void;
  onKembali: () => void;
}

const JatahHabis = ({
  tanpaJatah,
  coba,
  terakhir,
  onMainPeran,
  onPelafalan,
  onRiwayat,
  onKembali,
}: JatahHabisProps) => (
  <Layar judul="Ngobrol Live" onKembali={onKembali}>
    <Kabar
      mood="bicara"
      judul={
        tanpaJatah
          ? "Kamu belum punya jatah ngobrol"
          : coba
            ? "Jatah coba gratismu sudah terpakai"
            : "Jatah minggu ini sudah habis"
      }
      teks={
        tanpaJatah ? (
          "Hubungi admin untuk mendapat jatah."
        ) : coba ? (
          <>
            Di Premium, jatahnya {JATAH.ngobrol} obrolan seminggu.{" "}
            <Link
              href={ROUTES.COBA}
              className="hit-44 rounded-sm font-bold text-accent-edge underline decoration-2 underline-offset-[3px] focus-ring"
            >
              Lihat paket
            </Link>
          </>
        ) : (
          `Jatah baru mulai Senin.${terakhir ? " Riwayat ngobrolmu tetap bisa dibuka kapan saja." : ""}`
        )
      }
    />
    {(onMainPeran || onPelafalan) && (
      <section className="flex flex-col gap-1 md:gap-2.5">
        <JudulBagian>Masih bisa latihan bicara di sini</JudulBagian>
        <DaftarBaris dua>
          {onMainPeran && (
            <Baris
              ikon={LuMessageSquare}
              judul="Main peran"
              sub="Ngobrol bergiliran sampai misi selesai"
              onClick={onMainPeran}
            />
          )}
          {onPelafalan && (
            <Baris
              ikon={LuVolume2}
              judul="Pelafalan"
              sub="Dengar dan tirukan kalimat"
              onClick={onPelafalan}
            />
          )}
        </DaftarBaris>
      </section>
    )}
    {terakhir && (
      <DaftarBaris>
        <Baris
          judul="Riwayat ngobrol"
          sub={ringkasObrolan(terakhir)}
          onClick={onRiwayat}
        />
      </DaftarBaris>
    )}
  </Layar>
);

export default JatahHabis;
