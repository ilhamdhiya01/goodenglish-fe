import type { KeyboardEvent } from "react";

const ARAH: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

/** Tombol panah di dalam tab atau radio: memilih yang sebelah dan memindahkan
 * fokus ke sana. */
export const panah =
  (pilih: (i: number) => void) => (e: KeyboardEvent<HTMLElement>) => {
    const arah = ARAH[e.key];
    if (!arah) return;
    e.preventDefault();
    const tombol = [...e.currentTarget.children] as HTMLElement[];
    const kini = tombol.indexOf(document.activeElement as HTMLElement);
    const i = (kini + arah + tombol.length) % tombol.length;
    pilih(i);
    tombol[i].focus({ preventScroll: true });
  };
