"use client";

import React from "react";

import Simulasi from "@/components/features/simulasi/Simulasi";
import { SET_CONTOH_ITP } from "@/lib/simulasi/daftar-set";

// Pintu masuk sementara ke menu Simulasi dengan tiga set contoh. Hanya untuk
// pengembangan (app/dev/simulasi/page.tsx). <main> dan ruang menu sampingnya
// meniru AppShell, supaya ukurannya sama seperti nanti di aplikasi.
const SimulasiContoh = () => (
  <div className="min-h-dvh lg:pl-[224px]">
    <main className="@container mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-5 pt-[18px] pb-[calc(96px+env(safe-area-inset-bottom))] md:px-8 md:pt-6 md:pb-20">
      <h1 className="sr-only">Simulasi tes (set contoh)</h1>
      <Simulasi daftar={SET_CONTOH_ITP} owner="dev" />
    </main>
  </div>
);

export default SimulasiContoh;
