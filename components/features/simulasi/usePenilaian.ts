import { useEffect } from "react";

import type {
  HasilSimulasi,
  NilaiTugas,
  SemuaTugasAi,
  TugasAi,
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

/** Bawaannya tugas IELTS. */
export interface TugasDinilai<T extends SemuaTugasAi = TugasAi> {
  tugas: T;
  nilai?: NilaiTugas[T];
  /** Kosong sebelum dimulai dan setelah dinilai. */
  status?: StatusTugas;
  cobaLagi: () => void;
}

/**
 * Penilaian AI satu hasil. Tugas yang belum dinilai langsung dikirim; yang
 * gagal menunggu `cobaLagi`, atau dikirim lagi saat aplikasi dibuka ulang.
 */
export const usePenilaian = (
  owner: string,
  set: SetIelts | SetIbt | null,
  h: HasilSimulasi | null,
  penilai?: Penilai,
): TugasDinilai<SemuaTugasAi>[] => {
  const nilaiAi = useHasilSimulasiStore((s) => h && s.nilaiAi[h.id]);
  const status = usePenilaianStore((s) => s.status);
  const siap = set && h && set.id === h.set;

  useEffect(() => {
    if (!siap) return;
    const { status: kini, nilai } = usePenilaianStore.getState();
    for (const t of tugasHasil(h))
      if (!kini[kunciTugas(h.id, t)]) void nilai(owner, set, h, t, penilai);
  }, [siap, owner, set, h, penilai]);

  if (!h) return [];
  return tugasHasil(h).map((tugas) => ({
    tugas,
    nilai: nilaiAi?.[tugas],
    status: status[kunciTugas(h.id, tugas)],
    cobaLagi: () => {
      if (siap)
        void usePenilaianStore.getState().nilai(owner, set, h, tugas, penilai);
    },
  }));
};
