import { useCallback, useLayoutEffect, useRef, useState } from "react";

import { keSoal } from "./gulir";

/** Soal IELTS yang terbuka. Semua soal satu part ada di layar, jadi membuka
 * nomor lain berarti menggesernya sampai terlihat. */
export const useSoalTerbuka = (awal: number) => {
  const [no, setNo] = useState(awal);
  const [tuju, setTuju] = useState({ no: awal, fokus: false });
  /** Yang memuat soal-soalnya. */
  const kotak = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (kotak.current) keSoal(kotak.current, tuju.no, tuju.fokus);
  }, [tuju]);
  const buka = useCallback((n: number, fokus = false) => {
    setNo(n);
    setTuju({ no: n, fokus });
  }, []);
  return {
    no,
    kotak,
    buka,
    /** Tanpa menggeser: soalnya sedang disentuh pelajar. */
    tandai: setNo,
  };
};
