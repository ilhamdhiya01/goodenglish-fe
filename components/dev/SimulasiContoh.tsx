"use client";

import React, { useCallback, useEffect, useState } from "react";

import UjianItp from "@/components/features/simulasi/UjianItp";
import Button from "@/components/ui/button";
import { LAMA_CONTOH, SET_CONTOH } from "@/lib/simulasi/contoh/set-contoh";
import { nilaiItp } from "@/lib/simulasi/nilai-itp";
import type { Mode } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

const MODE: Mode[] = ["penuh", "listening", "structure", "reading"];

// Pintu masuk sementara ke layar ujian simulasi dengan set contoh. Hanya untuk
// pengembangan (app/dev/simulasi/page.tsx).
const SimulasiContoh = () => {
  const { ujian, hydrate, buat, hapus } = useSimulasiStore();
  const [buka, setBuka] = useState(true);
  const [selesai, setSelesai] = useState(false);
  useEffect(() => hydrate("dev"), [hydrate]);
  const onSelesai = useCallback(() => setSelesai(true), []);

  if (ujian && buka && !selesai)
    return (
      <UjianItp
        set={SET_CONTOH}
        lama={LAMA_CONTOH}
        onSelesai={onSelesai}
        onKeluar={() => setBuka(false)}
      />
    );
  return (
    <main className="mx-auto flex max-w-[640px] flex-col gap-4 px-4 py-8">
      <h1 className="m-0 text-2xl font-bold">Dev · simulasi (set contoh)</h1>
      {ujian && !selesai && (
        <Button variant="accent" onClick={() => setBuka(true)}>
          Lanjutkan
        </Button>
      )}
      <div className="flex flex-wrap gap-2">
        {MODE.map((m) => (
          <Button
            key={m}
            onClick={() => {
              buat(SET_CONTOH.id, m);
              setSelesai(false);
              setBuka(true);
            }}
          >
            Mulai {m}
          </Button>
        ))}
        <Button onClick={hapus}>Hapus</Button>
      </div>
      {selesai && ujian && (
        <pre data-testid="nilai" className="overflow-x-auto text-xs">
          {JSON.stringify(nilaiItp(SET_CONTOH, ujian, null), null, 2)}
        </pre>
      )}
    </main>
  );
};

export default SimulasiContoh;
