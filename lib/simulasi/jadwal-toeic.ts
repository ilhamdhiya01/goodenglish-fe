import {
  type Jadwal,
  jendelaDari,
  type LangkahDengar,
  periksaLama,
} from "@/lib/simulasi/jadwal";
import type { LamaAudio } from "@/lib/simulasi/simulasi.types";
import type { BagianToeic, SetToeic } from "@/lib/simulasi/toeic.types";

// Jadwal Listening TOEIC. Jedanya tetap (naskah contoh ETS), jadi lama bagian
// ini mengikuti audionya.

export type PartListening = 1 | 2 | 3 | 4;
export type LangkahToeic = LangkahDengar<PartListening>;
export type JadwalToeic = Jadwal<PartListening>;

/** File audio petunjuk tiap part, di folder audio setnya. */
export const PETUNJUK_TOEIC: Record<PartListening, string> = {
  1: "petunjuk-1.mp3",
  2: "petunjuk-2.mp3",
  3: "petunjuk-3.mp3",
  4: "petunjuk-4.mp3",
};

/** Detik setelah tiap soal. */
const JEDA: Record<PartListening, number> = { 1: 5, 2: 5, 3: 8, 4: 8 };
const JEDA_GRAFIK = 12;

/** Lama Listening set rilis, dalam menit. */
const MENIT_LISTENING = [43, 47] as const;
/** Waktu asli Reading, dalam detik. */
const WAKTU_READING = 75 * 60;

type Urutan = Omit<LangkahToeic, "mulai" | "selesai"> & { lama: number };

/** Semua langkah dengan lamanya dalam milidetik. */
const susun = (set: SetToeic, lama: LamaAudio): Urutan[] => {
  const putar = (
    jenis: "petunjuk" | "rekaman" | "tanya",
    part: PartListening,
    rekaman: number | null,
    no: number | null,
    audio: string,
  ): Urutan => ({
    jenis,
    part,
    rekaman,
    no,
    audio,
    lama: Math.round(lama[audio] * 1000),
  });
  const jeda = (
    part: PartListening,
    rekaman: number,
    no: number,
    detik = JEDA[part],
  ): Urutan => ({
    jenis: "jeda",
    part,
    rekaman,
    no,
    audio: null,
    lama: detik * 1000,
  });
  const petunjuk = (part: PartListening) =>
    putar("petunjuk", part, null, null, PETUNJUK_TOEIC[part]);

  return [
    ...([1, 2] as const).flatMap((part) => [
      petunjuk(part),
      ...set[`part${part}`].flatMap((s, i) => [
        putar("rekaman", part, i, s.no, s.audio),
        jeda(part, i, s.no),
      ]),
    ]),
    ...([3, 4] as const).flatMap((part) => [
      petunjuk(part),
      ...set[`part${part}`].flatMap((r, i) => [
        putar("rekaman", part, i, null, r.audio),
        ...r.soal.flatMap((s) => [
          putar("tanya", part, i, s.no, s.audio),
          jeda(part, i, s.no, s.jenis === "Grafik" ? JEDA_GRAFIK : undefined),
        ]),
      ]),
    ]),
  ];
};

/**
 * Masalah pada lama audio satu set; kosong berarti jadwalnya bisa dibuat.
 * Lama keseluruhan hanya diperiksa di set rilis (tanpa `waktu`).
 */
export const periksaAudioToeic = (set: SetToeic, lama: LamaAudio): string[] => {
  const urutan = susun(set, lama);
  const masalah = periksaLama(
    urutan.flatMap((l) => l.audio ?? []),
    lama,
  );
  if (masalah.length || set.waktu) return masalah;
  const menit = urutan.reduce((n, l) => n + l.lama, 0) / 60_000;
  const [min, maks] = MENIT_LISTENING;
  return menit >= min && menit <= maks
    ? []
    : [
        `Listening: ${menit.toFixed(1)} menit dengan jedanya, harus ${min}–${maks}`,
      ];
};

/** Error kalau lama audionya bermasalah (lihat periksaAudioToeic). */
export const buatJadwalToeic = (
  set: SetToeic,
  lama: LamaAudio,
): JadwalToeic => {
  const masalah = periksaAudioToeic(set, lama);
  if (masalah.length) throw new Error(`Set ${set.id}: ${masalah.join("; ")}`);
  let t = 0;
  const langkah = susun(set, lama).map(({ lama: ms, ...l }): LangkahToeic => {
    const mulai = t;
    t += ms;
    return { ...l, mulai, selesai: t };
  });
  return { langkah, jendela: jendelaDari(langkah) };
};

/** Lama satu bagian dalam milidetik. Listening mengikuti jadwalnya; null kalau
 * jadwalnya tidak diberikan. */
export const waktuBagianToeic = (
  set: SetToeic,
  bagian: BagianToeic,
  jadwal: Jadwal | null,
): number | null =>
  bagian === "reading"
    ? (set.waktu?.reading ?? WAKTU_READING) * 1000
    : (jadwal?.langkah.at(-1)?.selesai ?? null);
