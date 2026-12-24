import type { LamaAudio } from "@/lib/simulasi/simulasi.types";

/** Sebanyak ini diunduh bersamaan; browser membatasi 6 per server. */
const BERSAMAAN = 6;

export const alamatAudio = (set: string, berkas: string) =>
  `/simulasi/${set}/${berkas}`;

/**
 * Mengunduh berkas yang belum ada di `simpanan`. Kalau satu gagal, sisanya
 * dihentikan dan errornya dilempar; yang sudah masuk tetap ada, jadi
 * mencobanya lagi melanjutkan, bukan mengulang.
 */
export const unduhAudio = async (
  set: string,
  berkas: string[],
  simpanan: Map<string, Blob>,
  {
    sinyal,
    cache,
    maju,
  }: { sinyal: AbortSignal; cache?: RequestCache; maju: () => void },
): Promise<void> => {
  const antre = [...new Set(berkas)].filter((b) => !simpanan.has(b));
  const batal = new AbortController();
  sinyal.addEventListener("abort", () => batal.abort());
  if (sinyal.aborted) batal.abort();
  const pekerja = async () => {
    for (let b = antre.shift(); b; b = antre.shift()) {
      const res = await fetch(alamatAudio(set, b), {
        signal: batal.signal,
        cache,
      });
      // Tanpa sesi, proxy.ts mengalihkan ke halaman masuk (200, bukan audio).
      if (!res.ok || res.redirected) throw new Error(`${b}: ${res.status}`);
      simpanan.set(b, await res.blob());
      maju();
    }
  };
  try {
    await Promise.all(Array.from({ length: BERSAMAAN }, pekerja));
  } catch (e) {
    batal.abort();
    throw e;
  }
};

const MB = 1024 * 1024;
/** Foto (TOEIC Part 1) tidak punya lama; besarnya kira-kira seperti suara
 * sepanjang ini. */
const DETIK_FOTO = 20;

/**
 * Yang sudah masuk dan perkiraan totalnya dalam MB. Ukuran berkas baru
 * diketahui setelah diunduh, tetapi lamanya sudah, dan besar MP3 sebanding
 * dengan lamanya. `total` null sebelum ada berkas yang masuk.
 */
export const kemajuanUnduh = (
  berkas: string[],
  simpanan: Map<string, Blob>,
  lama: LamaAudio,
): { masuk: number; total: number | null; pct: number } => {
  const semua = [...new Set(berkas)];
  const ada = semua.filter((b) => simpanan.has(b));
  const detik = (xs: string[]) =>
    xs.reduce((n, b) => n + (lama[b] ?? DETIK_FOTO), 0);
  const masuk = ada.reduce((n, b) => n + simpanan.get(b)!.size, 0) / MB;
  const bagian = semua.length ? detik(ada) / detik(semua) : 1;
  return {
    masuk,
    total: bagian ? masuk / bagian : null,
    pct: Math.floor(bagian * 100),
  };
};

/** "4,1 dari 7 MB"; kosong sebelum ukurannya bisa diperkirakan. */
export const teksUnduh = (masuk: number, total: number | null): string => {
  const angka = (n: number) =>
    n.toLocaleString("id-ID", { maximumFractionDigits: 1 });
  return total === null ? "" : `${angka(masuk)} dari ${angka(total)} MB`;
};
