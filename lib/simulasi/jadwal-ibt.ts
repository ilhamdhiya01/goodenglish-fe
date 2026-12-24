import type {
  KelompokDengar,
  SetIbt,
  TugasDengar,
} from "@/lib/simulasi/ibt.types";
import {
  type Jadwal,
  type LangkahDengar,
  periksaLama,
} from "@/lib/simulasi/jadwal";
import type { LamaAudio } from "@/lib/simulasi/simulasi.types";
import { nomorIbt } from "@/lib/simulasi/soal-ibt";
import { soalBicaraIbt } from "@/lib/simulasi/tulis-bicara-ibt";
import type { CatatanBagian } from "@/lib/simulasi/ujian";

// Waktu TOEFL iBT. Reading satu jam per modul. Listening jamnya per soal dan
// mulai setelah audionya selesai: rekaman → soal → soal. Next memajukan semua
// yang sesudahnya, jadi jadwalnya dihitung dari catatan ujiannya (kapan Next
// ditekan), bukan hanya dari waktu mulai.

/** Detik Reading modul 1 dan 2. */
const WAKTU_READING = [21 * 60, 9 * 60] as const;
/** Detik menjawab satu soal Listening [pilihan kita]. */
const JAWAB = 20;

/** Lama Listening tiap modul di set rilis, dalam menit. */
const MENIT_LISTENING = {
  modul1: [16, 20],
  mudah: [6, 9],
  sulit: [9, 12],
} as const;
const NAMA_MODUL = {
  modul1: "modul 1",
  mudah: "modul 2 mudah",
  sulit: "modul 2 sulit",
};

/** `rekaman` = indeks kelompok di modulnya. Soal yang sedang dijawab berjenis
 * "jeda". */
export type JadwalIbt = Jadwal<TugasDengar>;

type Catatan = Pick<CatatanBagian, "mulai" | "modul">;

/** Lama modul yang sedang atau akan dikerjakan, dalam milidetik. */
export const waktuReadingIbt = (set: SetIbt, modul: 1 | 2): number =>
  (set.waktu?.reading ?? WAKTU_READING)[modul - 1] * 1000;

/** Milidetik menjawab satu soal Listening. */
export const waktuJawabIbt = (set: SetIbt): number =>
  (set.waktu?.jawab ?? JAWAB) * 1000;

/**
 * Perkiraan lama satu modul Listening dalam milidetik: semua audionya, ditambah
 * waktu menjawab penuh di tiap soal. Ini juga lama terpanjangnya, karena Next
 * hanya bisa mempercepat.
 */
export const lamaModulIbt = (
  set: SetIbt,
  kelompok: KelompokDengar[],
  lama: LamaAudio,
): number =>
  kelompok.reduce((n, k) => n + Math.round(lama[k.audio] * 1000), 0) +
  nomorIbt(kelompok).length * waktuJawabIbt(set);

/**
 * Masalah pada lama audio satu set; kosong berarti jadwalnya bisa dibuat.
 * Lama modul hanya diperiksa di set rilis (tanpa `waktu`).
 */
export const periksaAudioIbt = (set: SetIbt, lama: LamaAudio): string[] => {
  const { modul1, mudah, sulit } = set.listening;
  const masalah = periksaLama(
    [...modul1, ...mudah, ...sulit, ...soalBicaraIbt(set)].map((k) => k.audio),
    lama,
  );
  if (masalah.length || set.waktu) return masalah;
  return (["modul1", "mudah", "sulit"] as const).flatMap((m) => {
    const menit = lamaModulIbt(set, set.listening[m], lama) / 60_000;
    const [min, maks] = MENIT_LISTENING[m];
    return menit >= min && menit <= maks
      ? []
      : [
          `Listening ${NAMA_MODUL[m]}: ${menit.toFixed(1)} menit kalau tiap soal dijawab ${JAWAB} detik, harus ${min}–${maks}`,
        ];
  });
};

/**
 * Pembuat jadwal modul yang sedang dikerjakan, dari catatan ujiannya. Waktunya
 * milidetik sejak bagian (modul 1) dimulai, juga di modul 2. Tiap soal hanya
 * bisa dijawab selama jamnya berjalan. Error kalau lama audionya bermasalah
 * (lihat periksaAudioIbt).
 */
export const buatJadwalIbt = (
  set: SetIbt,
  lama: LamaAudio,
): ((c: Catatan) => JadwalIbt) => {
  const masalah = periksaAudioIbt(set, lama);
  if (masalah.length) throw new Error(`Set ${set.id}: ${masalah.join("; ")}`);
  return ({ mulai, modul }) => {
    const dua = modul?.dua;
    let t = dua ? dua.mulai - mulai : 0;
    const langkah: LangkahDengar<TugasDengar>[] = [];
    const jendela: JadwalIbt["jendela"] = {};
    set.listening[dua?.jalur ?? "modul1"].forEach((k, rekaman) => {
      const dasar = { part: k.tugas, rekaman };
      const akhir = t + Math.round(lama[k.audio] * 1000);
      langkah.push({
        ...dasar,
        jenis: "rekaman",
        no: null,
        audio: k.audio,
        mulai: t,
        selesai: akhir,
      });
      t = akhir;
      k.soal.forEach(({ no }) => {
        const habis = t + waktuJawabIbt(set);
        const next = modul?.next[no] ?? habis;
        const waktu = { mulai: t, selesai: Math.min(habis, Math.max(t, next)) };
        langkah.push({ ...dasar, jenis: "jeda", no, audio: null, ...waktu });
        jendela[no] = waktu;
        t = waktu.selesai;
      });
    });
    return { langkah, jendela };
  };
};
