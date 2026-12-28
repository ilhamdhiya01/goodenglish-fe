import { useQueries } from "@tanstack/react-query";

import type { Bantuan, Ucapan } from "@/lib/ngobrol/ngobrol.types";

/** Arti dan awalan jawaban untuk ucapan AI, hanya diambil untuk yang `perlu`.
 * Yang sudah ada disimpan, jadi satu ucapan ditanyakan satu kali. */
export const useBantuanNgobrol = (
  ucapan: Ucapan[],
  perlu: (u: Ucapan) => boolean,
  minta: (teks: string) => Promise<Bantuan>,
) => {
  const ai = ucapan.filter((u) => u.dari === "ai" && u.lengkap);
  const hasil = useQueries({
    queries: ai.map((u) => ({
      queryKey: ["ngobrol-bantuan", u.teks],
      queryFn: () => minta(u.teks),
      enabled: perlu(u),
      staleTime: Infinity,
      retry: 1,
    })),
  });
  return (id: string | undefined) => {
    const i = ai.findIndex((u) => u.id === id);
    return i < 0 ? undefined : hasil[i];
  };
};
