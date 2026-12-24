import React from "react";
import { LuChevronLeft } from "react-icons/lu";

import Button from "@/components/ui/button";
import type { BagianIbt, TugasIbt, TugasTulis } from "@/lib/simulasi/ibt.types";
import type { Modul } from "@/lib/simulasi/soal-ibt";
import { JUDUL_TUGAS_IBT } from "@/lib/simulasi/tampilan-ibt";
import { NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";

import LayarUjian, { TOMBOL } from "./LayarUjian";

interface Tombol {
  /** `e.detail` = klik ke berapa, untuk mengabaikan klik ganda. */
  onClick: (e: React.MouseEvent) => void;
  mati?: boolean;
}

interface LayarIbtProps {
  bagian: BagianIbt | "writing";
  /** Writing tidak bermodul. */
  modul?: Modul;
  tugas: TugasIbt | TugasTulis;
  /** "4 of 35", atau "13–14 of 32" selama rekamannya diputar. */
  posisi: string;
  /** Kosong selama audio diputar. */
  sisa?: number;
  perSoal?: boolean;
  /** Warna timer saat waktunya hampir habis (Writing). */
  hampirHabis?: boolean;
  /** HP: di kiri tombol bawah. */
  kiri?: React.ReactNode;
  /** Listening tidak punya. */
  back?: Tombol;
  /** Kosong selama rekaman yang soalnya belum terlihat. */
  next?: Tombol;
  onKeluar: () => void;
  children: React.ReactNode;
}

const KECIL = "px-3.5!";

// Layar soal iBT selain Speaking. Back dan Next ada di kepala layar di desktop, dan di bawah di
// HP, juga saat papan ketik terbuka.
const LayarIbt = ({
  bagian,
  modul,
  tugas,
  posisi,
  sisa,
  perSoal,
  hampirHabis,
  kiri,
  back,
  next,
  onKeluar,
  children,
}: LayarIbtProps) => {
  const nama = NAMA_BAGIAN[bagian].pendek;
  return (
    <LayarUjian
      tes="ibt"
      judulHp={JUDUL_TUGAS_IBT[tugas]}
      subHp={`${nama}, ${posisi}`}
      sub={`${nama} · ${modul ? `Module ${modul}` : JUDUL_TUGAS_IBT[tugas]}`}
      posisi={posisi}
      sisa={sisa}
      perSoal={perSoal}
      hampirHabis={hampirHabis}
      aksi={
        next && (
          <>
            {back && (
              <Button
                size="sm"
                disabled={back.mati}
                onClick={back.onClick}
                className={KECIL}
              >
                Back
              </Button>
            )}
            <Button
              size="sm"
              variant="accent"
              disabled={next.mati}
              onClick={next.onClick}
              className={KECIL}
            >
              Next
            </Button>
          </>
        )
      }
      inggris
      onKeluar={onKeluar}
    >
      {children}
      {next && (
        <footer className="flex shrink-0 items-center justify-end gap-2.5 border-t border-line bg-surface px-4 pt-3 pb-[max(20px,env(safe-area-inset-bottom))] md:hidden">
          {kiri && <div className="mr-auto">{kiri}</div>}
          {back && (
            <Button
              aria-label="Back"
              disabled={back.mati}
              onClick={back.onClick}
              className={`${TOMBOL} max-md:w-[52px] max-md:px-0!`}
            >
              <LuChevronLeft aria-hidden size={20} />
            </Button>
          )}
          <Button
            variant="accent"
            disabled={next.mati}
            onClick={next.onClick}
            className={TOMBOL}
          >
            Next
          </Button>
        </footer>
      )}
    </LayarUjian>
  );
};

export default LayarIbt;
