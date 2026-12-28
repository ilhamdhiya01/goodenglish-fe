import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";

import type { Keadaan, Ucapan } from "@/lib/ngobrol/ngobrol.types";
import {
  type GagalMulai,
  type HasilObrolan,
  type KendaliObrolan,
  mulaiObrolan,
} from "@/lib/ngobrol/obrolan";

import { ngobrolKeys } from "./useJatahNgobrol";

type Mau = Parameters<typeof mulaiObrolan>[0];

interface Obrolan extends Mau {
  keadaan: Keadaan;
  sisaDetik: number;
  ucapan: Ucapan[];
}

/** Obrolan yang sedang berjalan; `null` = tidak ada. Berakhir sendiri kalau
 * halamannya ditinggalkan. */
export const useObrolan = ({
  maxSec,
  onSelesai,
  onGagal,
}: {
  maxSec: number;
  onSelesai: (h: HasilObrolan) => void;
  onGagal: (g: GagalMulai) => void;
}) => {
  const qc = useQueryClient();
  const kendali = useRef<KendaliObrolan | null>(null);
  const [obrolan, setObrolan] = useState<Obrolan | null>(null);
  const ada = obrolan !== null;

  const segarkanJatah = () =>
    qc.invalidateQueries({ queryKey: ngobrolKeys.jatah });
  const tutup = () => {
    kendali.current = null;
    setObrolan(null);
    void segarkanJatah();
  };

  const mulai = (mau: Mau) => {
    if (kendali.current) return;
    const ubah = (x: Partial<Obrolan>) =>
      setObrolan((o) => o && { ...o, ...x });
    setObrolan({ ...mau, keadaan: "sambung", sisaDetik: maxSec, ucapan: [] });
    kendali.current = mulaiObrolan(mau, {
      keadaan: (keadaan) => ubah({ keadaan }),
      sisa: (sisaDetik) => ubah({ sisaDetik }),
      ucapan: (ucapan) => ubah({ ucapan }),
      selesai: (h) => {
        tutup();
        onSelesai(h);
      },
      gagal: (g) => {
        tutup();
        onGagal(g);
      },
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
    const pergi = () => kendali.current?.akhiri();
    window.addEventListener("beforeunload", tanya);
    window.addEventListener("pagehide", pergi);
    return () => {
      window.removeEventListener("beforeunload", tanya);
      window.removeEventListener("pagehide", pergi);
    };
  }, [ada]);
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
    akhiri: () => kendali.current?.akhiri(),
  };
};
