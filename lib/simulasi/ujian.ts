import { type SemuaSet, tesSet } from "@/lib/simulasi/daftar-set";
import { adalahVersi, type Tes, type Versi } from "@/lib/simulasi/data";
import type { BagianAi, BagianIelts } from "@/lib/simulasi/ielts.types";
import { bolehJawab, type Jadwal } from "@/lib/simulasi/jadwal";
import { waktuBagianIelts } from "@/lib/simulasi/jadwal-ielts";
import { waktuBagian } from "@/lib/simulasi/jadwal-itp";
import { waktuBagianToeic } from "@/lib/simulasi/jadwal-toeic";
import { bersihkanKetikan, bersihkanTulisan } from "@/lib/simulasi/ketik";
import type { BagianItp, BagianTes } from "@/lib/simulasi/simulasi.types";
import {
  bacaSorotan,
  type KunciTeks,
  type Sorotan,
} from "@/lib/simulasi/sorotan";
import type { BagianToeic } from "@/lib/simulasi/toeic.types";

// Mesin ujian: fungsi murni, waktu dalam milidetik dan "sekarang" selalu
// diberikan. Fungsi yang ditolak mengembalikan ujian yang sama. Dipakai semua
// tes; tesnya diketahui dari id setnya.

/** Set contoh pertama untuk tes, bukan soal rilis. */
export const ID_CONTOH = "contoh-itp";

export type Mode = "penuh" | BagianTes;
export type Pilihan = 0 | 1 | 2 | 3;
/** IELTS: indeks pilihan di daftar yang bisa lebih dari empat, atau ketikan.
 * Writing: nomor tugas → tulisannya. Speaking: nomor pertanyaan yang sudah
 * selesai → lama rekamannya dalam detik. */
export type IsiJawaban = number | string;
export type Jawaban = Partial<Record<number, IsiJawaban>>;
/** Jawaban ITP dan TOEIC. */
export type JawabanPilihan = Partial<Record<number, Pilihan>>;

export interface CatatanBagian {
  mulai: number;
  /** Waktu habisnya, bukan sisa detik. TANPA_BATAS di Speaking. */
  selesai: number;
  /** Kapan ditutup; sama dengan `selesai` kalau waktunya habis. */
  ditutup: number | null;
  /** Terakhir aplikasi terbuka, untuk layar "Audio terus berjalan". */
  terlihat: number;
  /** Nomor soal → pilihan atau ketikan. */
  jawaban: Jawaban;
  /** Nomor soal yang ditandai untuk ditinjau (TOEIC Reading). */
  ditandai?: number[];
  /** Sorotan dan catatan per teks (IELTS Reading). Tidak ikut ke hasil. */
  sorotan?: Partial<Record<KunciTeks, Sorotan[]>>;
  /** Catatan persiapan Speaking Part 2. Tidak ikut ke hasil. */
  coretan?: string;
}

/** Speaking tidak punya waktu keseluruhan: waktunya per pertanyaan. Angka,
 * bukan Infinity, supaya bisa disimpan. */
export const TANPA_BATAS = 8.64e15;

export interface Ujian {
  set: string;
  mode: Mode;
  /** Selalu ada di IELTS. */
  versi?: Versi;
  bagian: Partial<Record<BagianTes, CatatanBagian>>;
}

export type Keadaan =
  /** Belum mulai atau sedang istirahat; `bagian` = yang berikutnya. */
  | { status: "siap"; bagian: BagianTes }
  | { status: "berjalan"; bagian: BagianTes; sisa: number }
  | { status: "selesai" };

const URUTAN: Record<Tes, BagianTes[]> = {
  itp: ["listening", "structure", "reading"],
  toeic: ["listening", "reading"],
  ielts: ["listening", "reading", "writing", "speaking"],
};

export const bagianUjian = (mode: Mode, tes: Tes): BagianTes[] =>
  mode === "penuh" ? URUTAN[tes] : [mode];

// Set yang tidak terdaftar sudah dibuang bacaUjian.
const urutan = (ujian: Ujian) =>
  bagianUjian(ujian.mode, tesSet(ujian.set) ?? "itp");

/** `versi` wajib di IELTS, dan diabaikan di tes lain. */
export const buatUjian = (set: string, mode: Mode, versi?: Versi): Ujian => {
  if (tesSet(set) !== "ielts") return { set, mode, bagian: {} };
  if (!versi) throw new Error(`Set ${set}: versi IELTS belum dipilih`);
  return { set, mode, versi, bagian: {} };
};

/** Semua bagiannya sudah ditutup. */
export const sudahSelesai = (ujian: Ujian): boolean =>
  urutan(ujian).every((b) => !!ujian.bagian[b]?.ditutup);

/** Sudah ada bagian yang dimulai, jadi membuangnya berarti kehilangan jawaban. */
export const sudahDimulai = (ujian: Ujian): boolean =>
  Object.keys(ujian.bagian).length > 0;

/** Id hasilnya, dari set, mode, dan waktu mulai bagian pertama; null kalau
 * belum mulai. */
export const idHasil = (ujian: Ujian): string | null => {
  const mulai = ujian.bagian[urutan(ujian)[0]]?.mulai;
  return mulai === undefined ? null : `${ujian.set}:${ujian.mode}:${mulai}`;
};

/** Jawaban tiap bagian yang sudah dimulai. */
export const jawabanUjian = (
  ujian: Ujian,
): Partial<Record<BagianTes, Jawaban>> =>
  Object.fromEntries(
    Object.entries(ujian.bagian).map(([b, c]) => [b, c.jawaban]),
  );

const ubahBagian = (
  ujian: Ujian,
  bagian: BagianTes,
  ubah: Partial<CatatanBagian>,
): Ujian => ({
  ...ujian,
  bagian: {
    ...ujian.bagian,
    [bagian]: { ...ujian.bagian[bagian]!, ...ubah },
  },
});

/** Bagian yang sudah dimulai dan belum ditutup. */
const terbuka = (ujian: Ujian) =>
  urutan(ujian).find((b) => ujian.bagian[b]?.ditutup === null);

/**
 * Menutup bagian yang waktunya sudah lewat. Penutupannya dicatat, jadi bagian
 * itu tetap tertutup walaupun jam perangkat dimundurkan.
 */
export const tutupYangHabis = (ujian: Ujian, now: number): Ujian => {
  const b = terbuka(ujian);
  if (!b) return ujian;
  const { selesai } = ujian.bagian[b]!;
  return now >= selesai ? ubahBagian(ujian, b, { ditutup: selesai }) : ujian;
};

export const keadaan = (ujian: Ujian, now: number): Keadaan => {
  const u = tutupYangHabis(ujian, now);
  const bagian = urutan(u).find((b) => !u.bagian[b]?.ditutup);
  if (!bagian) return { status: "selesai" };
  const c = u.bagian[bagian];
  if (!c) return { status: "siap", bagian };
  // Jam yang dimundurkan tidak menambah waktu di layar.
  const sisa = Math.min(c.selesai - now, c.selesai - c.mulai);
  return { status: "berjalan", bagian, sisa };
};

/**
 * Memulai bagian berikutnya. Waktunya baru berjalan dari sini. Di Listening
 * TOEIC dan IELTS `jadwal` wajib ada, karena lamanya mengikuti audionya.
 */
export const mulaiBagian = (
  ujian: Ujian,
  set: SemuaSet,
  now: number,
  jadwal: Jadwal | null = null,
): Ujian => {
  const u = tutupYangHabis(ujian, now);
  const k = keadaan(u, now);
  if (k.status !== "siap" || set.id !== u.set) return u;
  const waktu =
    "structure" in set
      ? waktuBagian(set, k.bagian as BagianItp)
      : "part1" in set
        ? waktuBagianToeic(set, k.bagian as BagianToeic, jadwal)
        : waktuBagianIelts(set, k.bagian as BagianIelts | BagianAi, jadwal);
  if (waktu === null) return u;
  return ubahBagian(u, k.bagian, {
    mulai: now,
    selesai: Math.min(now + waktu, TANPA_BATAS),
    ditutup: null,
    terlihat: now,
    jawaban: {},
  });
};

/** Rekaman paling lama 2 menit, dengan sedikit kelonggaran. */
const DETIK_MAKS = 130;

/**
 * Yang boleh disimpan dari satu jawaban; undefined kalau rusak atau kosong.
 * ITP dan TOEIC hanya 0–3. Indeks di luar daftar soalnya tidak diperiksa di
 * sini, dan nanti dinilai salah.
 */
const bacaJawaban = (
  x: unknown,
  tes: Tes,
  bagian: BagianTes,
): IsiJawaban | undefined => {
  if (bagian === "writing")
    return typeof x === "string" ? bersihkanTulisan(x) || undefined : undefined;
  if (bagian === "speaking")
    return angka(x) && x >= 0 && x <= DETIK_MAKS ? x : undefined;
  if (typeof x === "string")
    return tes === "ielts" ? bersihkanKetikan(x) || undefined : undefined;
  const maks = tes === "ielts" ? 25 : 3;
  return Number.isInteger(x) && (x as number) >= 0 && (x as number) <= maks
    ? (x as number)
    : undefined;
};

/**
 * Menyimpan satu jawaban; null atau ketikan kosong menghapusnya. Di Listening `jadwal` wajib ada: soal yang sudah
 * lewat atau belum tampil ditolak.
 */
export const jawab = (
  ujian: Ujian,
  bagian: BagianTes,
  no: number,
  isi: IsiJawaban | null,
  now: number,
  jadwal: Jadwal | null = null,
): Ujian => {
  const u = tutupYangHabis(ujian, now);
  if (terbuka(u) !== bagian) return u;
  const c = u.bagian[bagian]!;
  if (
    bagian === "listening" &&
    !(jadwal && bolehJawab(jadwal, no, now - c.mulai))
  )
    return u;
  const jawaban = { ...c.jawaban };
  const baru = bacaJawaban(isi, tesSet(u.set)!, bagian);
  if (baru === undefined) delete jawaban[no];
  else jawaban[no] = baru;
  return ubahBagian(u, bagian, { jawaban });
};

/** Menandai soal untuk ditinjau lagi, atau melepas tandanya. Listening tidak
 * punya, karena soal yang lewat tidak bisa dibuka lagi. */
export const tandai = (
  ujian: Ujian,
  bagian: BagianTes,
  no: number,
  ya: boolean,
  now: number,
): Ujian => {
  const u = tutupYangHabis(ujian, now);
  if (bagian === "listening" || terbuka(u) !== bagian) return u;
  const lain = (u.bagian[bagian]!.ditandai ?? []).filter((n) => n !== no);
  return ubahBagian(u, bagian, { ditandai: ya ? [...lain, no] : lain });
};

/** Mengubah sorotan di satu teks IELTS Reading (lihat sorotan.ts). */
export const ubahSorotan = (
  ujian: Ujian,
  teks: KunciTeks,
  ubah: (daftar: Sorotan[]) => Sorotan[],
  now: number,
): Ujian => {
  const u = tutupYangHabis(ujian, now);
  if (tesSet(u.set) !== "ielts" || terbuka(u) !== "reading") return u;
  const lama = u.bagian.reading!.sorotan ?? {};
  return ubahBagian(u, "reading", {
    sorotan: { ...lama, [teks]: ubah(lama[teks] ?? []) },
  });
};

/** Mengubah catatan persiapan Speaking Part 2. */
export const ubahCoretan = (ujian: Ujian, isi: string): Ujian =>
  terbuka(ujian) === "speaking"
    ? ubahBagian(ujian, "speaking", { coretan: bersihkanTulisan(isi) })
    : ujian;

/**
 * Menutup bagian sebelum waktunya habis. Listening ITP dan TOEIC tidak bisa,
 * karena soalnya berganti sendiri sampai akhir; Listening IELTS baru bisa
 * setelah audio terakhir, dan `jadwal` wajib ada.
 */
export const selesaikanBagian = (
  ujian: Ujian,
  bagian: BagianTes,
  now: number,
  jadwal: Jadwal | null = null,
): Ujian => {
  const u = tutupYangHabis(ujian, now);
  if (terbuka(u) !== bagian) return u;
  const sejak =
    bagian === "listening" ? (jadwal?.bolehSelesai ?? Infinity) : -Infinity;
  if (now - u.bagian[bagian]!.mulai < sejak) return u;
  return ubahBagian(u, bagian, { ditutup: now });
};

/** Dipanggil berkala selama layar ujian terbuka. */
export const detak = (ujian: Ujian, now: number): Ujian => {
  const u = tutupYangHabis(ujian, now);
  const b = terbuka(u);
  return b ? ubahBagian(u, b, { terlihat: now }) : u;
};

const angka = (x: unknown): x is number =>
  typeof x === "number" && Number.isFinite(x);

const objek = (x: unknown): x is Record<string, unknown> =>
  !!x && typeof x === "object" && !Array.isArray(x);

const bacaCatatan = (
  x: unknown,
  tes: Tes,
  bagian: BagianTes,
): CatatanBagian | null => {
  if (!objek(x) || !objek(x.jawaban)) return null;
  const { mulai, selesai, ditutup, terlihat } = x;
  if (!angka(mulai) || !angka(selesai) || !angka(terlihat)) return null;
  if (selesai <= mulai || !(ditutup === null || angka(ditutup))) return null;
  // Satu jawaban yang rusak tidak membuang jawaban lainnya.
  const jawaban = Object.fromEntries(
    Object.entries(x.jawaban).flatMap(([no, isi]) => {
      const j = /^[1-9]\d*$/.test(no)
        ? bacaJawaban(isi, tes, bagian)
        : undefined;
      return j === undefined ? [] : [[no, j]];
    }),
  ) as Jawaban;
  const ditandai =
    Array.isArray(x.ditandai) &&
    x.ditandai.filter((no) => Number.isInteger(no) && no > 0);
  return {
    mulai,
    selesai,
    ditutup,
    terlihat,
    jawaban,
    ...(ditandai && { ditandai }),
    ...(objek(x.sorotan) && { sorotan: bacaSorotan(x.sorotan) }),
    ...(typeof x.coretan === "string" && {
      coretan: bersihkanTulisan(x.coretan),
    }),
  };
};

/** Ujian dari penyimpanan; null kalau rusak atau setnya tidak dikenal. */
export const bacaUjian = (x: unknown): Ujian | null => {
  if (!objek(x) || !objek(x.bagian)) return null;
  const tes = tesSet(x.set);
  if (!tes) return null;
  const mode = (["penuh", ...URUTAN[tes]] as const).find((m) => m === x.mode);
  if (!mode) return null;
  const versi = adalahVersi(x.versi) ? x.versi : undefined;
  if (tes === "ielts" && !versi) return null;
  const ujian = buatUjian(x.set as string, mode, versi);
  let boleh = true;
  for (const b of urutan(ujian)) {
    if (x.bagian[b] === undefined) {
      boleh = false;
      continue;
    }
    const c = bacaCatatan(x.bagian[b], tes, b);
    // Bagian hanya boleh dimulai setelah semua yang sebelumnya ditutup.
    if (!c || !boleh) return null;
    ujian.bagian[b] = c;
    boleh = c.ditutup !== null;
  }
  return ujian;
};
