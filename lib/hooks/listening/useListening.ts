import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { accessErrorText } from "@/const/access.constant";
import { toast } from "@/lib/toast";
import type { ErrorResponse } from "@/lib/types/api.types";
import type { UpdateListeningBody } from "@/lib/types/listening.types";
import type { LevelId } from "@/lib/types/session.types";
import {
  deleteListening,
  getAdminListening,
  getListeningItems,
  setListeningPublished,
  updateListening,
} from "@/services/listening.service";
import { useTujuan } from "@/stores/usePlanStore";

export const listeningKeys = {
  all: ["listening"] as const,
  items: (level: string, goal: string) =>
    [...listeningKeys.all, "items", level, goal] as const,
  admin: (level?: string) =>
    [...listeningKeys.all, "admin", level ?? ""] as const,
};

/** This week's published items of a level (learners). */
export const useListeningItems = (level: LevelId, enabled = true) => {
  const goal = useTujuan();
  const { data, isLoading, isLoadingError, refetch } = useQuery({
    queryKey: listeningKeys.items(level, goal),
    queryFn: () => getListeningItems(level, goal),
    select: (r) => r.data ?? [],
    enabled,
    staleTime: 5 * 60_000,
  });
  // Fetched again and failed: what is already shown stays.
  return { items: data, isLoading, isError: isLoadingError, refetch };
};

/** Admin › Menyimak: list + edit / publish / delete. */
export const useAdminListening = (level?: LevelId) => {
  const qc = useQueryClient();
  const list = useQuery({
    queryKey: listeningKeys.admin(level),
    queryFn: () => getAdminListening({ level }),
    select: (r) => r.data ?? [],
  });
  // Learner lists too: publishing changes what they see.
  const refresh = () =>
    void qc.invalidateQueries({ queryKey: listeningKeys.all });
  const onError = (e: AxiosError<ErrorResponse>) =>
    toast.error(accessErrorText(e.message));

  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateListeningBody }) =>
      updateListening(id, body),
    onSuccess: () => {
      refresh();
      toast.success("Soal disimpan");
    },
    onError,
  });
  const publish = useMutation({
    mutationFn: ({ id, published }: { id: string; published: boolean }) =>
      setListeningPublished(id, published),
    onSuccess: (_r, v) => {
      refresh();
      toast.success(v.published ? "Soal diterbitkan" : "Soal disembunyikan");
    },
    onError,
  });
  const remove = useMutation({
    mutationFn: (id: string) => deleteListening(id),
    onSuccess: () => {
      refresh();
      toast.success("Soal dihapus");
    },
    onError,
  });

  return {
    items: list.data,
    isLoading: list.isLoading,
    isError: list.isError,
    update: update.mutateAsync,
    isSaving: update.isPending,
    setPublished: publish.mutateAsync,
    remove: remove.mutateAsync,
    busyId:
      (publish.isPending && publish.variables?.id) ||
      (remove.isPending && remove.variables) ||
      null,
  };
};
