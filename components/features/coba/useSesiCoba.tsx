import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

import Gegi from "@/components/brand/Gegi";
import ConnectionError from "@/components/shared/connection-error";
import { useSession } from "@/lib/hooks/auth/useSession";
import type { SessionData } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";

/** Sesi untuk halaman /coba. Yang belum masuk dibawa ke /access, dan yang tidak
 * sedang coba gratis ke Rencana. `layar` tampil selama `session` kosong. */
export const useSesiCoba = (): {
  session: SessionData | null;
  layar: React.ReactNode;
  refetch: ReturnType<typeof useSession>["refetch"];
} => {
  const router = useRouter();
  const { session, isError, isUnauthorized, isFetching, refetch } =
    useSession();
  const tujuan = isUnauthorized
    ? ROUTES.ACCESS
    : session && !session.trial
      ? ROUTES.PLAN
      : null;

  useEffect(() => {
    if (tujuan) router.replace(tujuan);
  }, [tujuan, router]);

  return {
    session: session?.trial ? session : null,
    refetch,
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
