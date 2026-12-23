import { SET_CONTOH_ITP, SET_ITP } from "@/lib/simulasi/daftar-set";
import {
  bolehJawab,
  type JadwalListening,
  waktuBagian,
} from "@/lib/simulasi/jadwal-itp";
import type { BagianItp, SetItp } from "@/lib/simulasi/simulasi.types";

// Mesin ujian: fungsi murni, waktu dalam milidetik dan "sekarang" selalu
// diberikan. Fungsi yang ditolak mengembalikan ujian yang sama.

/** Set contoh pertama untuk tes, bukan soal rilis. */
export const ID_CONTOH = "contoh-itp";

export type Mode = "penuh" | BagianItp;
export type Pilihan = 0 | 1 | 2 | 3;
export type Jawaban = Partial<Record<number, Pilihan>>;

export interface CatatanBagian {
  mulai: number;
  /** Waktu habisnya, bukan sisa detik. */
  selesai: number;
  /** Kapan ditutup; sama dengan `selesai` kalau waktunya habis. */
  ditutup: number | null;
  /** Terakhir aplikasi terbuka, untuk layar "Audio terus berjalan". */
  terlihat: number;
  /** Nomor soal → pilihan. */
  jawaban: Jawaban;
}

export interface Ujian {
  set: string;
  mode: Mode;
  bagian: Partial<Record<BagianItp, CatatanBagian>>;
}

export type Keadaan =
  /** Belum mulai atau sedang istirahat; `bagian` = yang berikutnya. */
  | { status: "siap"; bagian: BagianItp }
  | { status: "berjalan"; bagian: BagianItp; sisa: number }
  | { status: "selesai" };

const URUTAN: BagianItp[] = ["listening", "structure", "reading"];

export const bagianUjian = (mode: Mode): BagianItp[] =>
  mode === "penuh" ? URUTAN : [mode];

export const buatUjian = (set: string, mode: Mode): Ujian => ({
  set,
  mode,
  bagian: {},
});

/** Semua bagiannya sudah ditutup. */
export const sudahSelesai = (ujian: Ujian): boolean =>
  bagianUjian(ujian.mode).every((b) => !!ujian.bagian[b]?.ditutup);

/** Sudah ada bagian yang dimulai, jadi membuangnya berarti kehilangan jawaban. */
export const sudahDimulai = (ujian: Ujian): boolean =>
  Object.keys(ujian.bagian).length > 0;

/** Jawaban tiap bagian yang sudah dimulai. */
export const jawabanUjian = (
  ujian: Ujian,
): Partial<Record<BagianItp, Jawaban>> =>
  Object.fromEntries(
    Object.entries(ujian.bagian).map(([b, c]) => [b, c.jawaban]),
  );

const ubahBagian = (
  ujian: Ujian,
  bagian: BagianItp,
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
  bagianUjian(ujian.mode).find((b) => ujian.bagian[b]?.ditutup === null);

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
  const bagian = bagianUjian(u.mode).find((b) => !u.bagian[b]?.ditutup);
  if (!bagian) return { status: "selesai" };
  const c = u.bagian[bagian];
  if (!c) return { status: "siap", bagian };
  // Jam yang dimundurkan tidak menambah waktu di layar.
  const sisa = Math.min(c.selesai - now, c.selesai - c.mulai);
  return { status: "berjalan", bagian, sisa };
};

/** Memulai bagian berikutnya. Waktunya baru berjalan dari sini. */
export const mulaiBagian = (ujian: Ujian, set: SetItp, now: number): Ujian => {
  const u = tutupYangHabis(ujian, now);
  const k = keadaan(u, now);
  if (k.status !== "siap" || set.id !== u.set) return u;
  return ubahBagian(u, k.bagian, {
    mulai: now,
    selesai: now + waktuBagian(set, k.bagian),
    ditutup: null,
    terlihat: now,
    jawaban: {},
  });
};

/**
 * Menyimpan satu jawaban. Di Listening `jadwal` wajib ada: soal yang sudah
 * lewat atau belum tampil ditolak.
 */
export const jawab = (
  ujian: Ujian,
  bagian: BagianItp,
  no: number,
  pilihan: Pilihan,
  now: number,
  jadwal: JadwalListening | null = null,
): Ujian => {
  const u = tutupYangHabis(ujian, now);
  if (terbuka(u) !== bagian) return u;
  const c = u.bagian[bagian]!;
  if (
    bagian === "listening" &&
    !(jadwal && bolehJawab(jadwal, no, now - c.mulai))
  )
    return u;
  return ubahBagian(u, bagian, { jawaban: { ...c.jawaban, [no]: pilihan } });
};

/**
 * Menutup bagian sebelum waktunya habis. Listening tidak bisa, karena
 * soalnya berganti sendiri sampai akhir.
 */
export const selesaikanBagian = (
  ujian: Ujian,
  bagian: BagianItp,
  now: number,
): Ujian => {
  const u = tutupYangHabis(ujian, now);
  if (bagian === "listening" || terbuka(u) !== bagian) return u;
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

const bacaCatatan = (x: unknown): CatatanBagian | null => {
  if (!objek(x) || !objek(x.jawaban)) return null;
  const { mulai, selesai, ditutup, terlihat } = x;
  if (!angka(mulai) || !angka(selesai) || !angka(terlihat)) return null;
  if (selesai <= mulai || !(ditutup === null || angka(ditutup))) return null;
  // Satu jawaban yang rusak tidak membuang jawaban lainnya.
  const jawaban = Object.fromEntries(
    Object.entries(x.jawaban).filter(
      ([no, p]) => /^[1-9]\d*$/.test(no) && [0, 1, 2, 3].includes(p as number),
    ),
  ) as Jawaban;
  return { mulai, selesai, ditutup, terlihat, jawaban };
};

/** Ujian dari penyimpanan; null kalau rusak atau setnya tidak dikenal. */
export const bacaUjian = (x: unknown): Ujian | null => {
  if (!objek(x) || !objek(x.bagian)) return null;
  const set = [...SET_ITP, ...SET_CONTOH_ITP].find((s) => s.id === x.set)?.id;
  const mode = (["penuh", ...URUTAN] as const).find((m) => m === x.mode);
  if (!set || !mode) return null;
  const ujian = buatUjian(set, mode);
  let boleh = true;
  for (const b of bagianUjian(mode)) {
    if (x.bagian[b] === undefined) {
      boleh = false;
      continue;
    }
    const c = bacaCatatan(x.bagian[b]);
    // Bagian hanya boleh dimulai setelah semua yang sebelumnya ditutup.
    if (!c || !boleh) return null;
    ujian.bagian[b] = c;
    boleh = c.ditutup !== null;
  }
  return ujian;
};
