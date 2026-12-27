import React from "react";

import Gegi from "@/components/brand/Gegi";
import ConnectionError from "@/components/shared/connection-error";
import { useJagaHalaman } from "@/lib/hooks/auth/useJagaHalaman";
import type { SessionData } from "@/lib/types/session.types";

/** Sesi untuk halaman /coba. `layar` tampil selama `session` kosong: belum
 * dimuat, atau sedang dialihkan. */
export const useSesiCoba = (): {
  session: SessionData | null;
  layar: React.ReactNode;
} => {
  const { session, isError, isUnauthorized, isFetching, refetch, dialihkan } =
    useJagaHalaman();

  return {
    session: session && !dialihkan ? session : null,
    layar:
      isError && !isUnauthorized ? (
        <ConnectionError
          onRetry={() => void refetch()}
          isRetrying={isFetching}
        />
      ) : (
        <div className="flex min-h-dvh flex-col items-center justify-center gap-3 text-[13px] font-semibold text-ink-2">
          <Gegi mood="belajar" size={96} />
          Memuat…
        </div>
      ),
  };
};
