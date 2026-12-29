import { useCallback, useEffect, useRef, useState } from "react";

import { isActivePath } from "@/const/nav.constant";
import type { SemuaTugasAi, Tes } from "@/lib/simulasi/data";
import { tujuanAktif } from "@/lib/simulasi/hasil";
import { INFO_TES, SEMUA_TES } from "@/lib/simulasi/tes";
import { keadaan, type Mode, sudahDimulai } from "@/lib/simulasi/ujian";
import { ROUTES } from "@/routes";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { useHasilSimulasiStore } from "@/stores/useHasilSimulasiStore";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import { tanyaKeluar } from "./tanya";

export type LayarBuka =
  | { nama: "beranda" }
  | { nama: "tujuan"; tes: Tes; dari: "beranda" | "set" }
  | { nama: "set"; tes: Tes; awal?: { set: string; mode: Mode } }
  | { nama: "ujian" }
  | { nama: "hasil" | "bahas"; id: string; dari: "beranda" | "set" }
  /** Catatan AI (IELTS dan iBT), terbuka di `tugas`. */
  | {
      nama: "nilai";
      id: string;
      dari: "beranda" | "set";
      tugas: SemuaTugasAi;
    };

export const BERANDA: LayarBuka = { nama: "beranda" };

/** Halaman satu tes: pilih set, atau tujuannya dulu kalau belum ada. */
export const layarTes = (tes: Tes): LayarBuka =>
  tujuanAktif(
    useHasilSimulasiStore.getState().tujuan[tes],
    INFO_TES[tes].tujuan,
  )
    ? { nama: "set", tes }
    : { nama: "tujuan", tes, dari: "beranda" };

const alamatTes = (tes: Tes) => ROUTES.simulasiTes(INFO_TES[tes].alamat);

const diMenu = (alamat: string) => isActivePath(alamat, ROUTES.SIMULASI);

/** Layar untuk alamat yang dibuka tanpa riwayat. */
const layarDari = (alamat: string): LayarBuka => {
  const tes = SEMUA_TES.find((t) => alamatTes(t) === alamat);
  return tes ? layarTes(tes) : BERANDA;
};

/** Ujian memakai alamat halaman depan, supaya tidak bisa dibuka lewat tautan.
 * Di luar menu yang asli (/dev/simulasi) alamatnya tidak diganti. */
const alamatLayar = (l: LayarBuka): string | undefined => {
  if (!diMenu(window.location.pathname)) return undefined;
  const tes =
    "tes" in l
      ? l.tes
      : "id" in l &&
        useHasilSimulasiStore.getState().hasil.find((h) => h.id === l.id)?.tes;
  return tes ? alamatTes(tes) : ROUTES.SIMULASI;
};

/** Yang disimpan di riwayat browser untuk tiap layar. */
interface Catatan {
  layar: LayarBuka;
  /** Layar di riwayat tepat sebelumnya. */
  dari: LayarBuka["nama"] | null;
  /** Kapan halamannya dimuat, untuk mengenali reload. */
  muat: number;
}

const catatan = (): Catatan | undefined => window.history.state?.simulasi;

const tulis = (
  cara: "pushState" | "replaceState",
  layar: LayarBuka,
  dari: Catatan["dari"],
) => {
  const simulasi: Catatan = { layar, dari, muat: performance.timeOrigin };
  window.history[cara]({ simulasi }, "", alamatLayar(layar));
};

const ujianAda = () => !!useSimulasiStore.getState().ujian;

/** Ujian atau hasil di layar ini masih tersimpan. */
const masihAda = (l: LayarBuka) =>
  l.nama === "ujian"
    ? ujianAda()
    : !("id" in l) ||
      useHasilSimulasiStore.getState().hasil.some((h) => h.id === l.id);

/**
 * Layar yang terbuka di menu Simulasi, satu entri riwayat per layar, jadi
 * tombol kembali browser berpindah antar layar. Tiap tes punya alamat, dan
 * reload di sana membuka layar yang sama; ujian dan halaman depan mulai lagi
 * dari halaman depan. Selama waktu ujian berjalan, tombol kembali menanyakan
 * dulu, sama seperti ✕.
 */
export const useLayar = () => {
  const [layar, setLayar] = useState<LayarBuka>(BERANDA);
  const kini = useRef<LayarBuka>(BERANDA);
  const tampil = useCallback((l: LayarBuka) => {
    kini.current = l;
    setLayar(l);
  }, []);

  /** Mengganti layar ini, tanpa entri baru. */
  const ganti = useCallback(
    (l: LayarBuka) => {
      tulis("replaceState", l, catatan()?.dari ?? null);
      tampil(l);
    },
    [tampil],
  );

  const buka = useCallback(
    (l: LayarBuka) => {
      // Ujian yang sudah selesai tidak bisa dibuka lagi lewat tombol kembali.
      if (kini.current.nama === "ujian") return ganti(l);
      tulis("pushState", l, kini.current.nama);
      tampil(l);
    },
    [ganti, tampil],
  );

  /** Kembali ke layar sebelumnya; riwayatnya ikut mundur kalau bisa. */
  const kembali = useCallback(
    (l: LayarBuka) => {
      if (catatan()?.dari !== l.nama) return ganti(l);
      tampil(l);
      window.history.back();
    },
    [ganti, tampil],
  );

  /** Ke halaman depan. Ujian yang belum dimulai tidak perlu dilanjutkan. */
  const keluar = useCallback(() => {
    const { ujian, hapus } = useSimulasiStore.getState();
    if (ujian && !sudahDimulai(ujian)) hapus();
    kembali(BERANDA);
  }, [kembali]);

  /** Ujiannya selesai atau dibuang di perangkat lain. */
  const tutupUjian = useCallback(() => {
    if (kini.current.nama === "ujian" && !ujianAda()) kembali(BERANDA);
  }, [kembali]);

  /** Saat menu dibuka: layar terakhir kalau kembali dari menu lain atau setelah
   * reload di halaman satu tes, selain itu layar milik alamatnya. */
  const pulihkan = useCallback(() => {
    const c = catatan();
    const l = layarDari(window.location.pathname);
    const sah = c?.muat === performance.timeOrigin || l !== BERANDA;
    if (c && sah && masihAda(c.layar)) tampil(c.layar);
    else if (c || l !== BERANDA) ganti(l);
  }, [ganti, tampil]);

  useEffect(() => {
    const awal = window.location.pathname;
    const diSini = (alamat: string) =>
      alamat === awal || (diMenu(awal) && diMenu(alamat));
    const mundur = () => {
      const alamat = window.location.pathname;
      // Pindah ke menu lain: bukan urusan layar ini.
      if (!diSini(alamat)) return;
      useConfirmStore.getState().settle(false);
      const ke = catatan()?.layar ?? layarDari(alamat);
      const { ujian, hapus } = useSimulasiStore.getState();
      if (kini.current.nama === "ujian" && ujian) {
        const k = keadaan(ujian, Date.now());
        if (k.status === "berjalan") {
          tulis("pushState", kini.current, ke.nama);
          void tanyaKeluar(k).then((ya) => {
            if (ya) keluar();
          });
          return;
        }
        if (!sudahDimulai(ujian)) hapus();
      }
      tampil(ke.nama === "ujian" && !ujianAda() ? BERANDA : ke);
    };
    // Menu atau tab "Simulasi tes" diklik saat sudah di dalamnya. Layout-nya
    // tetap terpasang, jadi Next tidak memberi tahu layar ini.
    const klik = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a");
      if (e.defaultPrevented && a && diSini(a.pathname))
        tampil(layarDari(a.pathname));
    };
    window.addEventListener("popstate", mundur);
    window.addEventListener("click", klik);
    return () => {
      window.removeEventListener("popstate", mundur);
      window.removeEventListener("click", klik);
    };
  }, [keluar, tampil]);

  return { layar, buka, kembali, keluar, pulihkan, tutupUjian };
};
