import type { EmpatPilihan } from "@/lib/simulasi/simulasi.types";
import type { BarisToeic, Blok, TigaPilihan } from "@/lib/simulasi/toeic.types";

// Isi satu set IELTS. Listening dipakai kedua versi tes, Reading dibuat dua.
// Nomor soalnya 1–40 di tiap bagian. Susunannya part → kelompok soal → soal.
// Harus lulus periksaSetIelts() sebelum rilis.

export type BagianIelts = "listening" | "reading";

// ── Soal ─────────────────────────────────────────────────────────────────────

interface SoalIelts {
  no: number;
  /** Pembahasan berbahasa Indonesia. */
  bahas: string;
  /**
   * Kutipan persis dari satu baris naskah, satu paragraf, atau satu baris
   * tabel yang membuktikan jawabannya. Hanya boleh "" kalau kuncinya Not
   * given.
   */
  bukti: string;
}

interface DasarKelompok {
  /**
   * Perintah berbahasa Inggris seperti tes asli: "Label the map. Choose the
   * correct letter, A–G." Di isian tanpa batas katanya: kalimat itu dibuat dari
   * `batas` (perintahKelompok di soal-ielts.ts).
   */
  perintah: string;
  /** Hanya di part Reading yang teksnya lebih dari satu: indeks teks yang
   * ditanyakan, mulai 0. */
  teks?: number;
}

/** Pilihan ganda satu jawaban: 3 pilihan di Listening, 4 di Reading. */
export interface KelompokPilihan extends DasarKelompok {
  bentuk: "pilihan";
  soal: (SoalIelts & {
    tanya: string;
    pilihan: TigaPilihan | EmpatPilihan;
    /** Indeks jawaban benar, 0 = A. */
    kunci: 0 | 1 | 2 | 3;
    /** Kenapa tiap pilihan salah; "" untuk kuncinya. */
    kenapaSalah: TigaPilihan | EmpatPilihan;
  })[];
}

export type LimaPilihan = [string, string, string, string, string];

/** Pilih DUA dari lima. Satu kelompok = satu pertanyaan bernomor dua. */
export interface KelompokDua extends DasarKelompok {
  bentuk: "dua";
  /** Dua nomor berurutan. */
  no: [number, number];
  tanya: string;
  pilihan: LimaPilihan;
  /** Indeks kedua jawaban benar. */
  kunci: [number, number];
  /** "" untuk kedua kuncinya. */
  kenapaSalah: LimaPilihan;
  bahas: string;
  /** Kutipan untuk kunci pertama dan kedua. */
  bukti: [string, string];
}

/**
 * Mencocokkan dengan satu daftar pilihan bersama. "Judul" memakai angka i, ii,
 * iii; yang lain huruf A, B, C.
 */
export interface KelompokCocok extends DasarKelompok {
  bentuk: "cocok";
  /**
   * "Informasi" = paragraf mana yang memuatnya. "Kotak kata" = ringkasan dengan
   * daftar kata. "Pernyataan" = daftar lain (tempat, benda, pendapat).
   */
  jenis:
    | "Judul"
    | "Informasi"
    | "Nama"
    | "Akhir kalimat"
    | "Kotak kata"
    | "Pernyataan";
  /** Isi daftarnya. "paragraf" = huruf paragraf teksnya; teks itu harus
   * `berhuruf`. */
  pilihan: string[] | "paragraf";
  /** Satu pilihan boleh menjadi jawaban lebih dari satu soal. */
  bolehUlang: boolean;
  /**
   * Per pilihan: kenapa bukan jawaban soal mana pun; "" untuk pilihan yang
   * menjadi kunci salah satu soal.
   */
  kenapaSalah: string[];
  /** Hanya "Kotak kata": ringkasannya, tempat kosongnya "___" urut nomor. */
  isi?: Blok[];
  /** `tanya`: "Paragraph A", nama, awal kalimat; "" di "Kotak kata". `kunci`:
   * indeks di daftarnya, mulai 0. */
  soal: (SoalIelts & { tanya: string; kunci: number })[];
}

/** Denah atau diagram dengan huruf; tiap soal satu tempat. */
export interface KelompokDenah extends DasarKelompok {
  bentuk: "denah";
  denah: Denah;
  /** Per huruf, seperti di KelompokCocok. Satu huruf hanya untuk satu soal. */
  kenapaSalah: string[];
  /** `kunci`: indeks di `denah.huruf`. */
  soal: (SoalIelts & { tanya: string; kunci: number })[];
}

/** True/False/Not given, atau Yes/No/Not given untuk pendapat penulis. */
export interface KelompokBenar extends DasarKelompok {
  bentuk: "benar";
  jenis: "True/False" | "Yes/No";
  /** `kunci`: 0 = True atau Yes, 1 = False atau No, 2 = Not given. */
  soal: (SoalIelts & { tanya: string; kunci: 0 | 1 | 2 })[];
}

/** "NO MORE THAN TWO WORDS AND/OR A NUMBER" = { kata: 2, angka: true }. */
export interface BatasKata {
  kata: 1 | 2 | 3;
  angka: boolean;
}

/** Satu tempat kosong yang diisi dengan mengetik. */
export interface SoalKetik extends SoalIelts {
  /**
   * Semua jawaban yang diterima. Yang pertama adalah kuncinya: tampil di
   * pembahasan dan harus tertulis persis di naskah atau teksnya. Sisanya
   * varian: ejaan UK/US, angka dan kata ("15", "fifteen"). Huruf besar dan
   * koma ribuan tidak perlu dibuatkan varian.
   */
  jawaban: string[];
  /**
   * Simbol atau satuan yang sudah tercetak menempel di tempat kosongnya. Boleh
   * ikut diketik: "£ ___" = { sebelum: "£" }, "___ km" = { sesudah: "km" }.
   */
  tercetak?: { sebelum?: string; sesudah?: string };
}

export interface KelompokIsian extends DasarKelompok {
  bentuk: "isian";
  jenis:
    | "Formulir"
    | "Catatan"
    | "Tabel"
    | "Bagan"
    | "Kalimat"
    | "Ringkasan"
    | "Jawaban singkat";
  batas: BatasKata;
  /**
   * Isinya, tempat kosongnya "___" urut nomor. Formulir: blok isian. Bagan:
   * tiap blok satu kotak, urut alirannya. Kalimat dan jawaban singkat: tiap
   * soal satu paragraf; di jawaban singkat "___" di akhir pertanyaannya.
   */
  isi: Blok[];
  soal: SoalKetik[];
}

export type KelompokIelts =
  | KelompokPilihan
  | KelompokDua
  | KelompokCocok
  | KelompokDenah
  | KelompokBenar
  | KelompokIsian;

// ── Denah ────────────────────────────────────────────────────────────────────

/**
 * Denah sebagai data, digambar sebagai SVG. Satuannya sama dengan viewBox;
 * mock memakai 560 × 400. Yang ditulis belakangan digambar di atas.
 */
export interface Denah {
  lebar: number;
  tinggi: number;
  /** "taman" = rumput, "gedung" = lantai. */
  latar: "taman" | "gedung";
  /** Teks alternatif berbahasa Inggris, tanpa membocorkan jawabannya. */
  alt: string;
  /** Ke mana arah utara; kosong kalau tidak dipakai soalnya. */
  utara?: "atas" | "kanan" | "bawah" | "kiri";
  bentuk: BentukDenah[];
  /** Titik tengah kotak huruf, urut A, B, C, sampai paling banyak H. */
  huruf: [x: number, y: number][];
}

export type BentukDenah =
  /** Ruang, bangunan, atau pintu masuk. x dan y = sudut kiri atas. */
  | {
      jenis: "kotak";
      x: number;
      y: number;
      lebar: number;
      tinggi: number;
      /** "gelap" = label putih di atas hitam, seperti "Entrance" di mock. */
      warna: "ruang" | "gelap";
      label?: string;
    }
  /** Danau, kolam, atau pohon. x dan y = titik tengah. */
  | {
      jenis: "bulat";
      x: number;
      y: number;
      rx: number;
      ry: number;
      warna: "air" | "pohon";
      label?: string;
    }
  /** Jalan setapak atau lorong: isi atribut `d` milik <path>. */
  | { jenis: "jalan"; d: string };

// ── Listening ────────────────────────────────────────────────────────────────

/** Satu potong rekaman, didahului pengantar dan waktu membaca soal. */
export interface PotonganDengar {
  /** Dibacakan sebelum waktu membaca: siapa yang bicara dan soal nomor berapa
   * yang harus dibaca. */
  pengantar: { audio: string; teks: string };
  /** Nomor soal pertama dan terakhir yang dijawab potongan ini. */
  nomor: [awal: number, akhir: number];
  audio: string;
  naskah: BarisToeic[];
}

export interface PartDengar {
  /** Dua potong di Part 1–3, satu di Part 4. */
  rekaman: PotonganDengar[];
  kelompok: KelompokIelts[];
}

// ── Reading ──────────────────────────────────────────────────────────────────

export interface TeksBaca {
  judul: string;
  /** Tiap potong di `isi` diberi huruf A, B, C. Wajib kalau soalnya menyebut
   * huruf paragraf. */
  berhuruf?: boolean;
  /** Tiap potong satu paragraf, atau satu pengumuman, jadwal, atau tabel yang
   * tersusun dari blok. */
  isi: (string | Blok[])[];
}

export interface PartBaca {
  /** Lebih dari satu hanya di General Training Part 1 dan 2. */
  teks: TeksBaca[];
  kelompok: KelompokIelts[];
}

// ── Set ──────────────────────────────────────────────────────────────────────

export interface SetIelts {
  id: string;
  /** Hanya untuk set contoh, dalam detik. `baca`, `periksa`, dan `akhir`
   * menggantikan jeda Listening. */
  waktu?: { reading: number; baca: number; periksa: number; akhir: number };
  /** Part 1–4. */
  listening: PartDengar[];
  /** Part 1–3. */
  readingAcademic: PartBaca[];
  readingUmum: PartBaca[];
}
