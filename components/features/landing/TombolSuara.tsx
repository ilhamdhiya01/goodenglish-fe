"use client";

import classNames from "classnames";
import React, { useId } from "react";

import { ucap, useAdaSuara, useSedangBunyi } from "./suara";

export const IkonSuara = () => (
  <svg
    className="i"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M11 5L6 9H2v6h4l5 4V5z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
  </svg>
);

interface TombolSuaraProps {
  teks: string;
  /** Bawaan: "Dengarkan: <teks>". */
  label?: string;
}

const TombolSuara = ({ teks, label }: TombolSuaraProps) => {
  const kunci = useId();
  const ada = useAdaSuara(teks);
  const bunyi = useSedangBunyi(kunci);
  if (!ada) return null;
  return (
    <button
      type="button"
      className={classNames("speak", bunyi && "on")}
      aria-label={label ?? `Dengarkan: ${teks}`}
      onClick={() => ucap(teks, kunci)}
    >
      <IkonSuara />
    </button>
  );
};

export default TombolSuara;
