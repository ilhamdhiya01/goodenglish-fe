"use client";

import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";

import PlayPulse, { PulseOrb } from "@/components/ui/play-pulse/PlayPulse";

const MAKS = 2;

interface DengarProps {
  id: string;
  /** Siapa yang bicara, dan di mana. */
  ket: string;
  /** Memakai soal bacaan untuk soal ini dan sisanya. */
  gantiBacaan: () => void;
}

/** Suara satu soal: rekaman siap pakai, paling banyak dua kali. */
const Dengar = ({ id, ket, gantiBacaan }: DengarProps) => {
  const ref = useRef<HTMLAudioElement>(null);
  const [keadaan, setKeadaan] = useState<"siap" | "muat" | "bunyi" | "gagal">(
    "siap",
  );
  const [kali, setKali] = useState(0);

  useEffect(() => {
    const a = ref.current;
    return () => a?.pause();
  }, []);

  const putar = () => {
    const a = ref.current!;
    if (keadaan === "bunyi" || keadaan === "muat") return;
    // Yang gagal dimuat tidak dicoba lagi sendiri oleh browser.
    if (keadaan === "gagal") a.load();
    setKeadaan("muat");
    a.currentTime = 0;
    a.play().catch(
      (e: Error) => e.name !== "AbortError" && setKeadaan("gagal"),
    );
  };

  const ganti = (teks: string) => (
    <button type="button" className="tx" onClick={gantiBacaan}>
      {teks}
    </button>
  );

  return (
    <div className="dengar">
      <audio
        ref={ref}
        src={`/landing/tes-level/${id}.mp3`}
        preload="auto"
        onPlaying={() => setKeadaan("bunyi")}
        onWaiting={() => setKeadaan("muat")}
        onError={() => setKeadaan("gagal")}
        onEnded={() => {
          setKali((k) => k + 1);
          setKeadaan("siap");
        }}
      />
      {kali < MAKS ? (
        <PlayPulse
          playing={keadaan === "bunyi"}
          preparing={keadaan === "muat"}
          label="Putar suaranya"
          onClick={putar}
          size={84}
          idleSize={84}
        />
      ) : (
        <PulseOrb size={84} className="opacity-50" />
      )}
      <b>{ket}</b>
      <div className={classNames("kab", keadaan === "gagal" && "gagal")}>
        <span role="status">
          {keadaan === "gagal"
            ? "Suaranya nggak bisa diputar. Cek koneksimu, lalu coba lagi."
            : keadaan === "muat"
              ? "Suaranya lagi dimuat…"
              : keadaan === "bunyi"
                ? "Dengarkan…"
                : kali === 0
                  ? "Bisa diputar 2 kali."
                  : kali < MAKS
                    ? "Bisa diputar sekali lagi."
                    : "Sudah diputar 2 kali."}
        </span>
        {keadaan === "gagal" ? (
          <>
            <button type="button" className="btn" onClick={putar}>
              Coba lagi
            </button>
            {ganti("Ganti dengan soal bacaan")}
          </>
        ) : (
          keadaan !== "bunyi" && !kali && ganti("Lagi nggak bisa dengar suara?")
        )}
      </div>
    </div>
  );
};

export default Dengar;
