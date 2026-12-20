import React from "react";

import SpeakButton from "@/components/ui/speak-button";
import { idOf } from "@/lib/content";

const speakable = (b: string) =>
  b
    .replace(/\s*\(.*$/, "")
    .replace(/^…\s*/, "")
    .replace(/\s*\/.*$/, "");

export const Pair = ({
  a,
  b,
  size = 14,
}: {
  a: string;
  b: string;
  size?: number;
}) => {
  const ia = idOf(a);
  const ib = idOf(b);
  const tr = ia && ib && ia !== ib ? ia + " → " + ib : ib || ia;
  return (
    <div
      className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1.2fr)_auto] items-center gap-x-2 gap-y-0.5 max-md:grid-cols-[minmax(0,1fr)_auto]"
      style={{ fontSize: size }}
    >
      {/* Phones: the sentence on its own line, then "→ question". */}
      <span className="font-medium text-ink-2 max-md:col-span-full max-md:text-[13px]">
        {a}
      </span>
      <span aria-hidden className="font-semibold text-ink-3 max-md:hidden">
        →
      </span>
      <span
        className="leading-[22px] font-semibold text-ink"
        style={{ fontSize: size + 1 }}
      >
        <span aria-hidden className="text-ink-3 md:hidden">
          →{" "}
        </span>
        {b}
      </span>
      <SpeakButton size="sm" text={speakable(b)} />
      {!!tr && (
        <span className="col-span-full -mt-0.5 text-[13px] text-ink-2">
          {tr}
        </span>
      )}
    </div>
  );
};

export interface Rule {
  id: string;
  no: string;
  title: string;
  formula: string;
  short: string;
  idea: string;
  steps: { t: string; b: string; ex: [string, string][] }[];
  traps: string[][];
  summary: string;
  drill: [string, string, string][];
}
