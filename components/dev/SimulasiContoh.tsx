"use client";

import React from "react";

import Simulasi from "@/components/features/simulasi/Simulasi";
import JejakHalaman from "@/components/shared/layout/top-bar/JejakHalaman";
import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { SET_CONTOH_ITP, SET_CONTOH_TOEIC } from "@/lib/simulasi/daftar-set";

const ITP = { itp: SET_CONTOH_ITP, toeic: [] };
const DENGAN_TOEIC = { itp: SET_CONTOH_ITP, toeic: SET_CONTOH_TOEIC };

// Pintu masuk sementara ke menu Simulasi dengan tiga set contoh per tes. Hanya untuk
// pengembangan (app/dev/simulasi/page.tsx). <main> dan ruang menu sampingnya
// meniru AppShell, supaya ukurannya sama seperti nanti di aplikasi. Jejak
// halamannya menggantikan yang di bar atas.
const SimulasiContoh = ({ toeic = false }: { toeic?: boolean }) => (
  <div className="min-h-dvh lg:pl-[224px]">
    <JejakHalaman halaman="Simulasi tes" className="h-14 px-8" />
    <main className="@container mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-5 pt-[18px] pb-[calc(96px+env(safe-area-inset-bottom))] md:px-8 md:pt-6 md:pb-20">
      <h1 className="sr-only">Simulasi tes (set contoh)</h1>
      <Simulasi
        daftar={toeic ? DENGAN_TOEIC : ITP}
        owner={toeic ? "dev-toeic" : "dev"}
        simpan={STORAGE_KEYS.simulasiContoh}
      />
    </main>
  </div>
);

export default SimulasiContoh;
