import { useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useCallback } from "react";

import {
  flushProgress,
  refreshProgress,
} from "@/lib/helpers/progress-sync.helper";
import { today } from "@/lib/helpers/storage.helper";
import { authKeys } from "@/lib/hooks/auth/queryKeys";
import { listeningKeys } from "@/lib/hooks/listening/useListening";
import { readingKeys } from "@/lib/hooks/reading/useReading";
import { muatLaporan } from "@/lib/rencana/laporan-sync";
import { getSession } from "@/services/auth.service";
import { useAccessStore } from "@/stores/useAccessStore";
import { useSharedWordsStore } from "@/stores/useSharedWordsStore";

/**
 * What the learner sees, fetched again without reloading the app: the token
 * (a package the admin just turned on), progress from another device, and
 * today's text and audio. Rejects when the server can't be reached; what is
 * on screen then stays.
 */
export const useRefreshApp = () => {
  const qc = useQueryClient();
  return useCallback(async () => {
    // React Query waits for the connection instead of failing.
    if (!navigator.onLine) throw new Error("offline");
    // This device's own changes first.
    await flushProgress();
    let session;
    try {
      session = await getSession();
    } catch (e) {
      if (!isAxiosError(e) || e.response?.status !== 401) throw e;
      // Signed out: AppShell sees it and opens the token screen.
      return qc.invalidateQueries({ queryKey: authKeys.session() });
    }
    qc.setQueryData(authKeys.session(), session);
    useAccessStore.getState().setSession(session.data);
    // AppShell opens the package screen.
    if (session.data.trial?.ended) return;
    await Promise.all([
      refreshProgress(),
      muatLaporan(today()),
      useSharedWordsStore.getState().refresh(session.data.levels),
      // Not all of "reading": looked-up words would ask the AI again.
      ...[
        [...readingKeys.all, "texts"],
        [...listeningKeys.all, "items"],
      ].map((queryKey) =>
        qc.invalidateQueries({ queryKey }, { throwOnError: true }),
      ),
    ]);
  }, [qc]);
};
