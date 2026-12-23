// Menggeser isi layar ujian IELTS. scrollIntoView tidak dipakai: ia juga
// menggeser halaman di belakang dan kerangka layarnya.

/** Kotak terdekat yang bisa digulir. */
const kotakGulir = (el: HTMLElement): HTMLElement | null => {
  for (let p = el.parentElement; p; p = p.parentElement)
    if (
      /auto|scroll/.test(getComputedStyle(p).overflowY) &&
      p.scrollHeight > p.clientHeight
    )
      return p;
  return null;
};

/** Menggeser `el` ke tengah kalau belum terlihat utuh. `awal` = yang ikut
 * harus terlihat di atasnya, lalu diletakkan di tepi atas. */
export const perlihatkan = (el: HTMLElement, awal?: HTMLElement) => {
  const kotak = kotakGulir(el);
  if (!kotak) return;
  const k = kotak.getBoundingClientRect();
  const e = el.getBoundingClientRect();
  if (awal) {
    const a = awal.getBoundingClientRect();
    if (a.top < k.top || e.bottom > k.bottom) kotak.scrollTop += a.top - k.top;
    return;
  }
  // Kepala kelompok yang menempel menutupi soal di bawahnya.
  const kepala = el
    .closest("[data-grup]")
    ?.querySelector<HTMLElement>("[data-kepala]");
  const tutup =
    kepala && getComputedStyle(kepala).position === "sticky"
      ? kepala.offsetHeight
      : 0;
  const atas = k.top + tutup;
  if (e.top < atas || e.bottom > k.bottom)
    kotak.scrollTop += e.top - atas - (k.bottom - atas - e.height) / 2;
};

/** Memperlihatkan soal `no` di dalam `akar`; soal pertama sebuah kelompok
 * beserta perintahnya. `fokus` = juga ke kolom atau tombol pertamanya. */
export const keSoal = (akar: HTMLElement, no: number, fokus: boolean) => {
  const el = akar.querySelector<HTMLElement>(`[data-soal~="${no}"]`);
  if (!el) return;
  const grup = el.closest<HTMLElement>("[data-grup]");
  perlihatkan(el, grup?.querySelector("[data-soal]") === el ? grup : undefined);
  if (!fokus) return;
  const isian = el.querySelector<HTMLElement>("input, select, button");
  // Di layar sentuh kolom ketik langsung membuka papan ketik.
  if (isian?.matches("input") && matchMedia("(pointer: coarse)").matches)
    return;
  isian?.focus({ preventScroll: true });
};
