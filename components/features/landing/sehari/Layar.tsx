import React, { createContext, useContext, useEffect, useRef } from "react";

interface LayarHp {
  beres: number;
  semua: number;
  /** Langkahnya sudah dijawab: tombol bawah jadi "Lanjut". */
  tuntas: boolean;
  /** Fokus pindah ke tombol "Lanjut" begitu muncul. */
  fokusLanjut: boolean;
  lanjut: { teks: string; buka: () => void };
}

export const LayarContext = createContext<LayarHp | null>(null);

/** Untuk `ref`: fokus begitu elemennya muncul, tanpa menggulir halaman. */
export const fokuskan = (el: HTMLElement | null) =>
  el?.focus({ preventScroll: true });

interface LayarProps {
  judul: string;
  /** Tombol sebelum langkahnya dijawab. */
  bawah: React.ReactNode;
  /** Berubah saat ada hasil baru, supaya hasilnya digulir ke pandangan. */
  hasil: unknown;
  children: React.ReactNode;
}

/** Kerangka satu langkah di HP: kemajuan di atas, tombol di bawah. */
const Layar = ({ judul, bawah, hasil, children }: LayarProps) => {
  const { beres, semua, tuntas, fokusLanjut, lanjut } =
    useContext(LayarContext)!;
  const isi = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasil !== null && isi.current)
      isi.current.scrollTop = isi.current.scrollHeight;
  }, [hasil]);

  return (
    <div className="lay msk">
      <div className="atl">
        <b>A2 · M1</b>
        <span>
          Hari ini {beres}/{semua}
        </span>
      </div>
      <div ref={isi} className="isl">
        <h2 tabIndex={-1}>{judul}</h2>
        <div className="maju">
          <i style={{ width: `${(beres / semua) * 100}%` }} />
        </div>
        {children}
      </div>
      <div className="bwh">
        {tuntas ? (
          <button
            key="lanjut"
            ref={fokusLanjut ? fokuskan : undefined}
            type="button"
            className="btn app"
            onClick={lanjut.buka}
          >
            {lanjut.teks}
          </button>
        ) : (
          bawah
        )}
      </div>
    </div>
  );
};

export default Layar;
