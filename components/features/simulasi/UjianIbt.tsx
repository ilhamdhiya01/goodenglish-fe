"use client";

import React, { useState } from "react";

import type { SetIbt } from "@/lib/simulasi/ibt.types";
import { waktuReadingIbt } from "@/lib/simulasi/jadwal-ibt";
import type { BagianTes, LamaAudio } from "@/lib/simulasi/simulasi.types";
import { kelompokIbt, nomorIbt } from "@/lib/simulasi/soal-ibt";
import { ISI_BAGIAN_IBT } from "@/lib/simulasi/tampilan-ibt";
import { NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import {
  NOMOR_TULIS,
  soalBicaraIbt,
  waktuTulisIbt,
} from "@/lib/simulasi/tulis-bicara-ibt";
import { bagianUjian } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import AntarBagian from "./AntarBagian";
import AntarModul from "./AntarModul";
import BagianListening from "./BagianListening";
import BagianReadingIbt from "./BagianReadingIbt";
import BagianSpeaking from "./BagianSpeaking";
import BagianWritingIbt from "./BagianWritingIbt";
import { useUjian } from "./useUjian";

interface UjianIbtProps {
  set: SetIbt;
  lama: LamaAudio;
  /** Bagian terakhir sudah ditutup. Dipanggil lagi kalau ujian yang sudah
   * selesai dibuka ulang. */
  onSelesai: () => void;
  onKeluar: () => void;
}

// Layar saat ujian TOEFL iBT.
const UjianIbt = ({ set, lama, onSelesai, onKeluar }: UjianIbtProps) => {
  const u = useUjian("ibt", set, onSelesai, onKeluar);
  /** Listening atau Speaking yang jedanya sudah ditutup, jadi cek suara atau
   * mikrofonnya tampil. */
  const [cek, setCek] = useState<BagianTes>();
  if (!u) return null;
  const { ujian, k, now, tadi, keluar } = u;
  const { reading, listening, writing, speaking } = ujian.bagian;
  const penuh = ujian.mode === "penuh";
  const urutan = bagianUjian(ujian.mode, "ibt");

  const nomor = (b: BagianTes) => {
    if (b === "writing") return NOMOR_TULIS;
    if (b === "speaking") return soalBicaraIbt(set).map((s) => s.no);
    // Kedua jalur jumlah soalnya sama.
    const jalur = ujian.bagian[b]?.modul?.dua?.jalur ?? "mudah";
    return nomorIbt(
      kelompokIbt(set, b === "reading" ? b : "listening", jalur).map(
        (x) => x.k,
      ),
    );
  };
  const sesudah = urutan[urutan.indexOf(k.bagian) + 1];
  const setelah =
    sesudah && `${NAMA_BAGIAN[sesudah].pendek}, ${nomor(sesudah).length} soal`;

  if (k.bagian === "listening" && (listening || cek === "listening" || !penuh))
    return (
      <BagianListening
        set={set}
        lama={lama}
        catatan={listening}
        now={now}
        sisa={k.status === "berjalan" ? k.sisa : 0}
        antarModul={k.status === "siap" && k.modul === 2}
        setelah={setelah}
        onKeluar={keluar}
      />
    );
  if (k.bagian === "speaking" && (speaking || cek === "speaking" || !penuh))
    return (
      <BagianSpeaking
        set={set}
        lama={lama}
        catatan={speaking}
        penuh={penuh}
        onKeluar={keluar}
        onTutup={onKeluar}
      />
    );
  if (k.status === "siap" && k.modul)
    return (
      <AntarModul
        set={set}
        bagian="reading"
        catatan={reading!}
        setelah={setelah}
        onMulai={() => useSimulasiStore.getState().mulai(set)}
        onKeluar={keluar}
      />
    );
  if (k.status === "siap")
    return (
      <AntarBagian
        tes="ibt"
        nomor={nomor}
        waktu={(b) =>
          b === "reading"
            ? waktuReadingIbt(set, 1) + waktuReadingIbt(set, 2)
            : b === "writing"
              ? waktuTulisIbt(set).reduce((n, x) => n + x, 0)
              : ISI_BAGIAN_IBT[b === "speaking" ? b : "listening"].menit *
                60_000
        }
        ket={{ listening: ISI_BAGIAN_IBT.listening }}
        ujian={ujian}
        tadi={tadi}
        berikut={k.bagian}
        onMulai={() =>
          k.bagian === "writing"
            ? useSimulasiStore.getState().mulai(set)
            : setCek(k.bagian)
        }
        onKeluar={keluar}
      />
    );
  if (k.bagian === "writing")
    return (
      <BagianWritingIbt
        // Tugas baru mulai dengan layar baru, juga kalau berganti sendiri.
        key={k.tahap}
        set={set}
        catatan={writing!}
        sisa={k.sisa}
        onKeluar={keluar}
      />
    );
  return (
    <BagianReadingIbt
      key={k.modul}
      set={set}
      catatan={reading!}
      sisa={k.sisa}
      onKeluar={keluar}
    />
  );
};

export default UjianIbt;
