import React from "react";
import { LuVolume1, LuVolume2 } from "react-icons/lu";

import Button from "@/components/ui/button";
import SpeakButton from "@/components/ui/speak-button";
import { SLOW } from "@/lib/helpers/audio-flow.helper";
import { speak } from "@/lib/helpers/speech.helper";
import type { Bantuan } from "@/lib/ngobrol/ngobrol.types";

import { JudulBagian, Lembar, TOMBOL } from "./Potongan";

const ULANG =
  "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md text-[14.5px] font-bold text-link focus-ring hover:underline md:text-[13.5px]";

interface BantuAkuProps {
  /** Yang terakhir diucapkan AI, selama bantuannya belum ada. */
  ucapan: string;
  bantuan?: Bantuan;
  /** Bantuannya tidak bisa dimuat. */
  gagal?: boolean;
  onCoba: () => void;
  /** Tutup, dan obrolannya jalan lagi. */
  onLanjut: () => void;
}

const BantuAku = ({
  ucapan,
  bantuan,
  gagal,
  onCoba,
  onLanjut,
}: BantuAkuProps) => {
  const tanya = bantuan?.tanya.en ?? ucapan;
  return (
    <Lembar
      judul="Bantu aku"
      ket="Waktu dan mikrofon berhenti"
      onTutup={onLanjut}
      aksi={
        <Button variant="dark" onClick={onLanjut} className={TOMBOL}>
          Lanjut ngobrol
        </Button>
      }
    >
      <div className="rounded-md bg-bubble-a px-3.5 pt-3 pb-1">
        <p
          lang="en"
          className="m-0 text-base leading-[22px] font-bold md:text-[15.5px]"
        >
          {tanya}
        </p>
        <p className="m-0 mt-0.5 text-sm leading-5 text-ink-2">
          {bantuan?.tanya.id ??
            (gagal ? "Artinya belum bisa dimuat." : "Menerjemahkan …")}
        </p>
        <div className="flex gap-[18px]">
          <button type="button" onClick={() => speak(tanya)} className={ULANG}>
            <LuVolume2 aria-hidden size={18} />
            Ulangi
          </button>
          <button
            type="button"
            onClick={() => speak(tanya, { speed: SLOW })}
            className={ULANG}
          >
            <LuVolume1 aria-hidden size={18} />
            Lebih pelan
          </button>
        </div>
      </div>
      <div aria-live="polite">
        <JudulBagian>Bisa mulai dengan</JudulBagian>
        {!bantuan && (
          <p className="m-0 mt-1.5 flex min-h-11 items-center gap-3 border-t border-line py-2 text-sm text-ink-2">
            {gagal ? "Bantuannya belum bisa dimuat." : "Menyiapkan contoh …"}
            {gagal && (
              <button type="button" onClick={onCoba} className={ULANG}>
                Coba lagi
              </button>
            )}
          </p>
        )}
        <ul className="m-0 mt-1.5 list-none p-0">
          {bantuan?.mulai.map((k) => (
            <li
              key={k.en}
              className="flex items-center gap-3 border-t border-line py-2"
            >
              <div className="min-w-0 flex-1">
                <p
                  lang="en"
                  className="m-0 text-base leading-[22px] font-bold md:text-[15px]"
                >
                  {k.en}
                </p>
                <p className="m-0 text-[13.5px] leading-[19px] text-ink-2 md:text-[13px]">
                  {k.id}
                </p>
              </div>
              <SpeakButton
                text={k.en.replace(/…/g, "").trim()}
                title={`Dengarkan: ${k.en}`}
                phoneLg
              />
            </li>
          ))}
        </ul>
      </div>
      <p className="m-0 text-sm leading-5 text-ink-2 md:text-[13.5px]">
        Tidak tahu satu kata? Setelah lanjut, tanya saja pakai bahasa Indonesia.
      </p>
    </Lembar>
  );
};

export default BantuAku;
