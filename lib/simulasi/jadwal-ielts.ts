import type {
  BagianAi,
  BagianIelts,
  PartDengar,
  SetIelts,
} from "@/lib/simulasi/ielts.types";
import {
  type Jadwal,
  type LangkahDengar,
  periksaLama,
  posisiListening,
} from "@/lib/simulasi/jadwal";
import type { LamaAudio } from "@/lib/simulasi/simulasi.types";
import { nomorPart } from "@/lib/simulasi/soal-ielts";
import { soalSpeaking } from "@/lib/simulasi/soal-speaking";
import type { Jawaban } from "@/lib/simulasi/ujian";

// Jadwal Listening IELTS: tiap potong = pengantar → waktu membaca soal →
// rekaman, lalu waktu memeriksa setelah part. Hanya audionya yang mengikuti
// jadwal: semua soal bisa dibuka dan dijawab selama bagian ini berjalan.

export type PartIelts = 1 | 2 | 3 | 4;
export type LangkahIelts = LangkahDengar<PartIelts>;
export type JadwalIelts = Jadwal<PartIelts>;

/** Detik membaca soal [pilihan kita], dan memeriksa setelah Part 1–3. */
const BACA: Record<PartIelts, number> = { 1: 30, 2: 30, 3: 30, 4: 45 };
const PERIKSA = 30;
/** Memeriksa semua jawaban setelah audio terakhir. */
const AKHIR = 2 * 60;

/** Lama Listening set rilis sebelum pemeriksaan akhir, dalam menit. */
const MENIT_LISTENING = [28, 34] as const;
/** Waktu asli Reading dan Writing, dalam detik. */
const WAKTU = 60 * 60;

type Urutan = Omit<LangkahIelts, "mulai" | "selesai"> & { lama: number };

/** Semua langkah dengan lamanya dalam milidetik. */
const susun = (set: SetIelts, lama: LamaAudio): Urutan[] =>
  set.listening.flatMap((p, i) => {
    const part = (i + 1) as PartIelts;
    const terakhir = i === set.listening.length - 1;
    const langkah = (
      jenis: LangkahIelts["jenis"],
      rekaman: number | null,
      isi: string | number,
    ): Urutan => ({
      jenis,
      part,
      rekaman,
      no: null,
      audio: typeof isi === "string" ? isi : null,
      lama: Math.round((typeof isi === "string" ? lama[isi] : isi) * 1000),
    });
    return [
      ...p.rekaman.flatMap((r, j) => [
        langkah("petunjuk", j, r.pengantar.audio),
        langkah("baca", j, set.waktu?.baca ?? BACA[part]),
        langkah("rekaman", j, r.audio),
      ]),
      langkah(
        "periksa",
        null,
        terakhir
          ? (set.waktu?.akhir ?? AKHIR)
          : (set.waktu?.periksa ?? PERIKSA),
      ),
    ];
  });

/**
 * Masalah pada lama audio satu set; kosong berarti jadwalnya bisa dibuat.
 * Lama keseluruhan hanya diperiksa di set rilis (tanpa `waktu`).
 */
export const periksaAudioIelts = (set: SetIelts, lama: LamaAudio): string[] => {
  const urutan = susun(set, lama);
  const masalah = periksaLama(
    urutan.flatMap((l) => l.audio ?? []),
    lama,
  );
  masalah.push(
    ...periksaLama(
      soalSpeaking(set).map((s) => s.audio),
      lama,
    ),
  );
  if (masalah.length || set.waktu) return masalah;
  const menit = urutan.slice(0, -1).reduce((n, l) => n + l.lama, 0) / 60_000;
  const [min, maks] = MENIT_LISTENING;
  return menit >= min && menit <= maks
    ? []
    : [
        `Listening: ${menit.toFixed(1)} menit sebelum pemeriksaan akhir, harus ${min}–${maks}`,
      ];
};

/** Error kalau lama audionya bermasalah (lihat periksaAudioIelts). */
export const buatJadwalIelts = (
  set: SetIelts,
  lama: LamaAudio,
): JadwalIelts => {
  const masalah = periksaAudioIelts(set, lama);
  if (masalah.length) throw new Error(`Set ${set.id}: ${masalah.join("; ")}`);
  let t = 0;
  const langkah = susun(set, lama).map(({ lama: ms, ...l }): LangkahIelts => {
    const mulai = t;
    t += ms;
    return { ...l, mulai, selesai: t };
  });
  return {
    langkah,
    jendela: Object.fromEntries(
      set.listening
        .flatMap(nomorPart)
        .map((no) => [no, { mulai: 0, selesai: t }]),
    ),
    bolehSelesai: langkah.at(-1)!.mulai,
  };
};

/** Lama satu bagian dalam milidetik. Listening mengikuti jadwalnya; null kalau
 * jadwalnya tidak diberikan. Speaking tidak punya batas. */
export const waktuBagianIelts = (
  set: SetIelts,
  bagian: BagianIelts | BagianAi,
  jadwal: Jadwal | null,
): number | null => {
  if (bagian === "speaking") return Infinity;
  return bagian === "listening"
    ? (jadwal?.langkah.at(-1)?.selesai ?? null)
    : (set.waktu?.[bagian] ?? WAKTU) * 1000;
};

/** Yang sedang terjadi di Listening. `nomor` = soal pertama dan terakhir yang
 * bersangkutan; `sisa` dalam milidetik. */
export type TahapIelts = { part: PartIelts; nomor: [number, number] } & (
  | { jenis: "putar"; yang: "pengantar" | "rekaman" }
  /** Rekamannya mulai dalam `sisa`. */
  | { jenis: "baca"; sisa: number }
  /** `akhir` = 2 menit setelah audio terakhir, untuk semua soal. */
  | { jenis: "periksa"; sisa: number; akhir: boolean }
);

/** Null kalau jadwalnya sudah habis. */
export const tahapIelts = (
  listening: PartDengar[],
  jadwal: JadwalIelts,
  lewat: number,
): TahapIelts | null => {
  const l = posisiListening(jadwal, lewat)?.langkah;
  if (!l) return null;
  const { part } = l;
  const sisa = l.selesai - Math.max(0, lewat);
  if (l.jenis === "periksa") {
    const akhir = l === jadwal.langkah.at(-1);
    const nomor = (akhir ? listening : [listening[part - 1]]).flatMap(
      nomorPart,
    );
    return {
      jenis: "periksa",
      part,
      nomor: [nomor[0], nomor.at(-1)!],
      sisa,
      akhir,
    };
  }
  const { nomor } = listening[part - 1].rekaman[l.rekaman!];
  if (l.jenis === "baca") return { jenis: "baca", part, nomor, sisa };
  return {
    jenis: "putar",
    part,
    nomor,
    yang: l.jenis === "petunjuk" ? "pengantar" : "rekaman",
  };
};

/** Soal pertama dari potongan yang sedang atau berikutnya diputar; null setelah
 * audio terakhir. */
export const soalAudio = (
  listening: PartDengar[],
  jadwal: JadwalIelts,
  lewat: number,
): number | null => {
  const l = jadwal.langkah.find((x) => x.selesai > lewat && x.rekaman !== null);
  return l ? listening[l.part - 1].rekaman[l.rekaman!].nomor[0] : null;
};

/** Soal kosong yang rekamannya habis diputar di antara dua saat. Soalnya masih
 * bisa dijawab, tetapi audionya tidak diulang. */
export const audioTerlewat = (
  listening: PartDengar[],
  jadwal: JadwalIelts,
  jawaban: Jawaban,
  dari: number,
  sampai: number,
): number[] =>
  jadwal.langkah
    .filter(
      (l) => l.jenis === "rekaman" && l.selesai > dari && l.selesai <= sampai,
    )
    .flatMap((l) => {
      const part = listening[l.part - 1];
      const [a, b] = part.rekaman[l.rekaman!].nomor;
      return nomorPart(part).filter((no) => no >= a && no <= b);
    })
    .filter((no) => jawaban[no] === undefined);
