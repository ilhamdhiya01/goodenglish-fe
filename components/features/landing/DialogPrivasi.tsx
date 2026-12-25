"use client";

import React, { useEffect, useRef } from "react";

const HASH = "#privasi";

/** Dialog dengan alamat sendiri (`/#privasi`), supaya bisa ditautkan dari luar
 * tanpa membuka alamat baru di proxy.ts. */
const DialogPrivasi = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const isi = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const buka = () => {
      if (window.location.hash !== HASH || ref.current?.open) return;
      ref.current?.showModal();
      if (isi.current) isi.current.scrollTop = 0;
    };
    // Tanpa menambah riwayat: tombol kembali tidak perlu ditekan dua kali.
    const klik = (e: MouseEvent) => {
      if (!(e.target as Element).closest(`a[href="${HASH}"]`)) return;
      e.preventDefault();
      window.history.replaceState(null, "", HASH);
      buka();
    };
    buka();
    window.addEventListener("hashchange", buka);
    document.addEventListener("click", klik);
    return () => {
      window.removeEventListener("hashchange", buka);
      document.removeEventListener("click", klik);
    };
  }, []);

  const tutup = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="priv"
      aria-labelledby="priv-j"
      onClick={(e) => e.target === e.currentTarget && tutup()}
      onClose={() => {
        if (window.location.hash !== HASH) return;
        const { pathname, search } = window.location;
        window.history.replaceState(null, "", pathname + search);
      }}
    >
      <h2 id="priv-j" tabIndex={-1}>
        Privasi
      </h2>
      <div
        ref={isi}
        className="priv-i"
        tabIndex={0}
        role="group"
        aria-labelledby="priv-j"
      >
        {children}
      </div>
      <div className="aksi">
        <button type="button" className="btn" onClick={tutup}>
          Tutup
        </button>
      </div>
    </dialog>
  );
};

export default DialogPrivasi;
