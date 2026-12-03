"use client";

import React from "react";

import MenuRow from "@/components/shared/patterns/menu-row";
import FieldLabel from "@/components/ui/field-label";
import Pill from "@/components/ui/pill";
import SectionLabel from "@/components/ui/section-label";
import Select from "@/components/ui/select";
import Sheet from "@/components/ui/sheet";
import { RENCANA } from "@/const/rencana.config";
import type { PlanRow } from "@/lib/types/vocab.types";

type Durasi = (typeof RENCANA.durasi)[number];

interface AturSheetProps {
  durasi: number;
  onDurasi: (d: Durasi) => void;
  /** Weekends have no duration to pick. */
  akhirPekan: boolean;
  minggu: number;
  plan: PlanRow[];
  onMinggu: (w: number) => void;
  onRestart: () => void;
  onClose: () => void;
}

// Phone Rencana › Atur: the day's duration, moving to another week and
// restarting this one (the page's own controls on wider screens).
const AturSheet = ({
  durasi,
  onDurasi,
  akhirPekan,
  minggu,
  plan,
  onMinggu,
  onRestart,
  onClose,
}: AturSheetProps) => (
  <Sheet label="Atur hari ini" onClose={onClose}>
    <div className="flex flex-col gap-[18px] pb-1">
      {!akhirPekan && (
        <fieldset className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0">
          <legend className="mb-2 p-0">
            <SectionLabel>Berapa lama hari ini?</SectionLabel>
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {RENCANA.durasi.map((d) => (
              <Pill
                key={d}
                on={durasi === d}
                onClick={() => onDurasi(d)}
                className="justify-center max-md:min-h-12 max-md:rounded-md max-md:text-[15px]"
              >
                {d} menit
              </Pill>
            ))}
          </div>
        </fieldset>
      )}
      <FieldLabel label="Pindah minggu">
        <Select value={minggu} onChange={(e) => onMinggu(+e.target.value)}>
          {plan.map(([w, title]) => (
            <option key={w} value={w}>
              Minggu {w} · {title}
            </option>
          ))}
        </Select>
      </FieldLabel>
      <div className="flex flex-col border-t-2 border-line flat:border-t">
        <MenuRow
          title="Mulai ulang minggu ini"
          tone="bad"
          onClick={() => {
            onClose();
            onRestart();
          }}
        />
      </div>
    </div>
  </Sheet>
);

export default AturSheet;
