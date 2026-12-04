"use client";

import Link from "next/link";
import React from "react";

import MenuRow from "@/components/shared/patterns/menu-row";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { ROUTES } from "@/routes";
import { useRoleplayStore } from "@/stores/useRoleplayStore";

import { RoleplayHistoryRow } from "../RoleplayHistory/RoleplayHistory";

// "Riwayat main peran" on the Skenario page: the 3 latest sessions.
const RoleplayRecent = () => {
  const history = useRoleplayStore((s) => s.history);
  const phone = useMediaQuery("(width < 43.75rem)");
  // Phone (mock HP): rows under a label, "Lihat semua" as the last row.
  if (phone)
    return (
      <div className="flex flex-col">
        <SectionLabel>Riwayat main peran</SectionLabel>
        {history.length === 0 ? (
          <span className="pt-1 text-sm leading-5 text-ink-2">
            Belum ada sesi. Tekan &quot;Main peran&quot; di skenario mana pun
            untuk mulai.
          </span>
        ) : (
          <>
            <ul className="m-0 flex list-none flex-col p-0">
              {history.slice(0, 3).map((r) => (
                <li key={r.id} className="border-b-2 border-line flat:border-b">
                  <RoleplayHistoryRow r={r} />
                </li>
              ))}
            </ul>
            <MenuRow
              title={`Lihat semua (${history.length})`}
              href={ROUTES.ROLEPLAY_HISTORY}
            />
          </>
        )}
      </div>
    );
  return (
    <Card className="gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SectionLabel tone="green">Riwayat main peran</SectionLabel>
        {history.length > 0 && (
          <Link
            href={ROUTES.ROLEPLAY_HISTORY}
            className="inline-flex min-h-11 items-center rounded-md text-[13px] font-semibold text-accent-edge focus-ring"
          >
            Lihat semua ({history.length})
          </Link>
        )}
      </div>
      {history.length === 0 ? (
        <span className="text-[14px] font-medium text-ink-2">
          Belum ada sesi. Tekan &quot;Main peran&quot; di skenario mana pun
          untuk mulai.
        </span>
      ) : (
        <ul className="m-0 flex list-none flex-col p-0">
          {history.slice(0, 3).map((r) => (
            <li key={r.id}>
              <RoleplayHistoryRow r={r} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
};

export default RoleplayRecent;
