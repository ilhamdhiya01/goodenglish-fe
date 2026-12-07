"use client";

import React from "react";

import WordTile from "@/components/shared/patterns/word-tile";
import Card from "@/components/ui/card";
import SectionLabel from "@/components/ui/section-label";
import { speak } from "@/lib/helpers/speech.helper";

const CARDINAL = [
  "1 (one)",
  "2 (two)",
  "3 (three)",
  "10 (ten)",
  "100 (a hundred)",
];
const ORDINAL = [
  "1st (first)",
  "2nd (second)",
  "3rd (third)",
  "10th (tenth)",
  "100th (hundredth)",
];

const Chips = ({ xs }: { xs: readonly string[] }) => (
  <div className="flex flex-wrap gap-2">
    {xs.map((x) => (
      <WordTile key={x} onClick={() => speak(x.replace(/^.*\((.*)\)$/, "$1"))}>
        {x}
      </WordTile>
    ))}
  </div>
);

// Sub-tab "Angka": cardinal vs ordinal, one row of each to tap and hear.
const Numbers = React.memo(() => {
  return (
    <Card pad="lg" section className="gap-3">
      <div className="flex max-w-[760px] flex-col gap-1">
        <SectionLabel tone="green">Dua jenis angka</SectionLabel>
        <span className="text-sm leading-5 text-pretty text-ink-2">
          <b>Cardinal</b> untuk menghitung (berapa banyak), <b>ordinal</b> untuk
          urutan (yang keberapa): tanggal, lantai, juara.
        </span>
      </div>
      {(
        [
          ["Cardinal · berapa", CARDINAL],
          ["Ordinal · ke berapa", ORDINAL],
        ] as const
      ).map(([label, xs]) => (
        <div
          key={label}
          className="grid gap-2 md:grid-cols-[150px_minmax(0,1fr)] md:items-center"
        >
          <span className="text-sm font-bold text-ink">{label}</span>
          <Chips xs={xs} />
        </div>
      ))}
    </Card>
  );
});

Numbers.displayName = "Numbers";

export default Numbers;
