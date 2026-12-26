import { useEffect } from "react";

import type {
  HasilSimulasi,
  NilaiTugas,
  SemuaTugasAi,
} from "@/lib/simulasi/data";
import type { SetIbt } from "@/lib/simulasi/ibt.types";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import { tugasHasil } from "@/lib/simulasi/penilaian";
import { useHasilSimulasiStore } from "@/stores/useHasilSimulasiStore";
import {
  kunciTugas,
  type Penilai,
  type StatusTugas,
  usePenilaianStore,
} from "@/stores/usePenilaianStore";

/** Satu tugas di satu hasil; `tugas` menentukan bentuk `nilai`-nya. */
export type TugasDinilai<T extends SemuaTugasAi = SemuaTugasAi> = {
  [K in T]: {
    tugas: K;
    nilai?: NilaiTugas[K];
    /** Kosong sebelum dimulai dan setelah dinilai. */
    status?: StatusTugas;
    cobaLagi: () => void;
  };
}[T];

/**
 * Penilaian AI satu hasil. Tugas yang belum dinilai langsung dikirim; yang
 * gagal menunggu `cobaLagi`, atau dikirim lagi saat aplikasi dibuka ulang.
 * Tanpa `ai` tidak ada yang dikirim; nilai yang sudah ada tetap tampil.
 */
export const usePenilaian = (
  owner: string,
  set: SetIelts | SetIbt | null,
  h: HasilSimulasi | null,
  penilai?: Penilai,
  ai = true,
): TugasDinilai[] => {
  const nilaiAi = useHasilSimulasiStore((s) => h && s.nilaiAi[h.id]);
  const status = usePenilaianStore((s) => s.status);
  const siap = set && h && set.id === h.set;

  useEffect(() => {
    if (!siap || !ai) return;
    const { status: kini, nilai } = usePenilaianStore.getState();
    for (const t of tugasHasil(h))
      if (!kini[kunciTugas(h.id, t)]) void nilai(owner, set, h, t, penilai);
  }, [siap, ai, owner, set, h, penilai]);

  if (!h) return [];
  return tugasHasil(h).map(
    (tugas) =>
      ({
        tugas,
        nilai: nilaiAi?.[tugas],
        status: ai
          ? status[kunciTugas(h.id, tugas)]
          : nilaiAi?.[tugas]
            ? undefined
            : { jenis: "tanpa-ai" },
        cobaLagi: () => {
          if (siap)
            void usePenilaianStore
              .getState()
              .nilai(owner, set, h, tugas, penilai);
        },
        // Satu kunci untuk keduanya, jadi pasangannya selalu cocok.
      }) as TugasDinilai,
  );
};
