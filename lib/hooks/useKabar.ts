import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";

import { getKabar, putKabar } from "@/services/kabar.service";

const KEY = ["kabar"] as const;

/** The admin's newest message for this learner, until it is closed. */
export const useKabar = () => {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: KEY,
    queryFn: getKabar,
    retry: false,
  });
  const kabar = data?.data ?? null;
  const id = kabar?.id;
  // Neither is worth an error: at worst it is counted late or shows again.
  const dilihat = useCallback(() => {
    if (id) void putKabar(id, false).catch(() => {});
  }, [id]);
  const tutup = useCallback(() => {
    if (!id) return;
    qc.setQueryData(KEY, { data: null });
    void putKabar(id, true).catch(() => {});
  }, [id, qc]);
  return { kabar, memuat: isLoading, dilihat, tutup };
};
