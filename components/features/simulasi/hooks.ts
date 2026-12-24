import {
  type RefObject,
  useCallback,
  useEffect,
  useEffectEvent,
  useReducer,
  useState,
} from "react";

import type { IsiSet, SetTerdaftar } from "@/lib/simulasi/daftar-set";
import type { LamaAudio, SetItp } from "@/lib/simulasi/simulasi.types";
import type { Ujian } from "@/lib/simulasi/ujian";
import {
  alamatAudio,
  kemajuanUnduh,
  unduhAudio,
} from "@/lib/simulasi/unduh-audio";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import { perlihatkan } from "./gulir";

/**
 * Waktu sekarang, cukup sering untuk hitungan detik di layar. Dengan `kunci`,
 * waktunya (dan layarnya) hanya berganti kalau hasil `kunci` berganti.
 */
export const useSekarang = (
  kunci: (now: number) => unknown = (now) => now,
): number => {
  const [now, setNow] = useState(() => Date.now());
  const baca = useEffectEvent(() => {
    const baru = Date.now();
    if (kunci(baru) !== kunci(now)) setNow(baru);
  });
  useEffect(() => {
    const detik = () => baca();
    const id = setInterval(detik, 250);
    document.addEventListener("visibilitychange", detik);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", detik);
    };
  }, []);
  return now;
};

const tanpaTerlihat = (u: Ujian | null) =>
  JSON.stringify(u, (k, v) => (k === "terlihat" ? undefined : v));

let terakhir: Ujian | null = null;
const pilihUjian = ({ ujian }: { ujian: Ujian | null }) => {
  if (ujian !== terakhir && tanpaTerlihat(ujian) !== tanpaTerlihat(terakhir))
    terakhir = ujian;
  return terakhir;
};

/**
 * Ujian di useSimulasiStore. `terlihat`-nya bisa ketinggalan: useDetak
 * mencatatnya tiap detik, dan itu saja tidak menggambar ulang layar.
 */
export const useUjianTersimpan = () => useSimulasiStore(pilihUjian);

/** Mencatat bahwa layar ujian masih terbuka. */
export const useDetak = (aktif: boolean) => {
  const detak = useSimulasiStore((s) => s.detak);
  useEffect(() => {
    if (!aktif) return;
    const id = setInterval(detak, 1000);
    return () => clearInterval(id);
  }, [aktif, detak]);
};

/** Layar tidak mati sendiri selama ujian, kalau browsernya mendukung. */
export const useLayarMenyala = (aktif: boolean) => {
  useEffect(() => {
    if (!aktif || !("wakeLock" in navigator)) return;
    let kunci: WakeLockSentinel | null = null;
    let batal = false;
    // Browser melepasnya saat tab disembunyikan, jadi diminta lagi saat kembali.
    const minta = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const baru = await navigator.wakeLock.request("screen");
        if (batal) void baru.release();
        else kunci = baru;
      } catch {
        // Ditolak, misalnya mode hemat baterai: ujian tetap jalan.
      }
    };
    void minta();
    document.addEventListener("visibilitychange", minta);
    return () => {
      batal = true;
      document.removeEventListener("visibilitychange", minta);
      void kunci?.release();
    };
  }, [aktif]);
};

/**
 * Bagian layar yang masih terlihat di atas papan ketik HP; null kalau tidak
 * terbuka. Browser HP tidak mengecilkan halaman saat papan ketik muncul, jadi
 * layar ujian harus mengecil sendiri. Kolom yang aktif digeser supaya terlihat.
 */
export const usePapanKetik = (aktif: boolean) => {
  const [papan, setPapan] = useState<{ atas: number; tinggi: number } | null>(
    null,
  );
  useEffect(() => {
    const vv = window.visualViewport;
    if (!aktif || !vv) return;
    const baca = () => {
      const terbuka =
        !!document.activeElement?.matches("input, textarea") &&
        // Layar yang diperbesar dengan jari juga mengecilkan bagian ini.
        vv.scale <= 1.01 &&
        window.innerHeight - vv.height > 120;
      setPapan((lama) => {
        if (!terbuka) return null;
        const baru = { atas: vv.offsetTop, tinggi: vv.height };
        return lama?.atas === baru.atas && lama.tinggi === baru.tinggi
          ? lama
          : baru;
      });
    };
    vv.addEventListener("resize", baca);
    vv.addEventListener("scroll", baca);
    // Papan ketik yang sudah terbuka tidak selalu mengirim resize.
    document.addEventListener("focusin", baca);
    return () => {
      vv.removeEventListener("resize", baca);
      vv.removeEventListener("scroll", baca);
      document.removeEventListener("focusin", baca);
    };
  }, [aktif]);

  const tinggi = papan?.tinggi;
  useEffect(() => {
    const el = document.activeElement;
    if (tinggi && el instanceof HTMLElement) perlihatkan(el);
  }, [tinggi]);
  return papan;
};

const buatSimpanan = () => {
  const isi = new Map<string, Blob>();
  const url = new Map<string, string>();
  return {
    isi,
    alamat: (set: string, berkas: string) => {
      const blob = isi.get(berkas);
      if (!blob) return alamatAudio(set, berkas);
      const ada = url.get(berkas) ?? URL.createObjectURL(blob);
      url.set(berkas, ada);
      return ada;
    },
    lepas: () => {
      url.forEach((u) => URL.revokeObjectURL(u));
      url.clear();
    },
  };
};

export interface Unduhan {
  status: "unduh" | "gagal" | "siap";
  masuk: number;
  total: number | null;
  pct: number;
  cobaLagi: () => void;
  /** Alamat untuk pemutar; dari server selama belum terunduh. */
  alamat: (berkas: string) => string;
}

/**
 * Mengunduh audio sampai lengkap. `lanjutan` = ujiannya sudah berjalan, jadi
 * salinan di browser dipakai tanpa bertanya ke server supaya cepat.
 */
export const useUnduhAudio = (
  set: string,
  berkas: string[],
  lama: LamaAudio,
  lanjutan: boolean,
): Unduhan => {
  const [simpanan] = useState(buatSimpanan);
  const [coba, setCoba] = useState(0);
  const [gagal, setGagal] = useState(-1);
  const [, maju] = useReducer((n: number) => n + 1, 0);

  useEffect(() => {
    const c = new AbortController();
    unduhAudio(set, berkas, simpanan.isi, {
      sinyal: c.signal,
      cache: lanjutan ? "force-cache" : "default",
      maju,
    }).catch(() => {
      if (!c.signal.aborted) setGagal(coba);
    });
    return () => c.abort();
  }, [set, berkas, simpanan, lanjutan, coba]);
  useEffect(() => () => simpanan.lepas(), [simpanan]);

  const alamat = useCallback(
    (b: string) => simpanan.alamat(set, b),
    [simpanan, set],
  );
  const k = kemajuanUnduh(berkas, simpanan.isi, lama);
  return {
    ...k,
    status: berkas.every((b) => simpanan.isi.has(b))
      ? "siap"
      : gagal === coba
        ? "gagal"
        : "unduh",
    cobaLagi: () => setCoba((n) => n + 1),
    alamat,
  };
};

/** Isi satu set, dimuat saat `s` diisi. */
export const useIsiSet = <S = SetItp>(s: SetTerdaftar<S> | undefined) => {
  const [hasil, setHasil] = useState<{ id: string; isi: IsiSet<S> | null }>();
  const [coba, setCoba] = useState(0);
  useEffect(() => {
    if (!s) return;
    let batal = false;
    const terima = (isi: IsiSet<S> | null) => {
      if (!batal) setHasil({ id: s.id, isi });
    };
    s.muat().then(terima, () => terima(null));
    return () => {
      batal = true;
    };
  }, [s, coba]);
  const ini = s && hasil?.id === s.id ? hasil : null;
  return {
    isi: ini?.isi ?? null,
    gagal: !!ini && !ini.isi,
    cobaLagi: () => {
      setHasil(undefined);
      setCoba((n) => n + 1);
    },
  };
};

/** Halaman di belakang layar ujian tidak bisa dicapai dengan Tab atau pembaca
 * layar. Dialog, lembar, dan toast ada di luar halaman, jadi tetap bisa. */
export const useLatarMati = (
  halaman: RefObject<HTMLElement | null>,
  aktif: boolean,
) => {
  useEffect(() => {
    let el: HTMLElement | null = aktif ? halaman.current : null;
    while (el?.parentElement && el.parentElement !== document.body)
      el = el.parentElement;
    el?.setAttribute("inert", "");
    return () => el?.removeAttribute("inert");
  }, [halaman, aktif]);
};
