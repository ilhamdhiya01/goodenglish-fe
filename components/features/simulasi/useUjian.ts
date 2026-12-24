import { useEffect } from "react";

import type { SetTes } from "@/lib/simulasi/daftar-set";
import type { Tes } from "@/lib/simulasi/data";
import {
  bagianUjian,
  keadaan,
  tutupYangHabis,
  type Ujian,
} from "@/lib/simulasi/ujian";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import { useLayarMenyala, useSekarang, useUjianTersimpan } from "./hooks";
import { tanyaKeluar } from "./tanya";

/** Yang di layar ujian bergantung pada waktu: sisa detiknya. Layar Listening
 * mengikuti audionya, dan Speaking punya jamnya sendiri. */
const kunciLayar = (ujian: Ujian | null, now: number) => {
  const k = ujian && keadaan(ujian, now);
  if (k?.status !== "berjalan") return k?.status;
  if (k.bagian === "listening") return now;
  return k.bagian === "speaking"
    ? k.status
    : `${k.tahap} ${Math.ceil(k.sisa / 1000)}`;
};

/**
 * Ujian yang sedang berjalan di useSimulasiStore, untuk layar ujian semua tes.
 * Ujiannya sudah dibuat (buat) atau dibaca (hydrate) oleh halaman pemanggilnya.
 * Null kalau tidak ada yang perlu ditampilkan.
 */
export const useUjian = (
  tes: Tes,
  set: SetTes,
  onSelesai: () => void,
  onKeluar: () => void,
) => {
  const ada = useUjianTersimpan();
  const tersimpan = ada?.set === set.id ? ada : null;
  const now = useSekarang((t) => kunciLayar(tersimpan, t));
  // Bagian yang waktunya habis langsung dianggap tertutup, juga sebelum
  // penutupannya tersimpan.
  const ujian = tersimpan && tutupYangHabis(tersimpan, now);
  const k = ujian && keadaan(ujian, now);
  const status = k?.status;
  const bagian = k && k.status !== "selesai" ? k.bagian : null;
  const modul = k && k.status !== "selesai" ? k.modul : undefined;
  const tahap = k?.status === "berjalan" ? k.tahap : undefined;
  const selesaiSebelum = ujian
    ? bagianUjian(ujian.mode, tes).filter((b) => ujian.bagian[b]?.ditutup)
    : [];

  useLayarMenyala(status === "berjalan");

  // Penutupannya disimpan, juga selama pemutar belum dibuka.
  const habis = ujian !== tersimpan;
  useEffect(() => {
    if (habis) useSimulasiStore.getState().detak();
  }, [habis]);

  // Mode per bagian, dan bagian pertama ujian penuh (Reading di iBT), langsung
  // dimulai: tombol mulainya ada di halaman set.
  // Listening dan Speaking tidak: suara dan mikrofonnya dicek dulu.
  // Modul 2 iBT juga tidak: ada layar di antara kedua modulnya.
  const langsung =
    k?.status === "siap" &&
    !modul &&
    bagian !== "listening" &&
    bagian !== "speaking" &&
    (ujian?.mode !== "penuh" || !selesaiSebelum.length);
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
    [status, bagian, modul, tahap],
  );

  if (!ujian || !k || k.status === "selesai" || langsung) return null;

  const keluar = async () => {
    if (k.status !== "berjalan" || (await tanyaKeluar(k))) onKeluar();
  };
  return {
    ujian,
    k,
    now,
    /** Bagian yang terakhir ditutup. */
    tadi: selesaiSebelum.at(-1) ?? ("listening" as const),
    keluar: () => void keluar(),
  };
};
