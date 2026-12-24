import { useCallback, useEffect, useRef, useState } from "react";

import type { SemuaTugasAi, Tes } from "@/lib/simulasi/data";
import { keadaan, type Mode, sudahDimulai } from "@/lib/simulasi/ujian";
import { useConfirmStore } from "@/stores/useConfirmStore";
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
  window.history[cara]({ simulasi }, "");
};

const ujianAda = () => !!useSimulasiStore.getState().ujian;

/**
 * Layar yang terbuka di menu Simulasi, satu entri riwayat per layar, jadi
 * tombol kembali browser berpindah antar layar. Alamatnya tetap: setelah
 * reload menu ini selalu mulai dari halaman depan. Selama waktu ujian
 * berjalan, tombol kembali menanyakan dulu, sama seperti ✕.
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

  /** Saat menu dibuka: layar terakhir kalau kembali dari menu lain, halaman
   * depan setelah reload. */
  const pulihkan = useCallback(() => {
    const c = catatan();
    if (!c) return;
    const sah =
      c.muat === performance.timeOrigin &&
      (c.layar.nama !== "ujian" || ujianAda());
    if (sah) tampil(c.layar);
    else ganti(BERANDA);
  }, [ganti, tampil]);

  useEffect(() => {
    const alamat = window.location.pathname;
    const mundur = () => {
      // Pindah ke menu lain: bukan urusan layar ini.
      if (window.location.pathname !== alamat) return;
      useConfirmStore.getState().settle(false);
      const ke = catatan()?.layar ?? BERANDA;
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
    // Menu "Simulasi tes" diklik saat sudah di dalamnya. Alamatnya sama, jadi
    // Next tidak memberi tahu halamannya.
    const klik = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a");
      if (e.defaultPrevented && a?.pathname === alamat) tampil(BERANDA);
    };
    window.addEventListener("popstate", mundur);
    window.addEventListener("click", klik);
    return () => {
      window.removeEventListener("popstate", mundur);
      window.removeEventListener("click", klik);
    };
  }, [keluar, tampil]);

  return { layar, buka, kembali, keluar, pulihkan };
};
