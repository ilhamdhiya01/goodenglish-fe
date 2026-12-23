"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { MuatSoal } from "@/components/features/simulasi/Bagian";
import GrafikIelts from "@/components/features/simulasi/GrafikIelts";
import { useIsiSet, useLatarMati } from "@/components/features/simulasi/hooks";
import UjianIelts from "@/components/features/simulasi/UjianIelts";
import { usePenilaian } from "@/components/features/simulasi/usePenilaian";
import Button from "@/components/ui/button";
import { accessErrorText } from "@/const/access.constant";
import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { GRAFIK_CONTOH } from "@/lib/simulasi/contoh/set-contoh-ielts";
import { SET_CONTOH_IELTS } from "@/lib/simulasi/daftar-set";
import type { HasilPenilai, Versi } from "@/lib/simulasi/data";
import { hasilDari } from "@/lib/simulasi/hasil";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import { hitungKata } from "@/lib/simulasi/ketik";
import { NAMA_VERSI } from "@/lib/simulasi/tampilan-ielts";
import type { Mode } from "@/lib/simulasi/ujian";
import { useHasilSimulasiStore } from "@/stores/useHasilSimulasiStore";
import type { Penilai } from "@/stores/usePenilaianStore";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

const MODE: [Mode, string][] = [
  ["penuh", "Ujian penuh"],
  ["listening", "Listening"],
  ["reading", "Reading"],
  ["writing", "Writing"],
  ["speaking", "Speaking"],
];

/** Kode yang dikembalikan endpoint tiruan; kosong = berhasil. */
let gagal = "";
const tiru = async (
  id: string[],
  tambahan: Partial<HasilPenilai>,
): Promise<{ data: HasilPenilai }> => {
  await new Promise((ok) => setTimeout(ok, 1500));
  if (gagal)
    throw { response: { status: 429, data: { errors: [{ message: gagal }] } } };
  return {
    data: {
      band: 6,
      kriteria: id.map((x) => ({
        id: x,
        band: 6,
        catatan: "Catatan tiruan untuk kriteria ini.",
      })),
      contoh: null,
      ...tambahan,
    },
  };
};
const TIRUAN: Penilai = {
  writing: ({ tugas, jawaban }) =>
    tiru(
      [
        tugas === "task2" ? "task-response" : "task-achievement",
        "coherence",
        "lexical",
        "grammar",
      ],
      { jumlahKata: hitungKata(jawaban) },
    ),
  speaking: () => tiru(["fluency", "lexical", "grammar", "pronunciation"], {}),
};

/** Penilaian hasil terakhir, dengan endpoint tiruan. */
const Penilaian = ({ owner, set }: { owner: string; set: SetIelts }) => {
  const h = useHasilSimulasiStore((s) =>
    s.hasil.filter((x) => x.tes === "ielts" && x.set === set.id).at(-1),
  );
  const tugas = usePenilaian(owner, set, h ?? null, TIRUAN);
  if (!h) return null;
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0" aria-live="polite">
      {tugas.map(({ tugas: t, nilai, status, cobaLagi }) => (
        <li key={t} className="flex items-center gap-3">
          <b>{t}</b>
          <span className="flex-1">
            {nilai
              ? `dinilai: ${nilai.kriteria.map((k) => k.id).join(", ")}${nilai.hilang ? `; rekaman hilang: ${nilai.hilang.join(", ")}` : ""}`
              : status?.jenis === "gagal"
                ? accessErrorText(status.kode)
                : (status?.jenis ?? "belum")}
          </span>
          {status?.jenis === "gagal" && (
            <Button size="sm" onClick={cobaLagi}>
              Coba lagi
            </Button>
          )}
        </li>
      ))}
    </ul>
  );
};

// Pintu sementara ke layar ujian IELTS, sampai halaman depan dan hasilnya ada.
// Hanya untuk pengembangan (app/dev/simulasi/page.tsx).
const UjianIeltsContoh = ({ versi }: { versi: Versi }) => {
  const owner = `dev-ielts-${versi}`;
  const ujian = useSimulasiStore((s) => s.ujian);
  const [buka, setBuka] = useState(false);
  const [selesai, setSelesai] = useState(false);
  const [kuota, setKuota] = useState(false);
  const set = SET_CONTOH_IELTS.find((s) => s.id === ujian?.set);
  const isi = useIsiSet(set);
  const halaman = useRef<HTMLDivElement>(null);
  useLatarMati(halaman, buka && !!isi.isi);
  useEffect(() => {
    useSimulasiStore.getState().hydrate(owner);
    useHasilSimulasiStore.getState().hydrate(STORAGE_KEYS.simulasiContoh);
  }, [owner]);
  const isiSet = isi.isi?.set;
  const onSelesai = useCallback(() => {
    const u = useSimulasiStore.getState().ujian;
    const h = u && isiSet && hasilDari(isiSet, u);
    if (h) useHasilSimulasiStore.getState().catat(h);
    setBuka(false);
    setSelesai(true);
  }, [isiSet]);

  return (
    <div
      ref={halaman}
      className="mx-auto flex max-w-[640px] flex-col gap-6 px-5 py-8"
    >
      <h1 className="m-0 text-2xl font-bold">
        IELTS {NAMA_VERSI[versi]} (set contoh)
      </h1>
      {selesai && <p role="status">Ujian selesai.</p>}
      {selesai && isiSet && <Penilaian owner={owner} set={isiSet} />}
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={kuota}
          onChange={(e) => {
            gagal = e.target.checked ? "ai_quota_exceeded" : "";
            setKuota(e.target.checked);
          }}
        />
        Endpoint tiruan: jatah AI habis
      </label>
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
      <details>
        <summary className="cursor-pointer font-semibold">
          Jenis grafik Writing Task 1
        </summary>
        <div className="flex flex-col gap-6 pt-4">
          {Object.values(GRAFIK_CONTOH).map((g) => (
            <div key={g.soal} className="flex flex-col gap-3">
              <p className="m-0">{g.soal}</p>
              <GrafikIelts grafik={g.grafik} />
            </div>
          ))}
        </div>
      </details>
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
