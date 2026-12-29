import React from "react";
import { LuMessageSquare, LuVolume2 } from "react-icons/lu";

import type { Obrolan } from "@/lib/ngobrol/ngobrol.types";

import { ringkasObrolan } from "./Depan";
import { Baris, DaftarBaris, JudulBagian, Kabar, Layar } from "./Potongan";

interface JatahHabisProps {
  /** Batasnya 0 dari admin: tidak ada jatah baru di hari Senin. */
  tanpaJatah?: boolean;
  terakhir: Obrolan | null;
  /** Kosong kalau token ini tidak punya menunya. */
  onMainPeran?: () => void;
  onPelafalan?: () => void;
  onRiwayat: () => void;
  onKembali: () => void;
}

const JatahHabis = ({
  tanpaJatah,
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
          : "Jatah minggu ini sudah habis"
      }
      teks={
        tanpaJatah
          ? "Hubungi admin untuk mendapat jatah."
          : "Jatah baru mulai Senin. Riwayat ngobrolmu tetap bisa dibuka kapan saja."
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
