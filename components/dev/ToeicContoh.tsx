"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useIsiSet, useLatarMati } from "@/components/features/simulasi/hooks";
import UjianToeic from "@/components/features/simulasi/UjianToeic";
import Button from "@/components/ui/button";
import { SET_CONTOH_TOEIC } from "@/lib/simulasi/daftar-set";
import type { Mode } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

const MULAI: [label: string, set: string, mode: Mode][] = [
  ["Set kecil, ujian penuh", "contoh-toeic", "penuh"],
  ["Set kecil, Listening", "contoh-toeic", "listening"],
  ["Set kecil, Reading", "contoh-toeic", "reading"],
  ["Set berukuran asli, ujian penuh", "contoh-toeic-2", "penuh"],
  ["Set berukuran asli, Reading", "contoh-toeic-2", "reading"],
];

// Pintu masuk sementara ke layar ujian TOEIC (/dev/simulasi?tes=toeic), sampai
// halaman depan, set, dan hasilnya jadi. Hanya untuk pengembangan.
const ToeicContoh = () => {
  const ujian = useSimulasiStore((s) => s.ujian);
  const [buka, setBuka] = useState(false);
  const [selesai, setSelesai] = useState(false);
  const { isi } = useIsiSet(SET_CONTOH_TOEIC.find((s) => s.id === ujian?.set));
  const kotak = useRef<HTMLElement>(null);
  const tampil = buka && !!isi;
  useLatarMati(kotak, tampil);

  useEffect(() => {
    useSimulasiStore.getState().hydrate("dev-toeic");
  }, []);

  const onSelesai = useCallback(() => {
    useSimulasiStore.getState().hapus();
    setBuka(false);
    setSelesai(true);
  }, []);

  return (
    <main ref={kotak} className="mx-auto flex max-w-md flex-col gap-3 p-6">
      <h1 className="m-0 text-xl font-bold">TOEIC (set contoh)</h1>
      {selesai && <p className="m-0">Ujian selesai.</p>}
      {ujian && (
        <Button variant="accent" onClick={() => setBuka(true)}>
          Lanjutkan ujian
        </Button>
      )}
      {MULAI.map(([label, set, mode]) => (
        <Button
          key={label}
          onClick={() => {
            useSimulasiStore.getState().buat(set, mode);
            setSelesai(false);
            setBuka(true);
          }}
        >
          {label}
        </Button>
      ))}
      {tampil &&
        createPortal(
          <UjianToeic
            set={isi.set}
            lama={isi.lama}
            onSelesai={onSelesai}
            onKeluar={() => setBuka(false)}
          />,
          document.body,
        )}
    </main>
  );
};

export default ToeicContoh;
