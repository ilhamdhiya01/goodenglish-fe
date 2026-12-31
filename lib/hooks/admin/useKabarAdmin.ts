import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { accessErrorText } from "@/const/access.constant";
import { toast } from "@/lib/toast";
import type { ErrorResponse } from "@/lib/types/api.types";
import {
  deleteKabar,
  getKabarAdmin,
  postKabar,
} from "@/services/kabar.service";

const KEY = ["admin-kabar"] as const;

/** Admin › Kelola › Kirim pesan. */
export const useKabarAdmin = () => {
  const qc = useQueryClient();
  const list = useQuery({
    queryKey: KEY,
    queryFn: getKabarAdmin,
    select: (r) => r.data,
  });
  const after = (text: string) => ({
    onSuccess: () => void toast.success(text),
    onError: (e: AxiosError<ErrorResponse>) =>
      void toast.error(accessErrorText(e.message)),
    onSettled: () => void qc.invalidateQueries({ queryKey: KEY }),
  });
  const kirim = useMutation({
    mutationFn: postKabar,
    ...after("Pesan terkirim"),
  });
  const hapus = useMutation({
    mutationFn: deleteKabar,
    ...after("Balon dihapus"),
  });
  return {
    data: list.data,
    isLoading: list.isLoading,
    isError: list.isError,
    kirim: kirim.mutateAsync,
    mengirim: kirim.isPending,
    hapus: hapus.mutate,
    menghapus: hapus.isPending,
  };
};
