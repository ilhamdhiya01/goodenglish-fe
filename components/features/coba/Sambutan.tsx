"use client";

import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { LuCheck } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import Logo from "@/components/brand/Logo";
import Button from "@/components/ui/button";
import { COBA } from "@/const/kontak.constant";
import { hariTerakhir, namaDepan } from "@/lib/helpers/trial.helper";
import { SIMULASI_TAMPIL } from "@/lib/simulasi/daftar-set";
import { ROUTES } from "@/routes";

import { useSesiCoba } from "./useSesiCoba";

const DAPAT = [
  "Semua level, A1 sampai C1",
  `${COBA.tanya} pertanyaan ke AI sehari`,
  `${COBA.sesi} sesi ngobrol dengan AI sehari`,
  ...(SIMULASI_TAMPIL ? ["12 simulasi tes"] : []),
];

/** Halaman pertama setelah coba gratis dimulai. Sesudahnya Rencana, yang
 * membuka Pembuka (tujuan, level, waktu belajar). */
const Sambutan = () => {
  const router = useRouter();
  const { session, layar } = useSesiCoba();
  const selesai = !!session?.trial?.ended;

  useEffect(() => {
    if (selesai) router.replace(ROUTES.COBA);
  }, [selesai, router]);

  if (!session || selesai) return layar;
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[440px] flex-col justify-center gap-7 px-6 py-10">
      <div className="flex flex-col items-center gap-3 text-center">
        <Gegi mood="senang" size={150} />
        <Logo variant="word" />
        <p className="m-0 text-[15px] font-semibold text-ink-2">
          Hai, {namaDepan(session.label)}! Senang kamu mampir.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="m-0 text-2xl leading-8 font-extrabold text-ink">
          Masa cobamu mulai hari ini
        </h1>
        <p className="m-0 text-base leading-6 text-ink-2">
          Semua materi terbuka sampai{" "}
          <b className="text-ink">{hariTerakhir(session.expiresAt!)}</b>, pukul
          23.59 WIB.
        </p>
      </div>
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
        {DAPAT.map((x) => (
          <li key={x} className="flex gap-3 text-base leading-6 text-ink">
            <LuCheck
              aria-hidden
              size={20}
              strokeWidth={2.5}
              className="mt-0.5 shrink-0 text-ok"
            />
            {x}
          </li>
        ))}
      </ul>
      <p className="m-0 text-[15px] leading-[22px] text-ink-2">
        Setelah itu berhenti sendiri. Nggak ada tagihan, dan kami nggak meminta
        data kartu.
      </p>
      <Button
        variant="green"
        size="lg"
        className="w-full"
        onClick={() => router.push(ROUTES.PLAN)}
      >
        Mulai
      </Button>
    </main>
  );
};

export default Sambutan;
