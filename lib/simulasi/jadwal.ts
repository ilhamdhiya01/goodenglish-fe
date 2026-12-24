import type { LamaAudio } from "@/lib/simulasi/simulasi.types";
import type { CatatanBagian, Jawaban } from "@/lib/simulasi/ujian";

// Jadwal Listening yang sama di semua tes. Lama jedanya diatur tiap tes
// (jadwal-itp.ts, jadwal-toeic.ts, jadwal-ielts.ts, jadwal-ibt.ts). Waktu di
// jadwal = milidetik sejak bagian dimulai.

export interface LangkahDengar<P = unknown> {
  /** "baca" (waktu membaca soal) dan "periksa" hanya ada di IELTS. */
  jenis: "petunjuk" | "rekaman" | "tanya" | "jeda" | "baca" | "periksa";
  part: P;
  /** Indeks rekamannya; null saat petunjuk. ITP: di `set.listening`. TOEIC: di
   * partnya, misalnya `set.part3`. IELTS: potongan di partnya, juga saat
   * pengantar dan waktu membacanya. */
  rekaman: number | null;
  /**
   * Soal yang sedang dijawab. Null saat petunjuk, dan saat rekaman yang
   * soalnya baru ditanyakan sesudahnya (ITP Part B–C, TOEIC Part 3–4).
   */
  no: number | null;
  /** Null saat jeda, membaca, dan memeriksa. */
  audio: string | null;
  mulai: number;
  selesai: number;
}

export interface Jadwal<P = unknown> {
  langkah: LangkahDengar<P>[];
  /** Nomor soal → kapan jawabannya boleh diisi dan diubah. */
  jendela: Partial<Record<number, { mulai: number; selesai: number }>>;
  /** Kapan bagian ini mulai boleh diselesaikan lebih cepat (IELTS, setelah
   * audio terakhir). Kosong = tidak boleh. */
  bolehSelesai?: number;
}

/**
 * Jadwal yang dibutuhkan mesin ujian. Di iBT berupa fungsi: jadwalnya bergeser
 * tiap Next ditekan, jadi selalu dihitung dari catatan yang tersimpan, bukan
 * dari yang terakhir dilihat layar (tab kedua bisa ketinggalan).
 */
export type SumberJadwal = Jadwal | ((catatan: CatatanBagian) => Jadwal);

export const jadwalDari = (
  sumber: SumberJadwal | null,
  catatan: CatatanBagian,
): Jadwal | null => (typeof sumber === "function" ? sumber(catatan) : sumber);

/** Audio yang lamanya belum tercatat. */
export const periksaLama = (audio: string[], lama: LamaAudio): string[] =>
  audio
    .filter((a) => !(Number.isFinite(lama[a]) && lama[a] > 0))
    .map((a) => `Audio ${a}: lamanya tidak ada`);

/** Tiap soal terbuka sejak awal rekamannya sampai jedanya habis. */
export const jendelaDari = (langkah: LangkahDengar[]): Jadwal["jendela"] => {
  const jendela: Jadwal["jendela"] = {};
  langkah.forEach((l) => {
    if (l.jenis !== "jeda") return;
    const { mulai } = langkah.find(
      (r) =>
        r.jenis === "rekaman" && r.part === l.part && r.rekaman === l.rekaman,
    )!;
    jendela[l.no!] = { mulai, selesai: l.selesai };
  });
  return jendela;
};

/**
 * Yang sedang berjalan `lewat` milidetik setelah bagian dimulai, dan sudah
 * berapa detik; null kalau jadwalnya sudah habis.
 */
export const posisiListening = <P>(
  jadwal: Jadwal<P>,
  lewat: number,
): { langkah: LangkahDengar<P>; detik: number } | null => {
  // Jadwal iBT modul 2 tidak mulai dari 0.
  const t = Math.max(jadwal.langkah[0]?.mulai ?? 0, lewat);
  const langkah = jadwal.langkah.find((l) => t < l.selesai);
  return langkah ? { langkah, detik: (t - langkah.mulai) / 1000 } : null;
};

export const bolehJawab = (
  jadwal: Jadwal,
  no: number,
  lewat: number,
): boolean => {
  const j = jadwal.jendela[no];
  return !!j && lewat >= j.mulai && lewat < j.selesai;
};

/** Soal yang habis waktunya di antara dua saat tanpa sempat dijawab. */
export const soalTerlewat = (
  jadwal: Jadwal,
  jawaban: Jawaban,
  dari: number,
  sampai: number,
): number[] =>
  Object.entries(jadwal.jendela)
    .filter(([no, j]) => {
      const { selesai } = j!;
      return selesai > dari && selesai <= sampai && jawaban[+no] === undefined;
    })
    .map(([no]) => +no);
