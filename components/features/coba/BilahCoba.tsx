"use client";

import classNames from "classnames";
import Link from "next/link";
import React from "react";

import { sisaHari } from "@/lib/helpers/trial.helper";
import { ROUTES } from "@/routes";
import { useAccessStore } from "@/stores/useAccessStore";

// Baris di atas Rencana selama coba gratis: sisa harinya dan jalan ke paket.
const BilahCoba = () => {
  const session = useAccessStore((s) => s.session);
  if (!session?.trial || !session.expiresAt) return null;
  const sisa = sisaHari(session.expiresAt);
  const terakhir = sisa <= 1;

  return (
    <div
      className={classNames(
        "flex items-center justify-between gap-3 border-b px-5 py-2.5 text-[13.5px] leading-5 md:px-8",
        terakhir
          ? "border-warn/30 bg-warn-bg text-warn"
          : "border-accent-line bg-accent-tint text-ink",
      )}
    >
      <span>
        {terakhir ? (
          <>
            <b className="font-extrabold">Hari terakhir</b> coba gratis
          </>
        ) : (
          <>
            <b className="font-extrabold">Coba gratis</b>, sisa {sisa} hari
          </>
        )}
      </span>
      <Link
        href={ROUTES.COBA}
        className={classNames(
          "hit-44 rounded-sm font-bold underline decoration-2 underline-offset-[3px] focus-ring",
          terakhir ? "text-warn" : "text-accent-edge",
        )}
      >
        Lihat paket
      </Link>
    </div>
  );
};

export default BilahCoba;
