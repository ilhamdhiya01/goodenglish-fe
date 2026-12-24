"use client";

import React, { useState } from "react";

import type { BagianIbt, SetIbt } from "@/lib/simulasi/ibt.types";
import { waktuReadingIbt } from "@/lib/simulasi/jadwal-ibt";
import type { BagianTes, LamaAudio } from "@/lib/simulasi/simulasi.types";
import { kelompokIbt, nomorIbt } from "@/lib/simulasi/soal-ibt";
import { ISI_BAGIAN_IBT } from "@/lib/simulasi/tampilan-ibt";
import { NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import { bagianUjian } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import AntarBagian from "./AntarBagian";
import AntarModul from "./AntarModul";
import BagianListening from "./BagianListening";
import BagianReadingIbt from "./BagianReadingIbt";
import { useUjian } from "./useUjian";

interface UjianIbtProps {
  set: SetIbt;
  lama: LamaAudio;
  /** Bagian terakhir sudah ditutup. Dipanggil lagi kalau ujian yang sudah
   * selesai dibuka ulang. */
  onSelesai: () => void;
  onKeluar: () => void;
}

// Layar saat ujian TOEFL iBT. Writing dan Speaking menyusul (Tahap 4b).
const UjianIbt = ({ set, lama, onSelesai, onKeluar }: UjianIbtProps) => {
  const u = useUjian("ibt", set, onSelesai, onKeluar);
  /** Jeda sebelum Listening sudah ditutup, jadi cek suaranya tampil. */
  const [cekSuara, setCekSuara] = useState(false);
  if (!u) return null;
  const { ujian, k, now, tadi, keluar } = u;
  const { reading, listening } = ujian.bagian;
  const urutan = bagianUjian(ujian.mode, "ibt");

  // Kedua jalur jumlah soalnya sama.
  const nomor = (b: BagianTes) =>
    nomorIbt(
      kelompokIbt(
        set,
        b as BagianIbt,
        ujian.bagian[b]?.modul?.dua?.jalur ?? "mudah",
      ).map((x) => x.k),
    );
  const sesudah = urutan[urutan.indexOf(k.bagian) + 1];
  const setelah =
    sesudah && `${NAMA_BAGIAN[sesudah].pendek}, ${nomor(sesudah).length} soal`;

  if (
    k.bagian === "listening" &&
    (listening || cekSuara || ujian.mode !== "penuh")
  )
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
            : ISI_BAGIAN_IBT[b as BagianIbt].menit * 60_000
        }
        ket={{ listening: ISI_BAGIAN_IBT.listening }}
        ujian={ujian}
        tadi={tadi}
        berikut={k.bagian}
        onMulai={() => setCekSuara(true)}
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
