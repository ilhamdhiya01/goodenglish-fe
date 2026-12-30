import type { Keadaan, ModeTeks, Pengaturan } from "./ngobrol.types";

// Teks layar obrolan, satu tempat untuk semua keadaan.

interface TampilanKeadaan {
  status: string;
  /** Kalimat di bawah status. `sentuh` = HP dan tablet, `tombol` = desktop. */
  petunjuk: string | { sentuh: string; tombol: string };
  /** Bola suara: AI bersuara, menunggu, atau diam. */
  bola: "bicara" | "tunggu" | "diam";
  /** Nama bola sebagai tombol; kosong = tidak bisa ditekan. */
  ketuk?: string;
}

export const KEADAAN: Record<Keadaan, TampilanKeadaan> = {
  sambung: {
    status: "Menyambungkan",
    petunjuk: "Waktu baru jalan setelah AI menyapa.",
    bola: "tunggu",
  },
  ai: {
    status: "AI bicara",
    petunjuk: {
      sentuh: "Mau menyela? Bicara saja, atau ketuk bolanya.",
      tombol: "Mau menyela? Bicara saja, atau tekan Spasi.",
    },
    bola: "bicara",
    ketuk: "Sela AI",
  },
  ulang: {
    status: "Diulangi",
    petunjuk: {
      sentuh: "Mau langsung menjawab? Ketuk bolanya dulu.",
      tombol: "Mau langsung menjawab? Tekan Spasi dulu.",
    },
    bola: "bicara",
    ketuk: "Berhenti dan jawab",
  },
  siap: {
    status: "Giliranmu",
    petunjuk: "Bicara saja, AI mendengarkan.",
    bola: "diam",
  },
  aku: {
    status: "Giliranmu",
    petunjuk: {
      sentuh: "Sudah selesai? Diam sebentar, atau ketuk bolanya.",
      tombol: "Sudah selesai? Diam sebentar, atau tekan Spasi.",
    },
    bola: "diam",
    ketuk: "Selesai bicara",
  },
  ramai: {
    status: "Giliranmu",
    petunjuk: {
      sentuh: "Tempatmu ramai? Ketuk bolanya kalau sudah selesai.",
      tombol: "Tempatmu ramai? Tekan Spasi kalau sudah selesai.",
    },
    bola: "diam",
    ketuk: "Selesai bicara",
  },
  pikir: {
    status: "AI berpikir",
    petunjuk: "Belum selesai? Lanjut bicara saja.",
    bola: "tunggu",
  },
  lama: {
    status: "Giliranmu",
    petunjuk: {
      sentuh: "Santai saja. Masih bingung? Ketuk Bantu aku.",
      tombol: "Santai saja. Masih bingung? Klik Bantu aku.",
    },
    bola: "diam",
  },
  bisu: {
    status: "Suaramu tidak terdengar",
    petunjuk: {
      sentuh: "Cek earphone, atau dekatkan HP ke mulutmu.",
      tombol: "Cek mikrofon atau earphone yang tersambung.",
    },
    bola: "diam",
  },
  akhir: {
    status: "AI bicara",
    petunjuk: "Jawab satu pertanyaan terakhir, lalu obrolannya selesai.",
    bola: "bicara",
    ketuk: "Sela AI",
  },
  jeda: {
    status: "Dijeda",
    petunjuk: "Mikrofon mati dan waktu berhenti.",
    bola: "diam",
    ketuk: "Lanjut ngobrol",
  },
  "jeda-otomatis": {
    status: "Dijeda",
    petunjuk: "Kamu lama diam, jadi obrolannya dijeda. Waktu berhenti.",
    bola: "diam",
    ketuk: "Lanjut ngobrol",
  },
  lanjut: {
    status: "Menyambungkan",
    petunjuk: "Waktu jalan lagi setelah AI bicara.",
    bola: "tunggu",
  },
  putus: {
    status: "Sambungan putus",
    petunjuk: "Sedang dicoba lagi. Waktu berhenti dan obrolanmu aman.",
    bola: "tunggu",
  },
};

/** Obrolannya berhenti: tombolnya hanya lanjut dan akhiri. */
export const berhenti = (k: Keadaan) =>
  k === "jeda" || k === "jeda-otomatis" || k === "lanjut" || k === "putus";

/** "4 menit"; di menit terakhir "0:45". */
export const teksSisa = (detik: number) =>
  detik >= 60
    ? `${Math.ceil(detik / 60)} menit`
    : `0:${String(Math.max(0, Math.floor(detik))).padStart(2, "0")}`;

/** "4 mnt 05 dtk", atau "20 dtk". */
export const teksLama = (detik: number) => {
  const m = Math.floor(detik / 60);
  const s = detik % 60;
  return m ? `${m} mnt ${String(s).padStart(2, "0")} dtk` : `${s} dtk`;
};

/** "Sisa 3 obrolan minggu ini"; kosong kalau tanpa batas. */
/** `coba`: jatahnya untuk seluruh masa coba gratis, bukan seminggu. */
export const teksJatah = (sisa: number | null, coba = false) =>
  sisa === null
    ? ""
    : `Sisa ${sisa} obrolan ${coba ? "selama coba gratis" : "minggu ini"}`;

const TEKS: Record<ModeTeks, string> = {
  inggris: "teks Inggris tampil",
  arti: "teks dan artinya tampil",
  sembunyi: "teks disembunyikan",
};
export const teksPengaturan = (p: Pengaturan) =>
  `AI menunggu ${p.tunggu} detik · ${TEKS[p.teks]}`;

const HARI_MS = 86_400_000;
/** "Hari ini", "Kemarin", atau "25 Des", menurut kalender perangkat. */
export const teksHari = (iso: string, kini = new Date()) => {
  const d = new Date(iso);
  const awal = (x: Date) =>
    Date.UTC(x.getFullYear(), x.getMonth(), x.getDate());
  const selisih = Math.round((awal(kini) - awal(d)) / HARI_MS);
  if (selisih === 0) return "Hari ini";
  if (selisih === 1) return "Kemarin";
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
};
