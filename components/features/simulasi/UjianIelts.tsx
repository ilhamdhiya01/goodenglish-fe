"use client";

import React from "react";

import type { BagianIelts, SetIelts } from "@/lib/simulasi/ielts.types";
import { waktuBagianIelts } from "@/lib/simulasi/jadwal-ielts";
import type { LamaAudio } from "@/lib/simulasi/simulasi.types";
import { nomorPart, partIelts } from "@/lib/simulasi/soal-ielts";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import AntarBagian from "./AntarBagian";
import BagianListening from "./BagianListening";
import BagianReadingIelts from "./BagianReadingIelts";
import { useUjian } from "./useUjian";

interface UjianIeltsProps {
  set: SetIelts;
  lama: LamaAudio;
  /** Bagian terakhir sudah ditutup. Dipanggil lagi kalau ujian yang sudah
   * selesai dibuka ulang. */
  onSelesai: () => void;
  onKeluar: () => void;
}

// Layar saat ujian IELTS Listening dan Reading. Versinya (Academic atau General
// Training) dibaca dari ujiannya.
const UjianIelts = ({ set, lama, onSelesai, onKeluar }: UjianIeltsProps) => {
  const u = useUjian("ielts", set, onSelesai, onKeluar);
  if (!u) return null;
  const { ujian, k, now, tadi, keluar } = u;
  const { listening, reading } = ujian.bagian;
  const versi = ujian.versi!;

  if (k.bagian === "listening")
    return (
      <BagianListening
        set={set}
        lama={lama}
        catatan={listening}
        now={now}
        sisa={k.status === "berjalan" ? k.sisa : 0}
        onKeluar={keluar}
      />
    );
  if (k.status === "siap")
    return (
      <AntarBagian
        tes="ielts"
        nomor={(b) =>
          partIelts(set, versi, b as BagianIelts).flatMap(nomorPart)
        }
        // Lama Listening mengikuti audionya; di sini sudah selesai.
        waktu={(b) =>
          b === "listening" && listening
            ? listening.selesai - listening.mulai
            : waktuBagianIelts(set, "reading", null)!
        }
        ujian={ujian}
        tadi={tadi}
        berikut={k.bagian}
        onMulai={() => useSimulasiStore.getState().mulai(set)}
        onKeluar={keluar}
      />
    );
  return (
    <BagianReadingIelts
      set={set}
      versi={versi}
      catatan={reading!}
      sisa={k.sisa}
      onKeluar={keluar}
    />
  );
};

export default UjianIelts;
