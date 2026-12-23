"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { MuatSoal } from "@/components/features/simulasi/Bagian";
import { useIsiSet, useLatarMati } from "@/components/features/simulasi/hooks";
import UjianIelts from "@/components/features/simulasi/UjianIelts";
import Button from "@/components/ui/button";
import { SET_CONTOH_IELTS } from "@/lib/simulasi/daftar-set";
import type { Versi } from "@/lib/simulasi/data";
import { NAMA_VERSI } from "@/lib/simulasi/tampilan-ielts";
import type { Mode } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

const MODE: [Mode, string][] = [
  ["penuh", "Ujian penuh"],
  ["listening", "Listening"],
  ["reading", "Reading"],
];

// Pintu sementara ke layar ujian IELTS, sampai halaman depan dan hasilnya ada.
// Hanya untuk pengembangan (app/dev/simulasi/page.tsx).
const UjianIeltsContoh = ({ versi }: { versi: Versi }) => {
  const ujian = useSimulasiStore((s) => s.ujian);
  const [buka, setBuka] = useState(false);
  const [selesai, setSelesai] = useState(false);
  const set = SET_CONTOH_IELTS.find((s) => s.id === ujian?.set);
  const isi = useIsiSet(set);
  const halaman = useRef<HTMLDivElement>(null);
  useLatarMati(halaman, buka && !!isi.isi);
  useEffect(
    () => useSimulasiStore.getState().hydrate(`dev-ielts-${versi}`),
    [versi],
  );
  const onSelesai = useCallback(() => {
    setBuka(false);
    setSelesai(true);
  }, []);

  return (
    <div
      ref={halaman}
      className="mx-auto flex max-w-[640px] flex-col gap-6 px-5 py-8"
    >
      <h1 className="m-0 text-2xl font-bold">
        IELTS {NAMA_VERSI[versi]} (set contoh)
      </h1>
      {selesai && <p role="status">Ujian selesai.</p>}
      {ujian && !selesai && (
        <Button variant="accent" onClick={() => setBuka(true)}>
          Lanjutkan {ujian.set}
        </Button>
      )}
      {SET_CONTOH_IELTS.map((s) => (
        <div key={s.id} className="flex flex-wrap items-center gap-2">
          <span className="w-full font-semibold">{s.id}</span>
          {MODE.map(([mode, nama]) => (
            <Button
              key={mode}
              onClick={() => {
                useSimulasiStore.getState().buat(s.id, mode, versi);
                setSelesai(false);
                setBuka(true);
              }}
            >
              {nama}
            </Button>
          ))}
        </div>
      ))}
      {buka &&
        (isi.isi ? (
          createPortal(
            <UjianIelts
              set={isi.isi.set}
              lama={isi.isi.lama}
              onSelesai={onSelesai}
              onKeluar={() => setBuka(false)}
            />,
            document.body,
          )
        ) : (
          <MuatSoal gagal={isi.gagal} onCoba={isi.cobaLagi} />
        ))}
    </div>
  );
};

export default UjianIeltsContoh;
