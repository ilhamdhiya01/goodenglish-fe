import { rapikanRentang } from "@/lib/simulasi/sorotan";

// Antara pilihan teks di browser dan letaknya di teks polos IELTS Reading. Tiap
// teks ada di dalam [data-teks] (indeksnya), dan tiap tulisannya di dalam
// [data-mulai] (letak huruf pertamanya di teks polos).

export interface Pilihan {
  /** Indeks teksnya di part ini. */
  teks: number;
  mulai: number;
  akhir: number;
}

/** Null kalau yang dipilih di luar teks bacaan atau hanya spasi. Pilihan yang
 * melewati dua teks hanya dihitung di teks pertamanya. */
export const bacaRentang = (
  akar: HTMLElement,
  range: Range,
  polos: string[],
): Pilihan | null => {
  for (const kotak of akar.querySelectorAll<HTMLElement>("[data-teks]")) {
    if (!range.intersectsNode(kotak)) continue;
    const titik = [...kotak.querySelectorAll<HTMLElement>("[data-mulai]")]
      .filter((p) => range.intersectsNode(p))
      .flatMap((p) => {
        const isi = document.createRange();
        isi.selectNodeContents(p);
        const sampai = (node: Node, offset: number) => {
          const r = isi.cloneRange();
          r.setEnd(node, offset);
          return r.toString().length;
        };
        const a =
          range.compareBoundaryPoints(Range.START_TO_START, isi) > 0
            ? sampai(range.startContainer, range.startOffset)
            : 0;
        const b =
          range.compareBoundaryPoints(Range.END_TO_END, isi) < 0
            ? sampai(range.endContainer, range.endOffset)
            : isi.toString().length;
        const mulai = Number(p.dataset.mulai);
        return b > a ? [mulai + a, mulai + b] : [];
      });
    if (!titik.length) continue;
    const teks = Number(kotak.dataset.teks);
    const r = rapikanRentang(polos[teks], {
      mulai: Math.min(...titik),
      akhir: Math.max(...titik),
    });
    if (r) return { teks, ...r };
  }
  return null;
};

/** Kebalikannya; null kalau letaknya tidak ada di layar. */
export const buatRentang = (
  akar: HTMLElement,
  { teks, mulai, akhir }: Pilihan,
): Range | null => {
  const titik = (letak: number): [Node, number] | null => {
    const p = [
      ...akar.querySelectorAll<HTMLElement>(
        `[data-teks="${teks}"] [data-mulai]`,
      ),
    ].findLast((x) => Number(x.dataset.mulai) <= letak);
    if (!p) return null;
    let sisa = letak - Number(p.dataset.mulai);
    const jalan = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    let akhirnya: Node | null = null;
    for (let n = jalan.nextNode(); n; n = jalan.nextNode()) {
      const panjang = n.textContent!.length;
      if (sisa <= panjang) return [n, sisa];
      sisa -= panjang;
      akhirnya = n;
    }
    return akhirnya && [akhirnya, akhirnya.textContent!.length];
  };
  const a = titik(mulai);
  const b = titik(akhir);
  if (!a || !b) return null;
  const r = document.createRange();
  r.setStart(...a);
  r.setEnd(...b);
  return r;
};
