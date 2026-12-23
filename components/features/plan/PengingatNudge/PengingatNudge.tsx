"use client";

import React from "react";
import { LuBell } from "react-icons/lu";

import Button from "@/components/ui/button";
import { usePengingat } from "@/lib/hooks/usePengingat";
import { JAM_BAWAAN, jamLabel, tawarDue } from "@/lib/pengingat/pengingat";
import { toast } from "@/lib/toast";
import { usePengingatStore } from "@/stores/usePengingatStore";

import { Balon, Ikon, Isi } from "../Sapaan";

/** Rencana's "Pengingat belajar" offer, from the first visit: while it can
 * be turned on here and isn't. "Nanti saja" puts it off a week. */
export const usePengingatNudge = (T: number) => {
  const { status, jam, busy, pilih } = usePengingat();
  const saved = usePengingatStore((s) => s.saved);
  const simpan = usePengingatStore((s) => s.simpan);
  if (status !== "ready" || jam !== null || !tawarDue(saved, T)) return null;
  const nanti = () => simpan({ ...saved, nanti: T });
  const ya = async () => {
    if (await pilih(JAM_BAWAAN))
      toast.success(`Pengingat nyala, setiap hari ${jamLabel(JAM_BAWAAN)}`, {
        description: "Jamnya bisa diganti di Pengingat belajar.",
      });
  };
  return { busy, nanti, ya };
};

// The offer as Gegi's bubble, in place of today's greeting: the same first
// line, then the question. The browser asks for its permission only after
// "Ingatkan aku": Safari and Firefox ignore a request without a tap, and a
// refusal there can't be asked again.
const PengingatNudge = ({
  judul,
  nudge: { busy, nanti, ya },
}: {
  judul: string;
  nudge: NonNullable<ReturnType<typeof usePengingatNudge>>;
}) => (
  <Balon
    role="region"
    aria-label="Nyalakan pengingat"
    className="flex-col gap-3 pr-4"
  >
    <div className="flex items-start gap-3">
      <Ikon>
        <LuBell size={20} />
      </Ikon>
      <Isi
        judul={judul}
        teks={`Mau Gegi ingatkan jam ${jamLabel(JAM_BAWAAN)} kalau hari itu kamu belum sempat belajar?`}
      />
    </div>
    <div className="flex gap-2">
      <Button className="min-h-11 flex-1" disabled={busy} onClick={nanti}>
        Nanti saja
      </Button>
      <Button
        variant="accent"
        className="min-h-11 flex-1"
        disabled={busy}
        onClick={() => void ya()}
      >
        Ingatkan aku
      </Button>
    </div>
  </Balon>
);

export default PengingatNudge;
