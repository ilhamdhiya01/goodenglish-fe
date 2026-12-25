"use client";

import React, { useEffect, useRef, useState } from "react";

import { useLandingStore, usePesan } from "./useLandingStore";

/** Selama nomor admin belum diisi: pesannya disalin dan dikirim sendiri. */
const DialogWa = () => {
  const ref = useRef<HTMLDialogElement>(null);
  const terbuka = useLandingStore((s) => s.waTerbuka);
  const pesan = usePesan();
  const [salin, setSalin] = useState("Salin pesan");

  useEffect(() => {
    if (terbuka) ref.current?.showModal();
  }, [terbuka]);

  const tutup = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      id="wa"
      aria-labelledby="wa-j"
      onClick={(e) => e.target === e.currentTarget && tutup()}
      onClose={() => {
        useLandingStore.setState({ waTerbuka: false });
        setSalin("Salin pesan");
      }}
    >
      <h2 id="wa-j">Pesan untuk admin</h2>
      <p className="pesan">{pesan}</p>
      <div className="aksi">
        <button
          type="button"
          className="btn app"
          onClick={() =>
            navigator.clipboard.writeText(pesan).then(
              () => setSalin("Tersalin"),
              () => setSalin("Gagal menyalin, salin manual"),
            )
          }
        >
          {salin}
        </button>
        <button type="button" className="btn" onClick={tutup}>
          Tutup
        </button>
      </div>
    </dialog>
  );
};

export default DialogWa;
