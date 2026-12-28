import React, { useState } from "react";

import ActionBar from "@/components/ui/action-bar";
import Button from "@/components/ui/button";

import {
  Baris,
  DaftarBaris,
  JAJAR,
  JudulBagian,
  Kabar,
  Langkah,
  Layar,
  Lembar,
  TEBAL,
  TOMBOL,
  useHp,
} from "./Potongan";

/** Kenapa obrolannya tidak bisa mulai. */
export type JenisHalangan = "ditolak" | "tanpa-mik" | "browser" | "gagal";

const ISI: Record<
  JenisHalangan,
  { judul: string; teks: string; tombol?: string; peran?: string }
> = {
  ditolak: {
    judul: "Mikrofon belum diizinkan",
    teks: "AI belum bisa mendengarmu. Jatahmu tidak berkurang.",
    tombol: "Muat ulang",
    peran: "Belum bisa bicara sekarang?",
  },
  "tanpa-mik": {
    judul: "Mikrofon tidak ditemukan",
    teks: "Sambungkan mikrofon atau earphone, lalu coba lagi. Jatahmu tidak berkurang.",
    tombol: "Coba lagi",
    peran: "Tidak punya mikrofon?",
  },
  browser: {
    judul: "Browser ini belum bisa dipakai ngobrol",
    teks: "Buka GoodEnglish lewat Chrome atau Safari versi terbaru. Jatahmu tidak berkurang.",
    peran: "Belum bisa ganti browser?",
  },
  gagal: {
    judul: "Belum bisa tersambung",
    teks: "Periksa internetmu, lalu coba lagi. Jatahmu tidak berkurang.",
    tombol: "Coba lagi",
  },
};

const LANGKAH_HP = [
  "Ketuk ikon di kiri alamat situs.",
  <>
    Pilih <strong>Izin</strong>, lalu <strong>Mikrofon</strong>.
  </>,
  <>
    Pilih <strong>Izinkan</strong>, lalu tekan Muat ulang.
  </>,
];
const LANGKAH_KOMPUTER = [
  "Klik ikon di kiri alamat situs.",
  <>
    Pilih <strong>Mikrofon</strong>, lalu <strong>Izinkan</strong>.
  </>,
  "Muat ulang halaman ini.",
];

const SAFARI_MAC = {
  judul: "Safari di Mac",
  teks: "Klik menu Safari di atas layar, pilih Pengaturan untuk situs ini, Mikrofon, lalu Izinkan.",
};
const BROWSER_LAIN = [
  {
    judul: "Safari di iPhone atau iPad",
    teks: "Ketuk “aA” di kolom alamat, pilih Pengaturan Situs Web, Mikrofon, lalu Izinkan. Muat ulang halamannya.",
  },
  {
    judul: "Chrome di komputer",
    teks: "Klik ikon di kiri alamat situs, pilih Mikrofon, Izinkan, lalu muat ulang halamannya.",
  },
  SAFARI_MAC,
];

interface HalanganProps {
  jenis: JenisHalangan;
  /** Muat ulang, atau coba sambungkan lagi. */
  onCoba: () => void;
  /** Kosong kalau token ini tidak punya Main peran. */
  onMainPeran?: () => void;
  onKembali: () => void;
}

const Halangan = ({ jenis, onCoba, onMainPeran, onKembali }: HalanganProps) => {
  const hp = useHp();
  const [lain, setLain] = useState(false);
  const { judul, teks, tombol, peran } = ISI[jenis];
  return (
    <Layar judul="Ngobrol Live" ke="Ngobrol Live" onKembali={onKembali}>
      <Kabar mood="sedih" judul={judul} teks={teks} />
      {jenis === "ditolak" && (
        <section className="flex flex-col gap-3.5 rounded-xl border border-line bg-surface p-4 md:px-5">
          <JudulBagian tone="ink">Cara mengizinkan di Chrome</JudulBagian>
          <Langkah isi={hp ? LANGKAH_HP : LANGKAH_KOMPUTER} />
          {!hp && (
            <div className="border-t border-line pt-3.5">
              <JudulBagian tone="ink">{SAFARI_MAC.judul}</JudulBagian>
              <p className="m-0 mt-0.5 text-ink-2">
                {SAFARI_MAC.teks} Setelah itu, muat ulang.
              </p>
            </div>
          )}
        </section>
      )}
      {tombol && (
        <div className={JAJAR}>
          <ActionBar>
            <Button variant="dark" onClick={onCoba} className={TOMBOL}>
              {tombol}
            </Button>
          </ActionBar>
        </div>
      )}
      <DaftarBaris>
        {jenis === "ditolak" && hp && (
          <Baris
            judul="Pakai Safari atau komputer?"
            sub="Lihat caranya"
            onClick={() => setLain(true)}
          />
        )}
        {peran && onMainPeran && (
          <Baris
            judul={peran}
            sub="Main peran bisa dijawab dengan mengetik"
            onClick={onMainPeran}
          />
        )}
      </DaftarBaris>
      {lain && (
        <Lembar judul="Cara di browser lain" onTutup={() => setLain(false)}>
          <div>
            {BROWSER_LAIN.map((b) => (
              <div key={b.judul} className="border-t border-line py-3">
                <p className={`m-0 ${TEBAL}`}>{b.judul}</p>
                <p className="m-0 mt-0.5 text-[14.5px] text-ink-2">{b.teks}</p>
              </div>
            ))}
          </div>
        </Lembar>
      )}
    </Layar>
  );
};

export default Halangan;
