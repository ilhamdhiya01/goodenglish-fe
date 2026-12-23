"use client";

import React from "react";

import { waktuBagian } from "@/lib/simulasi/jadwal-itp";
import type {
  BagianItp,
  LamaAudio,
  SetItp,
} from "@/lib/simulasi/simulasi.types";
import { nomorBagian } from "@/lib/simulasi/tampilan-itp";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import AntarBagian from "./AntarBagian";
import BagianListening from "./BagianListening";
import BagianSoal from "./BagianSoal";
import { useUjian } from "./useUjian";

interface UjianItpProps {
  set: SetItp;
  lama: LamaAudio;
  /** Bagian terakhir sudah ditutup. Dipanggil lagi kalau ujian yang sudah
   * selesai dibuka ulang. */
  onSelesai: () => void;
  onKeluar: () => void;
}

// Layar saat ujian TOEFL ITP.
const UjianItp = ({ set, lama, onSelesai, onKeluar }: UjianItpProps) => {
  const u = useUjian("itp", set, onSelesai, onKeluar);
  if (!u) return null;
  const { ujian, k, now, tadi, keluar } = u;

  if (k.bagian === "listening")
    return (
      <BagianListening
        set={set}
        lama={lama}
        catatan={ujian.bagian.listening}
        now={now}
        sisa={k.status === "berjalan" ? k.sisa : 0}
        onKeluar={keluar}
      />
    );
  if (k.status === "siap")
    return (
      <AntarBagian
        tes="itp"
        nomor={(b) => nomorBagian(set, b as BagianItp)}
        waktu={(b) => waktuBagian(set, b as BagianItp)}
        ujian={ujian}
        tadi={tadi}
        berikut={k.bagian}
        onMulai={() => useSimulasiStore.getState().mulai(set)}
        onKeluar={keluar}
      />
    );
  return (
    <BagianSoal
      key={k.bagian}
      set={set}
      bagian={k.bagian as "structure" | "reading"}
      catatan={ujian.bagian[k.bagian]!}
      sisa={k.sisa}
      onKeluar={keluar}
    />
  );
};

export default UjianItp;
