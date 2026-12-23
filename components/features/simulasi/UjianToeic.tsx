"use client";

import React from "react";

import { waktuBagianToeic } from "@/lib/simulasi/jadwal-toeic";
import type { LamaAudio } from "@/lib/simulasi/simulasi.types";
import { soalBagianToeic } from "@/lib/simulasi/soal-toeic";
import type { BagianToeic, SetToeic } from "@/lib/simulasi/toeic.types";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import AntarBagian from "./AntarBagian";
import BagianListening from "./BagianListening";
import BagianReadingToeic from "./BagianReadingToeic";
import { useUjian } from "./useUjian";

interface UjianToeicProps {
  set: SetToeic;
  lama: LamaAudio;
  /** Bagian terakhir sudah ditutup. Dipanggil lagi kalau ujian yang sudah
   * selesai dibuka ulang. */
  onSelesai: () => void;
  onKeluar: () => void;
}

// Layar saat ujian TOEIC Listening & Reading.
const UjianToeic = ({ set, lama, onSelesai, onKeluar }: UjianToeicProps) => {
  const u = useUjian("toeic", set, onSelesai, onKeluar);
  if (!u) return null;
  const { ujian, k, now, tadi, keluar } = u;
  const { listening, reading } = ujian.bagian;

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
        tes="toeic"
        nomor={(b) =>
          soalBagianToeic(set, b as BagianToeic).map((s) => s.soal.no)
        }
        // Lama Listening mengikuti audionya; di sini sudah selesai.
        waktu={(b) =>
          b === "listening" && listening
            ? listening.selesai - listening.mulai
            : waktuBagianToeic(set, "reading", null)!
        }
        ujian={ujian}
        tadi={tadi}
        berikut={k.bagian}
        onMulai={() => useSimulasiStore.getState().mulai(set)}
        onKeluar={keluar}
      />
    );
  return (
    <BagianReadingToeic
      set={set}
      catatan={reading!}
      sisa={k.sisa}
      onKeluar={keluar}
    />
  );
};

export default UjianToeic;
