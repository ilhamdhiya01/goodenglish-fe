import type { JadwalToeic, PartListening } from "@/lib/simulasi/jadwal-toeic";
import { isiBlok } from "@/lib/simulasi/soal-toeic";
import type { IsiBagian } from "@/lib/simulasi/tampilan-itp";
import type { BagianToeic, Blok, SetToeic } from "@/lib/simulasi/toeic.types";

// Hitungan dan teks untuk layar TOEIC. Semuanya fungsi murni.

/** Isi satu set di halaman depan dan halaman set, sama di semua set rilis
 * (dijaga periksaSetToeic). Lama Listening sebenarnya mengikuti audionya,
 * 43–47 menit. */
export const ISI_BAGIAN_TOEIC: Record<BagianToeic, IsiBagian> = {
  listening: {
    nama: "Listening",
    isi: "Foto 6, tanya–respons 25, percakapan 39, pembicaraan 30",
    soal: 100,
    menit: 45,
  },
  reading: {
    nama: "Reading",
    isi: "Kalimat rumpang 30, teks rumpang 16, bacaan 54",
    soal: 100,
    menit: 75,
  },
};

/** Petunjuk tiap part. Suaranya (petunjuk-1 sampai 4.mp3) membacakan persis
 * teks ini. */
export const TEKS_PETUNJUK_TOEIC: Record<PartListening, string> = {
  1: "Part 1. For each question, you will see a photo and hear four statements about it. The statements are played once and are not written on the screen. Choose the statement that best describes the photo, A, B, C, or D.",
  2: "Part 2. You will hear a question or a statement, followed by three responses. They are played once and are not written on the screen. Choose the best response, A, B, or C.",
  3: "Part 3. You will hear conversations between two or more people. For each conversation, answer three questions. The conversations are played once. Some of them come with a graphic, such as a price list or a schedule.",
  4: "Part 4. You will hear short talks given by one speaker. For each talk, answer three questions. The talks are played once. Some of them come with a graphic, such as a map key or a schedule.",
};

/** Audio dan foto yang masih dibutuhkan `lewat` milidetik setelah Listening
 * dimulai, urut waktunya. */
export const berkasListening = (
  set: SetToeic,
  jadwal: JadwalToeic,
  lewat: number,
): string[] => [
  ...new Set(
    jadwal.langkah
      .filter((l) => l.selesai > lewat)
      .flatMap((l) => [
        ...(l.audio ? [l.audio] : []),
        ...(l.part === 1 && l.rekaman !== null
          ? [set.part1[l.rekaman].foto.berkas]
          : []),
      ]),
  ),
];

/** Nama grafiknya saja: "conversation and price list" → "price list". */
export const namaGrafik = (rujukan: string): string =>
  rujukan.replace(/^.*? and /, "");

/** Mengganti semua tulisan di dalam teks, urut seperti isiBlok. */
const ubahTulisan = (teks: Blok[], isi: (s: string) => string): Blok[] =>
  teks.map((b): Blok => {
    if (b.tipe === "isian")
      return {
        ...b,
        isi: b.isi.map(([l, n]): [string, string] => [isi(l), isi(n)]),
      };
    if (b.tipe === "daftar") return { ...b, isi: b.isi.map(isi) };
    if (b.tipe === "tabel")
      return {
        ...b,
        kolom: b.kolom.map(isi),
        baris: b.baris.map((r) => r.map(isi)),
      };
    if (b.tipe === "pesan")
      return {
        ...b,
        oleh: isi(b.oleh),
        jam: isi(b.jam),
        teks: isi(b.teks),
      };
    return { ...b, teks: isi(b.teks) };
  });

/**
 * Mengapit kutipan bukti dengan ⟦ dan ⟧, yang digambar KotakTeks sebagai
 * sorotan. Kutipan satu baris tabel atau isian melewati beberapa sel, yang
 * disambung spasi.
 */
export const tandaiBukti = (teks: Blok[], bukti: string): Blok[] => {
  const mulai = isiBlok(teks).join(" ").indexOf(bukti);
  if (mulai < 0) return teks;
  let lewat = 0;
  return ubahTulisan(teks, (s) => {
    const a = Math.max(0, mulai - lewat);
    const b = Math.min(s.length, mulai + bukti.length - lewat);
    lewat += s.length + 1;
    return a < b ? `${s.slice(0, a)}⟦${s.slice(a, b)}⟧${s.slice(b)}` : s;
  });
};

/**
 * Mengganti tiap "___" di teks Part 6 dengan "___131___", urut nomor soalnya,
 * supaya tiap rumpang bisa digambar tanpa menghitung lagi.
 */
export const nomoriRumpang = (teks: Blok[], nomor: number[]): Blok[] => {
  let i = 0;
  return ubahTulisan(teks, (s) =>
    s.replace(/___/g, () => `___${nomor[i++]}___`),
  );
};

/** Teks dari nomoriRumpang, dipotong; `no` = nomor soal di rumpangnya. */
export const pecahRumpang = (
  teks: string,
): { teks: string; no: number | null }[] =>
  teks
    .split(/___(\d+)___/)
    .map((t, i) => ({ teks: t, no: i % 2 ? Number(t) : null }))
    .filter((p) => p.teks);
