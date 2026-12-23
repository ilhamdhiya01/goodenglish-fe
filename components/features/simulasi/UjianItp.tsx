"use client";

import React, { useEffect } from "react";

import type { LamaAudio, SetItp } from "@/lib/simulasi/simulasi.types";
import { lamaTepat, NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import { bagianUjian, keadaan, tutupYangHabis } from "@/lib/simulasi/ujian";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import AntarBagian from "./AntarBagian";
import BagianListening from "./BagianListening";
import BagianSoal from "./BagianSoal";
import { useLayarMenyala, useSekarang } from "./hooks";
import { tanya } from "./tanya";

interface UjianItpProps {
  set: SetItp;
  lama: LamaAudio;
  /** Bagian terakhir sudah ditutup. Dipanggil lagi kalau ujian yang sudah
   * selesai dibuka ulang. */
  onSelesai: () => void;
  onKeluar: () => void;
}

// Layar saat ujian TOEFL ITP. Menampilkan ujian di useSimulasiStore, yang
// sudah dibuat (buat) atau dibaca (hydrate) oleh halaman pemanggilnya.
const UjianItp = ({ set, lama, onSelesai, onKeluar }: UjianItpProps) => {
  const tersimpan = useSimulasiStore((s) =>
    s.ujian?.set === set.id ? s.ujian : null,
  );
  const now = useSekarang();
  // Bagian yang waktunya habis langsung dianggap tertutup, juga sebelum
  // penutupannya tersimpan.
  const ujian = tersimpan && tutupYangHabis(tersimpan, now);
  const k = ujian && keadaan(ujian, now);
  const status = k?.status;
  const bagian = k && k.status !== "selesai" ? k.bagian : null;
  const selesaiSebelum = ujian
    ? bagianUjian(ujian.mode).filter((b) => ujian.bagian[b]?.ditutup)
    : [];
  const tadi = selesaiSebelum.at(-1);

  useLayarMenyala(status === "berjalan");

  // Penutupannya disimpan, juga selama pemutar belum dibuka.
  const habis = ujian !== tersimpan;
  useEffect(() => {
    if (habis) useSimulasiStore.getState().detak();
  }, [habis]);

  // Structure dan Reading di mode per bagian langsung dimulai: tombol
  // mulainya ada di halaman set.
  const langsung =
    status === "siap" && bagian !== "listening" && ujian?.mode !== "penuh";
  useEffect(() => {
    if (langsung) useSimulasiStore.getState().mulai(set);
  }, [langsung, set]);

  const selesai = status === "selesai" && !habis;
  useEffect(() => {
    if (selesai) onSelesai();
  }, [selesai, onSelesai]);

  // Dialog yang masih terbuka tidak berlaku lagi setelah layarnya berganti.
  useEffect(
    () => () => useConfirmStore.getState().settle(false),
    [status, bagian],
  );

  if (!ujian || !k || k.status === "selesai" || langsung) return null;

  const keluar = async () => {
    if (k.status !== "berjalan") return onKeluar();
    const ya = await tanya({
      title: "Keluar dari simulasi?",
      message: `Waktu tetap berjalan seperti di tes asli. Jawabanmu tersimpan. ${NAMA_BAGIAN[k.bagian].pendek} masih bisa dilanjutkan dalam ${lamaTepat(k.sisa)}.`,
      confirmLabel: "Keluar",
      cancelLabel: "Lanjut mengerjakan",
      tone: "danger",
    });
    if (ya) onKeluar();
  };

  if (k.bagian === "listening")
    return (
      <BagianListening
        set={set}
        lama={lama}
        catatan={ujian.bagian.listening}
        now={now}
        sisa={k.status === "berjalan" ? k.sisa : 0}
        onKeluar={() => void keluar()}
      />
    );
  if (k.status === "siap")
    return (
      <AntarBagian
        set={set}
        ujian={ujian}
        tadi={tadi ?? "listening"}
        berikut={k.bagian}
        onMulai={() => useSimulasiStore.getState().mulai(set)}
        onKeluar={() => void keluar()}
      />
    );
  return (
    <BagianSoal
      key={k.bagian}
      set={set}
      bagian={k.bagian}
      catatan={ujian.bagian[k.bagian]!}
      sisa={k.sisa}
      onKeluar={() => void keluar()}
    />
  );
};

export default UjianItp;
