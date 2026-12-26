"use client";

import Link from "next/link";
import React from "react";

import { JATAH } from "@/const/kontak.constant";
import { sisaHari } from "@/lib/helpers/trial.helper";
import { ROUTES } from "@/routes";
import { useAccessStore } from "@/stores/useAccessStore";

const ISI = {
  tanya: { nama: "pertanyaan AI", premium: `${JATAH.tanya} pertanyaan` },
  sesi: { nama: "sesi", premium: `${JATAH.sesi} sesi` },
};

// Kabar jatah AI hari ini habis. Selama coba gratis menyebut jatah Premium
// juga, dan di hari terakhirnya tidak menyuruh coba lagi besok.
const JatahHabis = ({ apa }: { apa: keyof typeof ISI }) => {
  const session = useAccessStore((s) => s.session);
  const coba = !!session?.trial && !!session.expiresAt;
  const terakhir = coba && sisaHari(session.expiresAt!) <= 1;
  return (
    <>
      Jatah {ISI[apa].nama} hari ini sudah habis.
      {!terakhir && " Coba lagi besok, ya."}
      {coba && (
        <>
          {" "}
          Di Premium jatahnya {ISI[apa].premium} sehari.{" "}
          <Link
            href={ROUTES.COBA}
            className="hit-44 rounded-sm font-bold text-accent-edge underline decoration-2 underline-offset-[3px] focus-ring"
          >
            Lihat paket
          </Link>
        </>
      )}
    </>
  );
};

export default JatahHabis;
