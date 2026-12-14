"use client";

import React, { useState } from "react";

import Button from "@/components/ui/button";
import { tujuanLabel } from "@/const/tujuan.constant";
import { usePlanStore, useTujuan } from "@/stores/usePlanStore";

import TujuanPilihan from "../TujuanPilihan";

// Pengaturan › Tujuan belajar (desktop dialog, phone screen): pick, then
// "Simpan tujuan". Applies at once; known words and history stay.
const TujuanFields = ({ onDone }: { onDone: () => void }) => {
  const now = useTujuan();
  const [pick, setPick] = useState(now);
  return (
    <>
      <TujuanPilihan value={pick} onChange={setPick} />
      <p className="rounded-md bg-sunken px-3.5 py-2.5 text-sm leading-[21px] text-ink-2 max-md:text-[13px] max-md:leading-[19px]">
        Kosakata, bacaan, menyimak, dan skenario langsung mengikuti{" "}
        <b className="text-ink">{tujuanLabel(pick)}</b>. Kata yang sudah hafal
        dan riwayatmu tetap.
      </p>
      {/* Phone: the screen's back arrow cancels; Simpan sits at the foot. */}
      <div className="flex justify-end gap-2.5 max-md:sticky max-md:bottom-0 max-md:-mx-5 max-md:mt-auto max-md:flex-col max-md:border-t max-md:border-line max-md:bg-paper max-md:px-5 max-md:pt-3.5">
        <Button className="max-md:hidden" onClick={onDone}>
          Batal
        </Button>
        <Button
          variant="cta"
          disabled={pick === now}
          onClick={() => {
            usePlanStore.getState().setTujuan(pick);
            onDone();
          }}
        >
          Simpan tujuan
        </Button>
      </div>
    </>
  );
};

export default TujuanFields;
