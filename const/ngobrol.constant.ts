import type { Kalimat, TopikId } from "@/lib/ngobrol/ngobrol.types";

/** Lama satu obrolan (BE: MAX_SEC di ngobrol.service.ts). */
export const MENIT_NGOBROL = 5;

/** Obrolan yang lebih singkat dari ini tidak mengurangi jatah (BE: QUOTA_SEC). */
export const DETIK_TERHITUNG = 30;

export interface Topik {
  id: TopikId;
  nama: string;
  /** "Coba pakai": kalimat yang bisa dipakai di topik ini. */
  coba: Kalimat[];
}

// Id-nya sama dengan NGOBROL_TOPICS di BE.
export const TOPIK: Topik[] = [
  {
    id: "rutinitas",
    nama: "Rutinitas pagi",
    coba: [
      { en: "I usually … at six.", id: "Saya biasanya … jam enam." },
      { en: "After that, I …", id: "Setelah itu, saya …" },
      { en: "What about you?", id: "Kalau kamu?" },
    ],
  },
  {
    id: "kenalan",
    nama: "Kenalan",
    coba: [
      { en: "I’m from …", id: "Saya dari …" },
      { en: "In my free time, I …", id: "Di waktu luang, saya …" },
      { en: "Nice to meet you!", id: "Senang bertemu denganmu!" },
    ],
  },
  {
    id: "makanan",
    nama: "Makanan",
    coba: [
      { en: "My favorite food is …", id: "Makanan favorit saya …" },
      { en: "It tastes …", id: "Rasanya …" },
      { en: "Have you ever tried …?", id: "Kamu pernah coba …?" },
    ],
  },
  {
    id: "akhir-pekan",
    nama: "Akhir pekan",
    coba: [
      { en: "Last weekend, I …", id: "Akhir pekan lalu, saya …" },
      { en: "I’m going to …", id: "Saya akan …" },
      { en: "It was really fun.", id: "Seru sekali." },
    ],
  },
  {
    id: "pekerjaan",
    nama: "Pekerjaan",
    coba: [
      { en: "I work as a …", id: "Saya bekerja sebagai …" },
      { en: "I’m responsible for …", id: "Tugas saya …" },
      { en: "The hardest part is …", id: "Bagian paling sulit …" },
    ],
  },
  {
    id: "bebas",
    nama: "Bebas",
    coba: [
      { en: "Can we talk about …?", id: "Bisa kita bahas …?" },
      { en: "I think …", id: "Menurut saya …" },
      { en: "How do you say … in English?", id: "Apa bahasa Inggrisnya …?" },
    ],
  },
];

export const namaTopik = (id: TopikId) =>
  TOPIK.find((t) => t.id === id)?.nama ?? "";

/** Berganti tiap hari belajar; "Bebas" hanya kalau dipilih sendiri. */
export const topikHariIni = (hari: number): TopikId =>
  TOPIK[hari % (TOPIK.length - 1)].id;
