"use client";

import React from "react";

import { useLandingStore, usePesan } from "./useLandingStore";

interface TombolWaProps {
  /** Nomor admin; kosong = pesannya dibuka untuk disalin. */
  wa: string;
  className?: string;
  children: React.ReactNode;
}

const TombolWa = ({ wa, className = "btn cta", children }: TombolWaProps) => {
  const pesan = usePesan();
  if (wa)
    return (
      <a
        className={className}
        href={`https://wa.me/${wa}?text=${encodeURIComponent(pesan)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  return (
    <button
      type="button"
      className={className}
      onClick={() => useLandingStore.setState({ waTerbuka: true })}
    >
      {children}
    </button>
  );
};

export default TombolWa;
