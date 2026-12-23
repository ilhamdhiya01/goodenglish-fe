import classNames from "classnames";
import React from "react";

import Gegi from "@/components/brand/Gegi";
import Button from "@/components/ui/button";
import { lamaKasar, rentangNomor } from "@/lib/simulasi/tampilan-itp";

import { BarisUnduh } from "./CekSuara";
import type { Unduhan } from "./hooks";
import LayarUjian, { BarisRincian, IsiTengah, TOMBOL } from "./LayarUjian";

interface KembaliAudioProps {
  sisa: number;
  /** Lama aplikasi tertutup, milidetik. */
  keluar: number;
  /** Soal yang sedang atau berikutnya ditanyakan. */
  soal: number | null;
  terlewat: number[];
  unduhan: Unduhan;
  onLanjut: () => void;
  onKeluar: () => void;
}

// Listening masih berjalan tetapi pemutarnya belum terbuka: setelah reload,
// atau saat browser menolak bersuara. Satu ketukan menyalakannya lagi.
const KembaliAudio = ({
  sisa,
  keluar,
  soal,
  terlewat,
  unduhan,
  onLanjut,
  onKeluar,
}: KembaliAudioProps) => (
  <LayarUjian
    judulHp="Section 1 · Listening"
    subHp={`Sisa ${lamaKasar(sisa)}`}
    sub="Section 1 · Listening"
    onKeluar={onKeluar}
  >
    <IsiTengah
      className="flex flex-col items-center gap-5 pt-10 md:pt-0 md:pb-[22px]"
      aksi={
        <Button
          variant="accent"
          disabled={unduhan.status !== "siap"}
          onClick={onLanjut}
          className={classNames(TOMBOL, "w-full")}
        >
          {soal === null ? "Lanjut" : `Lanjut ke soal ${soal}`}
        </Button>
      }
    >
      <Gegi mood="menyimak" size={96} />
      <div className="flex flex-col items-center gap-1.5 text-center">
        <h1 className="m-0 text-2xl leading-[30px] font-bold max-md:font-extrabold">
          Audio terus berjalan
        </h1>
        <p className="m-0 text-ink-2">
          {keluar >= 5000 && `Kamu keluar selama ${lamaKasar(keluar)}. `}
          Seperti di tes asli, audionya tidak menunggu.
        </p>
      </div>
      <div className="w-full">
        <dl className="m-0">
          {soal !== null && (
            <BarisRincian label="Lanjut dari">Soal {soal}</BarisRincian>
          )}
          <BarisRincian label="Terlewat">
            {terlewat.length ? `Soal ${rentangNomor(terlewat)}` : "Tidak ada"}
          </BarisRincian>
        </dl>
        {unduhan.status !== "siap" && (
          <ul className="m-0 list-none p-0">
            <BarisUnduh unduhan={unduhan} />
          </ul>
        )}
      </div>
    </IsiTengah>
  </LayarUjian>
);

export default KembaliAudio;
