import { useEffect, useState } from "react";

import {
  type RecorderError,
  useInsecurePage,
  useRecorderSupported,
} from "@/lib/hooks/useVoiceRecorder";

/** Izin mikrofon menurut browser; null kalau browsernya tidak memberi tahu. */
export const useIzinMikrofon = (): PermissionState | null => {
  const [izin, setIzin] = useState<PermissionState | null>(null);
  useEffect(() => {
    let status: PermissionStatus | null = null;
    let batal = false;
    const baca = () => setIzin(status!.state);
    navigator.permissions
      ?.query({ name: "microphone" as PermissionName })
      .then((s) => {
        if (batal) return;
        status = s;
        baca();
        s.addEventListener("change", baca);
      })
      .catch(() => {
        // Tidak dikenal browser ini: izinnya baru diketahui saat merekam.
      });
    return () => {
      batal = true;
      status?.removeEventListener("change", baca);
    };
  }, []);
  return izin;
};

export interface Halangan {
  judul: string;
  teks: string;
}

const GALAT: Record<RecorderError, Halangan> = {
  denied: {
    judul: "Mikrofon ditolak",
    teks: "Izinkan mikrofon untuk situs ini di pengaturan browser, lalu coba lagi.",
  },
  "no-mic": {
    judul: "Mikrofon tidak ditemukan",
    teks: "Pasang atau nyalakan mikrofonnya, lalu coba lagi.",
  },
  "no-speech": {
    judul: "Tidak ada suara yang terekam",
    teks: "Periksa mikrofonnya, lalu coba lagi.",
  },
  other: {
    judul: "Mikrofon tidak bisa dipakai",
    teks: "Tutup aplikasi lain yang sedang memakainya, lalu coba lagi.",
  },
};

/** Kenapa perangkat ini tidak bisa merekam; null kalau bisa. `galat` = dari
 * percobaan merekam terakhir. */
export const useHalangan = (galat: RecorderError | null): Halangan | null => {
  const bisa = useRecorderSupported();
  const http = useInsecurePage();
  if (bisa) return galat && GALAT[galat];
  return {
    judul: "Browser ini tidak bisa merekam",
    teks: http
      ? "Buka situs ini lewat alamat yang diawali https."
      : "Buka di Chrome atau Safari versi terbaru.",
  };
};
