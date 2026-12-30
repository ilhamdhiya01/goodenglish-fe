import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

import type {
  KoreksiNgobrol,
  Obrolan,
  RiwayatNgobrol,
} from "@/lib/ngobrol/ngobrol.types";
import { toast } from "@/lib/toast";
import type { ApiResponse } from "@/lib/types/api.types";
import type { MistakeInput } from "@/lib/types/mistake.types";
import type { LevelId } from "@/lib/types/session.types";
import {
  ambilKoreksiNgobrol,
  getRiwayatNgobrol,
  hapusNgobrol,
} from "@/services/ngobrol.service";
import { useMistakeStore } from "@/stores/useMistakeStore";

import { ngobrolKeys } from "./useJatahNgobrol";

export const keKesalahan = (
  k: KoreksiNgobrol,
  id: string,
  level: LevelId,
): MistakeInput => ({
  source: "Ngobrol Live",
  wrong: k.original,
  correct: k.corrected,
  explanation_id: k.explanation,
  category: k.category,
  rule: k.rule,
  level,
  refId: id,
});

const obrolanDari = (r: RiwayatNgobrol): Obrolan => ({
  id: r.id,
  topik: r.topic,
  level: r.level,
  mulai: r.startedAt,
  detik: r.usedSec,
  giliran: r.turns,
  koreksi: r.corrections,
});

/** Obrolan yang sudah selesai, terbaru dulu. Koreksi yang belum tersimpan
 * masuk Buku kesalahanku di sini, juga kalau catatannya jadi setelah
 * halamannya ditutup. */
export const useRiwayatNgobrol = () => {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ngobrolKeys.riwayat,
    queryFn: getRiwayatNgobrol,
  });
  useEffect(() => {
    for (const r of data?.data ?? [])
      if (r.fresh)
        ambilKoreksiNgobrol(r.id).then(
          ({ data: koreksi }) =>
            useMistakeStore
              .getState()
              .addMany(koreksi.map((k) => keKesalahan(k, r.id, r.level))),
          () => {}, // dicoba lagi saat riwayatnya diambil berikutnya
        );
  }, [data]);

  const hapus = async (id: string) => {
    try {
      await hapusNgobrol(id);
    } catch {
      return void toast.error("Belum terhapus. Coba lagi, ya.");
    }
    qc.setQueryData<ApiResponse<RiwayatNgobrol[]>>(
      ngobrolKeys.riwayat,
      (r) => r && { ...r, data: r.data.filter((o) => o.id !== id) },
    );
    qc.removeQueries({ queryKey: ngobrolKeys.catatan(id) });
  };
  return { riwayat: data?.data.map(obrolanDari) ?? [], hapus };
};
