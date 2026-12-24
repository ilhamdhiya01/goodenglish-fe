"use client";

import React, { useEffect, useMemo } from "react";

import Simulasi from "@/components/features/simulasi/Simulasi";
import JejakHalaman from "@/components/shared/layout/top-bar/JejakHalaman";
import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import {
  SET_CONTOH_IBT,
  SET_CONTOH_IELTS,
  SET_CONTOH_ITP,
  SET_CONTOH_TOEIC,
} from "@/lib/simulasi/daftar-set";
import type { Jalur } from "@/lib/simulasi/data";

import { paksaJalur } from "./paksa-jalur";
import { penilaiTiruan } from "./penilai-tiruan";

const ITP = { itp: SET_CONTOH_ITP, toeic: [], ielts: [], ibt: [] };
const DENGAN_TOEIC = { ...ITP, toeic: SET_CONTOH_TOEIC };
const DENGAN_IELTS = { ...DENGAN_TOEIC, ielts: SET_CONTOH_IELTS };
/** Tes yang tampil: yang diminta dan yang sebelumnya. */
const DAFTAR = {
  itp: ITP,
  toeic: DENGAN_TOEIC,
  ielts: DENGAN_IELTS,
  ibt: { ...DENGAN_IELTS, ibt: SET_CONTOH_IBT },
};

interface SimulasiContohProps {
  tes?: keyof typeof DAFTAR;
  /** Keadaan penilai AI tiruan (penilai-tiruan.ts). */
  ai?: string;
  /** Seperti BAND_AI_TERUJI = true. */
  teruji?: boolean;
  /** iBT: jalur modul 2, apa pun jawaban modul 1-nya. */
  jalur?: Jalur;
}

// Pintu masuk sementara ke menu Simulasi dengan tiga set contoh per tes. Hanya untuk
// pengembangan (app/dev/simulasi/page.tsx). <main> dan ruang menu sampingnya
// meniru AppShell, supaya ukurannya sama seperti nanti di aplikasi. Jejak
// halamannya menggantikan yang di bar atas.
const SimulasiContoh = ({
  tes = "itp",
  ai,
  teruji,
  jalur,
}: SimulasiContohProps) => {
  const penilai = useMemo(() => penilaiTiruan(ai), [ai]);
  useEffect(() => paksaJalur(jalur), [jalur]);
  return (
    <div className="min-h-dvh lg:pl-[224px]">
      <JejakHalaman halaman="Simulasi tes" className="h-14 px-8" />
      <main className="@container mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-5 pt-[18px] pb-[calc(96px+env(safe-area-inset-bottom))] md:px-8 md:pt-6 md:pb-20">
        <h1 className="sr-only">Simulasi tes (set contoh)</h1>
        <Simulasi
          daftar={DAFTAR[tes]}
          owner={tes === "itp" ? "dev" : `dev-${tes}`}
          simpan={STORAGE_KEYS.simulasiContoh}
          penilai={penilai}
          teruji={teruji}
        />
      </main>
    </div>
  );
};

export default SimulasiContoh;
