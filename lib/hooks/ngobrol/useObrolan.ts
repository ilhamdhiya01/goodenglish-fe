import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";

import type { Keadaan, Ucapan } from "@/lib/ngobrol/ngobrol.types";
import {
  type GagalMulai,
  type HasilObrolan,
  type KendaliObrolan,
  mulaiObrolan,
} from "@/lib/ngobrol/obrolan";
import { berhenti } from "@/lib/ngobrol/tampilan";
import { useNgobrolStore } from "@/stores/useNgobrolStore";

import { TOUCH_QUERY, useMediaQuery } from "../useMediaQuery";
import { ngobrolKeys } from "./useJatahNgobrol";

type Mau = Parameters<typeof mulaiObrolan>[0];

interface Obrolan extends Mau {
  keadaan: Keadaan;
  sisaDetik: number;
  ucapan: Ucapan[];
  /** Setelah dijeda: berapa kali lagi bisa dilanjutkan. */
  sisaLanjut: number | null;
  /** Sudah diakhiri, tinggal menunggu server. */
  menutup: Pick<HasilObrolan, "detik" | "giliran"> | null;
}

/** Obrolan yang sedang berjalan; `null` = tidak ada. Berakhir sendiri kalau
 * halamannya ditinggalkan. */
export const useObrolan = ({
  maxSec,
  onSelesai,
  onGagal,
  onGagalMik,
}: {
  maxSec: number;
  onSelesai: (h: HasilObrolan) => void;
  onGagal: (g: GagalMulai) => void;
  onGagalMik: () => void;
}) => {
  const qc = useQueryClient();
  const kendali = useRef<KendaliObrolan | null>(null);
  const [obrolan, setObrolan] = useState<Obrolan | null>(null);
  const ada = obrolan !== null;
  const sentuh = useMediaQuery(TOUCH_QUERY);
  const jalan =
    obrolan !== null && !obrolan.menutup && !berhenti(obrolan.keadaan);

  const segarkanJatah = () =>
    Promise.all(
      [ngobrolKeys.jatah, ngobrolKeys.riwayat].map((queryKey) =>
        qc.invalidateQueries({ queryKey }),
      ),
    );
  const tutup = () => {
    kendali.current = null;
    setObrolan(null);
    void segarkanJatah();
  };

  const mulai = (mau: Mau) => {
    if (kendali.current) return;
    const ubah = (x: Partial<Obrolan>) =>
      setObrolan((o) => o && { ...o, ...x });
    setObrolan({
      ...mau,
      keadaan: "sambung",
      sisaDetik: maxSec,
      ucapan: [],
      sisaLanjut: null,
      menutup: null,
    });
    kendali.current = mulaiObrolan(mau, {
      keadaan: (keadaan) => ubah({ keadaan }),
      sisa: (sisaDetik) => ubah({ sisaDetik }),
      ucapan: (ucapan) => ubah({ ucapan }),
      menutup: (menutup) => ubah({ menutup }),
      selesai: (h) => {
        tutup();
        onSelesai(h);
      },
      gagal: (g) => {
        tutup();
        onGagal(g);
      },
      gagalMik: onGagalMik,
      sisaLanjut: (sisaLanjut) => ubah({ sisaLanjut }),
    });
  };
  const batal = async () => {
    const k = kendali.current;
    kendali.current = null;
    setObrolan(null);
    await k?.batal();
    void segarkanJatah();
  };

  useEffect(() => {
    if (!ada) return;
    const tanya = (e: BeforeUnloadEvent) => e.preventDefault();
    // Teks terakhirnya tidak sempat ditunggu.
    const pergi = () => {
      kendali.current?.akhiri();
      void kendali.current?.batal();
    };
    window.addEventListener("beforeunload", tanya);
    window.addEventListener("pagehide", pergi);
    return () => {
      window.removeEventListener("beforeunload", tanya);
      window.removeEventListener("pagehide", pergi);
    };
  }, [ada]);
  useEffect(() => {
    if (!jalan) return;
    useNgobrolStore.setState({ berjalan: true });
    return () => useNgobrolStore.setState({ berjalan: false });
  }, [jalan]);
  // HP mengunci layarnya sendiri kalau lama tidak disentuh, dan mikrofonnya
  // ikut mati. Kuncinya lepas tiap kali halamannya tidak terlihat.
  useEffect(() => {
    if (!jalan) return;
    let kunci: WakeLockSentinel | undefined;
    let lepas = false;
    const terjaga = async () => {
      if (document.hidden) return;
      const baru = await navigator.wakeLock
        ?.request("screen")
        .catch(() => undefined); // baterai lemah
      if (lepas) void baru?.release();
      else kunci = baru;
    };
    void terjaga();
    document.addEventListener("visibilitychange", terjaga);
    return () => {
      lepas = true;
      document.removeEventListener("visibilitychange", terjaga);
      void kunci?.release();
    };
  }, [jalan]);
  // Pindah aplikasi atau mengunci HP mematikan mikrofonnya. Di laptop pindah
  // tab tidak, jadi obrolannya jalan terus.
  useEffect(() => {
    if (!jalan || !sentuh) return;
    const sembunyi = () => document.hidden && kendali.current?.jeda();
    document.addEventListener("visibilitychange", sembunyi);
    return () => document.removeEventListener("visibilitychange", sembunyi);
  }, [jalan, sentuh]);
  useEffect(
    () => () => {
      const k = kendali.current;
      kendali.current = null;
      void k
        ?.batal()
        .then(() => qc.invalidateQueries({ queryKey: ngobrolKeys.jatah }));
    },
    [qc],
  );

  return {
    obrolan,
    mulai,
    batal,
    bola: () => kendali.current?.bola(),
    jeda: (bantu?: boolean) => kendali.current?.jeda(bantu),
    ulangi: () => kendali.current?.ulangi(),
    bantuan: async (teks: string) => {
      if (!kendali.current) throw new Error("ngobrol_ended");
      return kendali.current.bantuan(teks);
    },
    lanjut: () => kendali.current?.lanjut(),
    akhiri: () => kendali.current?.akhiri(),
  };
};
