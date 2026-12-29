import { type SetTes, tesSet } from "@/lib/simulasi/daftar-set";
import {
  adalahJalur,
  adalahVersi,
  type Jalur,
  type Tes,
  type Versi,
} from "@/lib/simulasi/data";
import type { BagianIbt, SetIbt } from "@/lib/simulasi/ibt.types";
import type { BagianAi, BagianIelts } from "@/lib/simulasi/ielts.types";
import {
  bolehJawab,
  jadwalDari,
  type SumberJadwal,
} from "@/lib/simulasi/jadwal";
import { waktuReadingIbt } from "@/lib/simulasi/jadwal-ibt";
import { waktuBagianIelts } from "@/lib/simulasi/jadwal-ielts";
import { waktuBagian } from "@/lib/simulasi/jadwal-itp";
import { waktuBagianToeic } from "@/lib/simulasi/jadwal-toeic";
import { bersihkanKetikan, bersihkanTulisan } from "@/lib/simulasi/ketik";
import type { BagianItp, BagianTes } from "@/lib/simulasi/simulasi.types";
import { jalurDari, type Modul, nomorIbt } from "@/lib/simulasi/soal-ibt";
import {
  bacaSorotan,
  type KunciTeks,
  type Sorotan,
} from "@/lib/simulasi/sorotan";
import type { BagianToeic } from "@/lib/simulasi/toeic.types";
import {
  bacaSusunan,
  NO_DISKUSI,
  NO_EMAIL,
  type TahapTulis,
  tahapTulis,
  waktuTulisIbt,
} from "@/lib/simulasi/tulis-bicara-ibt";

// Mesin ujian: fungsi murni, waktu dalam milidetik dan "sekarang" selalu
// diberikan. Fungsi yang ditolak mengembalikan ujian yang sama. Dipakai semua
// tes; tesnya diketahui dari id setnya.

/** Set contoh pertama untuk tes, bukan soal rilis. */
export const ID_CONTOH = "contoh-itp";

export type Mode = "penuh" | BagianTes;
export type Pilihan = 0 | 1 | 2 | 3;
/** IELTS: indeks pilihan di daftar yang bisa lebih dari empat, atau ketikan.
 * iBT: 0–3, atau huruf yang hilang di Complete the Words.
 * Writing: nomor tugas → tulisannya; Build a Sentence → urutan potongannya
 * (bacaSusunan). Speaking: nomor pertanyaan yang sudah
 * selesai → lama rekamannya dalam detik. */
export type IsiJawaban = number | string;
export type Jawaban = Partial<Record<number, IsiJawaban>>;
/** Jawaban ITP dan TOEIC. */
export type JawabanPilihan = Partial<Record<number, Pilihan>>;

/** iBT Reading dan Listening: keadaan kedua modulnya. */
export interface CatatanModul {
  /** Nomor soal terakhir di modul 1. */
  akhir1: number;
  /** Kapan modul 1 ditutup; null selama masih dikerjakan. Sejak itu jawabannya
   * tidak bisa berubah. */
  tutup1: number | null;
  /** Kosong sampai modul 2 dimulai. Jalurnya dihitung sekali di situ. */
  dua?: { jalur: Jalur; mulai: number };
  /** Listening: nomor soal → kapan Next ditekan, milidetik sejak `mulai`
   * bagiannya. */
  next: Partial<Record<number, number>>;
}

/** iBT Writing: tiga tugas, masing-masing dengan jamnya sendiri. Jam tugas
 * berikutnya langsung berjalan begitu yang sebelumnya ditutup. */
export interface CatatanTulis {
  /** Soal yang terbuka (NOMOR_TULIS). Hanya bisa maju. */
  no: number;
  /** Kapan jam tugas ini mulai. */
  mulai: number;
  /** Milidetik tiap tugas. */
  lama: [number, number, number];
}

export interface CatatanBagian {
  mulai: number;
  /** Waktu habisnya, bukan sisa detik. TANPA_BATAS di Speaking. Di iBT: habisnya
   * modul atau tugas Writing yang sedang atau terakhir dikerjakan. */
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
  /** Selalu ada di iBT Reading dan Listening. */
  modul?: CatatanModul;
  /** Selalu ada di iBT Writing. */
  tulis?: CatatanTulis;
}

/** Speaking tidak punya waktu keseluruhan: waktunya per pertanyaan. Angka,
 * bukan Infinity, supaya bisa disimpan. */
export const TANPA_BATAS = 8.64e15;

export interface Ujian {
  /** Kapan dibuat: mengenali ujian yang sama di dua perangkat. Kosong di ujian
   * dari versi lama. */
  dibuat?: number;
  /** Terakhir berubah, selain `terlihat`. */
  diubah?: number;
  set: string;
  mode: Mode;
  /** Selalu ada di IELTS. */
  versi?: Versi;
  bagian: Partial<Record<BagianTes, CatatanBagian>>;
}

export type Keadaan =
  /** Belum mulai atau sedang istirahat; `bagian` = yang berikutnya. `modul` 2 =
   * di antara kedua modul iBT. */
  | { status: "siap"; bagian: BagianTes; modul?: 2 }
  /** `modul` hanya ada di iBT Reading dan Listening, `tahap` (tugas ke berapa)
   * di iBT Writing; `sisa` lalu hanya untuk modul atau tugas itu. */
  | {
      status: "berjalan";
      bagian: BagianTes;
      sisa: number;
      modul?: Modul;
      tahap?: TahapTulis;
    }
  | { status: "selesai" };

const URUTAN: Record<Tes, BagianTes[]> = {
  itp: ["listening", "structure", "reading"],
  toeic: ["listening", "reading"],
  ielts: ["listening", "reading", "writing", "speaking"],
  ibt: ["reading", "listening", "writing", "speaking"],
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

/** Modul 1 sudah ditutup dan modul 2 belum dimulai: waktunya tidak berjalan. */
const antarModul = ({ modul }: CatatanBagian) =>
  !!modul && modul.tutup1 !== null && !modul.dua;

const modulBerjalan = ({ modul }: CatatanBagian): Modul | undefined =>
  modul && (modul.dua ? 2 : 1);

const tahapBerjalan = ({ tulis }: CatatanBagian): TahapTulis | undefined =>
  tulis && tahapTulis(tulis.no);

/** Bagian yang waktunya sedang berjalan. */
const terbuka = (ujian: Ujian) =>
  urutan(ujian).find((b) => {
    const c = ujian.bagian[b];
    return c?.ditutup === null && !antarModul(c);
  });

/** Menutup bagian yang terbuka, atau hanya modul 1 atau tugas Writing-nya kalau
 * masih ada sesudahnya. */
const tutup = (ujian: Ujian, bagian: BagianTes, kapan: number): Ujian => {
  const { modul, tulis } = ujian.bagian[bagian]!;
  if (tulis && tulis.no < NO_DISKUSI) {
    const no = tulis.no < NO_EMAIL ? NO_EMAIL : NO_DISKUSI;
    // Jam yang dimundurkan tidak memajukan mulainya.
    const mulai = Math.max(kapan, tulis.mulai);
    return ubahBagian(ujian, bagian, {
      selesai: mulai + tulis.lama[tahapTulis(no) - 1],
      tulis: { ...tulis, no, mulai },
    });
  }
  return ubahBagian(
    ujian,
    bagian,
    modul?.tutup1 === null
      ? { modul: { ...modul, tutup1: kapan } }
      : { ditutup: kapan },
  );
};

/**
 * Menutup bagian (di iBT: modul atau tugas Writing) yang waktunya sudah lewat.
 * Penutupannya dicatat, jadi tetap tertutup walaupun jam perangkat dimundurkan.
 */
export const tutupYangHabis = (ujian: Ujian, now: number): Ujian => {
  const b = terbuka(ujian);
  if (!b) return ujian;
  const { selesai } = ujian.bagian[b]!;
  // Diulang: tugas Writing berikutnya bisa juga sudah habis.
  return now >= selesai ? tutupYangHabis(tutup(ujian, b, selesai), now) : ujian;
};

/** Sisa waktu bagian, modul, atau tugas Writing yang berjalan. */
export const sisaWaktu = (c: CatatanBagian, now = Date.now()): number => {
  // Jam yang dimundurkan tidak menambah waktu di layar.
  const mulai = c.modul?.dua?.mulai ?? c.tulis?.mulai ?? c.mulai;
  return Math.min(c.selesai - now, c.selesai - mulai);
};

export const keadaan = (ujian: Ujian, now: number): Keadaan => {
  const u = tutupYangHabis(ujian, now);
  const bagian = urutan(u).find((b) => !u.bagian[b]?.ditutup);
  if (!bagian) return { status: "selesai" };
  const c = u.bagian[bagian];
  if (!c) return { status: "siap", bagian };
  if (antarModul(c)) return { status: "siap", bagian, modul: 2 };
  const modul = modulBerjalan(c);
  const tahap = tahapBerjalan(c);
  return {
    status: "berjalan",
    bagian,
    sisa: sisaWaktu(c, now),
    ...(modul && { modul }),
    ...(tahap && { tahap }),
  };
};

const lamaJadwal = (jadwal: SumberJadwal, c: CatatanBagian) =>
  jadwalDari(jadwal, c)!.langkah.at(-1)!.selesai;

/** Memulai modul 1, atau modul 2 kalau modul 1-nya sudah ditutup. */
const mulaiModul = (
  ujian: Ujian,
  set: SetIbt,
  bagian: BagianIbt,
  now: number,
  jadwal: SumberJadwal | null,
): Ujian => {
  if (bagian === "listening" && !jadwal) return ujian;
  const lama = ujian.bagian[bagian];
  // Jam yang dimundurkan tidak membuat modul 2 mulai sebelum modul 1 ditutup.
  const mulai = Math.max(now, lama?.modul?.tutup1 ?? 0);
  const c: CatatanBagian = {
    mulai,
    ditutup: null,
    jawaban: {},
    selesai: mulai,
    ...lama,
    terlihat: mulai,
    modul: lama?.modul
      ? {
          ...lama.modul,
          dua: { jalur: jalurDari(set, bagian, lama.jawaban), mulai },
        }
      : {
          akhir1: nomorIbt(set[bagian].modul1).at(-1)!,
          tutup1: null,
          next: {},
        },
  };
  return ubahBagian(ujian, bagian, {
    ...c,
    selesai:
      bagian === "reading"
        ? mulai + waktuReadingIbt(set, modulBerjalan(c)!)
        : c.mulai + lamaJadwal(jadwal!, c),
  });
};

/**
 * Memulai bagian berikutnya, atau modul 2 iBT. Waktunya baru berjalan dari sini. Di Listening
 * TOEIC, IELTS, dan iBT `jadwal` wajib ada, karena lamanya mengikuti audionya.
 */
export const mulaiBagian = (
  ujian: Ujian,
  set: SetTes,
  now: number,
  sumber: SumberJadwal | null = null,
): Ujian => {
  const u = tutupYangHabis(ujian, now);
  const k = keadaan(u, now);
  if (k.status !== "siap" || set.id !== u.set) return u;
  const ibt = "writing" in set ? set : null;
  if (ibt && (k.bagian === "reading" || k.bagian === "listening"))
    return mulaiModul(u, ibt, k.bagian, now, sumber);
  const lama = ibt && k.bagian === "writing" ? waktuTulisIbt(ibt) : null;
  // Hanya jadwal iBT yang berupa fungsi.
  const jadwal = typeof sumber === "function" ? null : sumber;
  const waktu =
    "structure" in set
      ? waktuBagian(set, k.bagian as BagianItp)
      : "part1" in set
        ? waktuBagianToeic(set, k.bagian as BagianToeic, jadwal)
        : "readingAcademic" in set
          ? waktuBagianIelts(set, k.bagian as BagianIelts | BagianAi, jadwal)
          : (lama?.[0] ?? TANPA_BATAS);
  if (waktu === null) return u;
  return ubahBagian(u, k.bagian, {
    mulai: now,
    selesai: Math.min(now + waktu, TANPA_BATAS),
    ditutup: null,
    terlihat: now,
    jawaban: {},
    ...(lama && { tulis: { no: 1, mulai: now, lama } }),
  });
};

/** Rekaman paling lama 2 menit, dengan sedikit kelonggaran. */
const DETIK_MAKS = 130;

/**
 * Yang boleh disimpan dari satu jawaban; undefined kalau rusak atau kosong.
 * ITP dan TOEIC hanya 0–3; iBT juga huruf di Complete the Words. Indeks di luar daftar soalnya tidak diperiksa di
 * sini, dan nanti dinilai salah.
 */
const bacaJawaban = (
  x: unknown,
  tes: Tes,
  bagian: BagianTes,
  no: number,
): IsiJawaban | undefined => {
  if (tes === "ibt" && bagian === "writing" && no < NO_EMAIL)
    return bacaSusunan(x);
  if (bagian === "writing")
    return typeof x === "string" ? bersihkanTulisan(x) || undefined : undefined;
  if (bagian === "speaking")
    return angka(x) && x >= 0 && x <= DETIK_MAKS ? x : undefined;
  if (typeof x === "string")
    return tes === "ielts" || tes === "ibt"
      ? bersihkanKetikan(x) || undefined
      : undefined;
  const maks = tes === "ielts" ? 25 : 3;
  return Number.isInteger(x) && (x as number) >= 0 && (x as number) <= maks
    ? (x as number)
    : undefined;
};

/**
 * Menyimpan satu jawaban; null atau ketikan kosong menghapusnya. Di Listening `jadwal` wajib ada: soal yang sudah
 * lewat atau belum tampil ditolak. Di iBT soal dari modul lain, dan soal Writing
 * selain yang terbuka, juga ditolak. Pertanyaan Speaking iBT yang sudah direkam
 * tidak bisa diganti.
 */
export const jawab = (
  ujian: Ujian,
  bagian: BagianTes,
  no: number,
  isi: IsiJawaban | null,
  now: number,
  jadwal: SumberJadwal | null = null,
): Ujian => {
  const u = tutupYangHabis(ujian, now);
  if (terbuka(u) !== bagian) return u;
  const c = u.bagian[bagian]!;
  if (
    bagian === "listening" &&
    !(jadwal && bolehJawab(jadwalDari(jadwal, c)!, no, now - c.mulai))
  )
    return u;
  if (c.modul && no > c.modul.akhir1 !== !!c.modul.dua) return u;
  if (c.tulis && no !== c.tulis.no) return u;
  const tes = tesSet(u.set)!;
  if (tes === "ibt" && bagian === "speaking" && no in c.jawaban) return u;
  const jawaban = { ...c.jawaban };
  const baru = bacaJawaban(isi, tes, bagian, no);
  if (baru === undefined) delete jawaban[no];
  else jawaban[no] = baru;
  return ubahBagian(u, bagian, { jawaban });
};

/**
 * Next di iBT Listening: jam soal ini berhenti dan yang sesudahnya langsung
 * mulai. Ditolak kalau jam soal ini tidak sedang berjalan, jadi tidak bisa
 * melompati audio atau ditekan dua kali. Di soal terakhir modulnya ditutup.
 */
export const lanjutSoal = (
  ujian: Ujian,
  no: number,
  now: number,
  jadwal: SumberJadwal,
): Ujian => {
  const u = tutupYangHabis(ujian, now);
  const c = u.bagian.listening;
  if (!c?.modul || terbuka(u) !== "listening") return u;
  const next = now - c.mulai;
  if (!bolehJawab(jadwalDari(jadwal, c)!, no, next)) return u;
  const modul = { ...c.modul, next: { ...c.modul.next, [no]: next } };
  const selesai = c.mulai + lamaJadwal(jadwal, { ...c, modul });
  return tutupYangHabis(ubahBagian(u, "listening", { modul, selesai }), now);
};

/**
 * Next di Build a Sentence: soal ini tidak bisa dibuka lagi. Ditolak kalau bukan
 * soal yang terbuka, jadi tidak bisa ditekan dua kali. Soal terakhirnya ditutup
 * selesaikanBagian.
 */
export const lanjutSusun = (ujian: Ujian, no: number, now: number): Ujian => {
  const u = tutupYangHabis(ujian, now);
  const tulis = u.bagian.writing?.tulis;
  if (!tulis || terbuka(u) !== "writing") return u;
  if (no !== tulis.no || no + 1 >= NO_EMAIL) return u;
  return ubahBagian(u, "writing", { tulis: { ...tulis, no: no + 1 } });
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
 * Menutup bagian sebelum waktunya habis. Di iBT `tahap` wajib (kecuali
 * Speaking): modul atau tugas Writing yang mau ditutup, supaya konfirmasi yang
 * terlambat tidak menutup yang sesudahnya. Listening ITP, TOEIC, dan iBT tidak bisa,
 * karena soalnya berganti sendiri sampai akhir; Listening IELTS baru bisa
 * setelah audio terakhir, dan `jadwal` wajib ada.
 */
export const selesaikanBagian = (
  ujian: Ujian,
  bagian: BagianTes,
  now: number,
  jadwal: SumberJadwal | null = null,
  tahap?: TahapTulis,
): Ujian => {
  const u = tutupYangHabis(ujian, now);
  if (terbuka(u) !== bagian) return u;
  const c = u.bagian[bagian]!;
  if ((modulBerjalan(c) ?? tahapBerjalan(c)) !== tahap) return u;
  const sejak =
    bagian === "listening"
      ? (jadwalDari(jadwal, c)?.bolehSelesai ?? Infinity)
      : -Infinity;
  if (now - c.mulai < sejak) return u;
  return tutup(u, bagian, now);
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

const bacaModul = (x: unknown): CatatanModul | null => {
  if (!objek(x) || !angka(x.akhir1) || !objek(x.next)) return null;
  const { akhir1, tutup1, dua } = x;
  if (!(tutup1 === null || angka(tutup1))) return null;
  const next = Object.fromEntries(
    Object.entries(x.next).filter(([, kapan]) => angka(kapan)),
  ) as CatatanModul["next"];
  if (dua === undefined) return { akhir1, tutup1, next };
  if (!objek(dua) || !adalahJalur(dua.jalur) || !angka(dua.mulai)) return null;
  // Modul 2 hanya bisa dimulai setelah modul 1 ditutup.
  if (tutup1 === null) return null;
  return { akhir1, tutup1, dua: { jalur: dua.jalur, mulai: dua.mulai }, next };
};

const bacaTulis = (x: unknown): CatatanTulis | null => {
  if (!objek(x) || !angka(x.mulai) || !Array.isArray(x.lama)) return null;
  const { no, mulai, lama } = x;
  if (
    !Number.isInteger(no) ||
    (no as number) < 1 ||
    (no as number) > NO_DISKUSI
  )
    return null;
  // Tidak ada lama yang nol, jadi tutupYangHabis pasti berhenti.
  if (lama.length !== 3 || !lama.every((n) => angka(n) && n > 0)) return null;
  return { no: no as number, mulai, lama: lama as CatatanTulis["lama"] };
};

const bacaCatatan = (
  x: unknown,
  tes: Tes,
  bagian: BagianTes,
): CatatanBagian | null => {
  if (!objek(x) || !objek(x.jawaban)) return null;
  const { mulai, selesai, ditutup, terlihat } = x;
  if (!angka(mulai) || !angka(selesai) || !angka(terlihat)) return null;
  if (selesai <= mulai || !(ditutup === null || angka(ditutup))) return null;
  const bermodul =
    tes === "ibt" && (bagian === "reading" || bagian === "listening");
  const modul = bermodul ? bacaModul(x.modul) : null;
  if (bermodul && (!modul || (ditutup !== null && !modul.dua))) return null;
  const bertugas = tes === "ibt" && bagian === "writing";
  const tulis = bertugas ? bacaTulis(x.tulis) : null;
  if (bertugas && !tulis) return null;
  // Satu jawaban yang rusak tidak membuang jawaban lainnya.
  const jawaban = Object.fromEntries(
    Object.entries(x.jawaban).flatMap(([no, isi]) => {
      const j = /^[1-9]\d*$/.test(no)
        ? bacaJawaban(isi, tes, bagian, Number(no))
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
    ...(modul && { modul }),
    ...(tulis && { tulis }),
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
  const ujian: Ujian = {
    ...buatUjian(x.set as string, mode, versi),
    ...(angka(x.dibuat) && { dibuat: x.dibuat }),
    ...(angka(x.diubah) && { diubah: x.diubah }),
  };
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
