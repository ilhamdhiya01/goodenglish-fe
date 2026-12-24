import type {
  BagianIbt,
  KelompokRekaman,
  TugasIbt,
} from "@/lib/simulasi/ibt.types";
import type { IsiBagian } from "@/lib/simulasi/tampilan-itp";

// Teks untuk layar TOEFL iBT.

/** Isi satu set di halaman depan dan halaman set, sama di semua set rilis
 * (dijaga periksaSetIbt). Listening lebih lama di jalur sulit. */
export const ISI_BAGIAN_IBT: Record<BagianIbt, IsiBagian> = {
  reading: {
    nama: "Reading",
    isi: "Lengkapi kata, teks sehari-hari, bacaan akademik",
    soal: 50,
    menit: 30,
  },
  listening: {
    nama: "Listening",
    isi: "Pilih respons, percakapan, pengumuman, kuliah",
    soal: 47,
    menit: 29,
    lama: "25–29 menit",
  },
};

/** Nama jenis tugas di hasil. `pendek` untuk rincian per bagian di ujian
 * penuh. */
export const NAMA_TUGAS_IBT: Record<
  TugasIbt,
  { nama: string; pendek: string }
> = {
  kata: { nama: "Complete the Words", pendek: "Complete the Words" },
  harian: { nama: "Daily Life", pendek: "Daily Life" },
  akademik: { nama: "Academic Passage", pendek: "Academic" },
  respons: { nama: "Choose a Response", pendek: "Response" },
  percakapan: { nama: "Conversation", pendek: "Conversation" },
  pengumuman: { nama: "Announcement", pendek: "Announcement" },
  kuliah: { nama: "Academic Talk", pendek: "Talk" },
};

/** Kepala layar soal di HP. */
export const JUDUL_TUGAS_IBT: Record<TugasIbt, string> = {
  kata: "Complete the Words",
  harian: "Read in Daily Life",
  akademik: "Read an Academic Passage",
  respons: "Choose a Response",
  percakapan: "Listen to a Conversation",
  pengumuman: "Listen to an Announcement",
  kuliah: "Listen to an Academic Talk",
};

/** Kalimat selama dan sesudah rekaman diputar. */
export const REKAMAN_IBT: Record<
  KelompokRekaman["tugas"],
  { dengar: string; nama: string }
> = {
  percakapan: { dengar: "Listen to a conversation", nama: "conversation" },
  pengumuman: { dengar: "Listen to an announcement", nama: "announcement" },
  kuliah: { dengar: "Listen to an academic talk", nama: "talk" },
};

/** Lama Listening modul 2. Rentangnya mencakup kedua jalur, supaya jalurnya
 * tidak ketahuan. */
export const LAMA_DENGAR_2 = "7–11 menit";

/** Contoh suara di cek suara, di folder tiap set. iBT tidak punya audio
 * petunjuk, dan memutar soalnya berarti membocorkannya. */
export const CONTOH_SUARA_IBT = "contoh.mp3";
