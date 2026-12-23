"use client";

import React, { useState } from "react";

import type { BagianIelts, SetIelts } from "@/lib/simulasi/ielts.types";
import { waktuBagianIelts } from "@/lib/simulasi/jadwal-ielts";
import type { BagianTes, LamaAudio } from "@/lib/simulasi/simulasi.types";
import { nomorPart, partIelts } from "@/lib/simulasi/soal-ielts";
import { soalSpeaking } from "@/lib/simulasi/soal-speaking";
import { TUGAS } from "@/lib/simulasi/soal-writing";
import { ISI_BAGIAN_IELTS } from "@/lib/simulasi/tampilan-ielts";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import AntarBagian from "./AntarBagian";
import BagianListening from "./BagianListening";
import BagianReadingIelts from "./BagianReadingIelts";
import BagianSpeaking from "./BagianSpeaking";
import BagianWriting from "./BagianWriting";
import { useUjian } from "./useUjian";

interface UjianIeltsProps {
  set: SetIelts;
  lama: LamaAudio;
  /** Bagian terakhir sudah ditutup. Dipanggil lagi kalau ujian yang sudah
   * selesai dibuka ulang. */
  onSelesai: () => void;
  onKeluar: () => void;
}

// Layar saat ujian IELTS. Versinya (Academic atau General Training) dibaca dari
// ujiannya.
const UjianIelts = ({ set, lama, onSelesai, onKeluar }: UjianIeltsProps) => {
  const u = useUjian("ielts", set, onSelesai, onKeluar);
  /** Jeda sebelum Speaking sudah ditutup, jadi cek mikrofonnya tampil. */
  const [cekMikrofon, setCekMikrofon] = useState(false);
  if (!u) return null;
  const { ujian, k, now, tadi, keluar } = u;
  const { listening, reading, writing, speaking } = ujian.bagian;
  const versi = ujian.versi!;
  const penuh = ujian.mode === "penuh";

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
  if (
    k.bagian === "speaking" &&
    (k.status === "berjalan" || !penuh || cekMikrofon)
  )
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
  if (k.status === "siap") {
    const isi = ISI_BAGIAN_IELTS[versi];
    const nomor = (b: BagianTes) =>
      b === "writing"
        ? TUGAS
        : b === "speaking"
          ? soalSpeaking(set).map((s) => s.no)
          : partIelts(set, versi, b as BagianIelts).flatMap(nomorPart);
    const waktu = (b: BagianTes) => {
      // Lama Listening mengikuti audionya; di sini sudah selesai.
      if (b === "listening" && listening)
        return listening.selesai - listening.mulai;
      // Speaking tidak punya batas, jadi dipakai perkiraannya.
      return b === "speaking"
        ? isi.speaking.menit * 60_000
        : waktuBagianIelts(set, b === "writing" ? b : "reading", null)!;
    };
    return (
      <AntarBagian
        tes="ielts"
        nomor={nomor}
        waktu={waktu}
        ket={isi}
        ujian={ujian}
        tadi={tadi}
        berikut={k.bagian}
        onMulai={() =>
          k.bagian === "speaking"
            ? setCekMikrofon(true)
            : useSimulasiStore.getState().mulai(set)
        }
        onKeluar={keluar}
      />
    );
  }
  const Isi = k.bagian === "writing" ? BagianWriting : BagianReadingIelts;
  return (
    <Isi
      set={set}
      versi={versi}
      catatan={(writing ?? reading)!}
      sisa={k.sisa}
      onKeluar={keluar}
    />
  );
};

export default UjianIelts;
