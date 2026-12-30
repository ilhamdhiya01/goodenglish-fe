"use client";

import classNames from "classnames";
import React, { useRef, useState } from "react";

import SpeakerIcon from "@/components/ui/speaker-icon";
import { ROUTES } from "@/routes";

import { ARTI } from "./isi";
import Kepala from "./Kepala";
import { type Hasil, JUMLAH, LEVEL, namaRentang } from "./mesin";
import { Tangga } from "./Tangga";

/** Kalimat contoh tiap level, dengan rekamannya. */
const Arti = () => {
  const suara = useRef<HTMLAudioElement>(null);
  const [bunyi, setBunyi] = useState<string | null>(null);

  const putar = (rekaman: string) => {
    const a = suara.current!;
    setBunyi(rekaman);
    a.src = `/landing/suara/${rekaman}.mp3`;
    // Ditekan yang lain selagi berbunyi: yang lama batal, bukan gagal.
    a.play().catch((e: Error) => e.name !== "AbortError" && setBunyi(null));
  };

  return (
    <section className="arti wrap">
      <h2>A1, B2, itu maksudnya apa?</h2>
      <p>
        Itu nama level di CEFR, ukuran kemampuan bahasa yang dipakai banyak
        negara. Gampangnya, begini kalimat yang biasanya sudah nyambung di tiap
        level.
      </p>
      <audio ref={suara} preload="none" onEnded={() => setBunyi(null)} />
      <ul>
        {ARTI.map(({ en, id, rekaman }, i) => (
          <li key={en}>
            <span className="jd">{LEVEL[i]}</span>
            <span>
              <b lang="en">{en}</b>
              <span>{id}</span>
            </span>
            <button
              type="button"
              className={classNames("speak", bunyi === rekaman && "on")}
              aria-label={`Dengarkan: ${en}`}
              onClick={() => putar(rekaman)}
            >
              <SpeakerIcon size={19} playing={bunyi === rekaman} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

interface DepanProps {
  /** Soal yang sudah dijawab di tes yang belum selesai. */
  dijawab: number;
  /** Hasil tes terakhir yang sudah selesai. */
  hasil: Hasil | null;
  mulai: () => void;
  lanjutkan: () => void;
  lihat: () => void;
}

const Depan = ({ dijawab, hasil, mulai, lanjutkan, lihat }: DepanProps) => {
  const tertinggal = dijawab > 0 && !hasil;
  return (
    <>
      <Kepala />
      <main>
        <section className="depan">
          <div className="wrap isi">
            <h1>Bahasa Inggrismu sudah sampai mana?</h1>
            <p>
              {JUMLAH} soal, sekitar 10 menit. Soalnya mengikuti jawabanmu.
              Kalau makin susah, berarti kamu banyak benarnya.
            </p>
            {hasil ? (
              <div className="sisa">
                <p>
                  {hasil.jelas ? (
                    <>
                      Hasil terakhirmu <b>{namaRentang(hasil)}</b>.
                    </>
                  ) : (
                    "Tes terakhirmu belum kelihatan levelnya."
                  )}
                </p>
                <button type="button" className="btn biru" onClick={lihat}>
                  Lihat hasilnya
                </button>
                <button type="button" className="tx" onClick={mulai}>
                  Tes lagi, soalnya beda
                </button>
              </div>
            ) : tertinggal ? (
              <div className="sisa">
                <p>
                  Terakhir kamu berhenti di soal {dijawab + 1}. Jawabanmu masih
                  ada di browser ini.
                </p>
                <button type="button" className="btn biru" onClick={lanjutkan}>
                  Lanjut dari soal {dijawab + 1}
                </button>
                <button type="button" className="tx" onClick={mulai}>
                  Mulai dari awal
                </button>
              </div>
            ) : (
              <>
                <button type="button" className="btn biru" onClick={mulai}>
                  Mulai tes
                </button>
                <p className="kecil">
                  Gratis dan tanpa daftar. Ada 5 soal suara, jadi siapkan
                  earphone kalau lagi ramai.
                </p>
              </>
            )}
          </div>
          <Tangga di={0} mood="biasa" />
        </section>
        <Arti />
      </main>
      <footer className="kaki gelap">
        <div className="wrap">
          <h2>Penasaran kamu di mana?</h2>
          <button
            type="button"
            className="btn cta"
            onClick={tertinggal ? lanjutkan : mulai}
          >
            {tertinggal ? `Lanjut dari soal ${dijawab + 1}` : "Mulai tes"}
          </button>
          <p>
            Soalnya dirancang mengacu pada CEFR. Hasilnya perkiraan buat memilih
            titik mulai belajar, bukan pengganti skor TOEFL, IELTS, atau
            sertifikat resmi. Jawabanmu cuma disimpan di browser ini.
          </p>
          <nav aria-label="Kaki halaman">
            <a href={ROUTES.ROOT}>Tentang GoodEnglish</a>
            <a href={ROUTES.PRIVASI}>Privasi</a>
          </nav>
          {/* Wajib menurut lisensi model suaranya (BE tts-supertonic/README.md). */}
          <p>Suara di halaman ini dibuat oleh AI.</p>
        </div>
      </footer>
    </>
  );
};

export default Depan;
