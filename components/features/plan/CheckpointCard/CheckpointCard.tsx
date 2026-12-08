"use client";

import React from "react";

import Jalak from "@/components/brand/Jalak";
import Button from "@/components/ui/button";
import type { HasilCheckpoint } from "@/lib/rencana/evaluasi";

/** Under the four requirements once the week is passed: "Pindah ke
 * minggu berikutnya". Part of TodayChecks. */
export const CheckpointTail = ({
  cp,
  adaBerikutnya,
  onPindah,
}: {
  cp: HasilCheckpoint;
  adaBerikutnya: boolean;
  onPindah: () => void;
}) => {
  return (
    <>
      {cp.lulus && (
        <div className="flex flex-wrap items-center gap-3 border-t-2 border-line pt-3">
          <Jalak mood="bangga" size={48} />
          <span className="text-[15px] font-semibold text-ink">
            Lulus. Kamu siap ke minggu berikutnya.
          </span>
          {adaBerikutnya && (
            <Button variant="green" onClick={onPindah}>
              Pindah ke minggu berikutnya
            </Button>
          )}
        </div>
      )}
    </>
  );
};
