import type { GegiMood } from "@/components/brand/Gegi";

import type { Bagian } from "./soal";

export const BAGIAN: Record<Bagian, string> = {
  b: "Tata bahasa dan kosakata",
  r: "Membaca",
  d: "Mendengarkan",
};

/** Wajah Gegi selama soalnya tampil. */
export const WAJAH: Record<Bagian, GegiMood> = {
  b: "biasa",
  r: "berpikir",
  d: "menyimak",
};

/** Contoh di tangga halaman depan, A1 sampai C1. */
export const CONTOH_TANGGA = [
  "Memesan di kafe",
  "Keluhan ke dokter",
  "Interview kerja",
  "Negosiasi gaji",
  "Kabar buruk ke klien",
];

/** Kalimat yang biasanya sudah nyambung di tiap level. Rekamannya milik landing
 * page (public/landing/suara), dijaga __tests__/soal.test.ts. */
export const ARTI = [
  {
    en: "Can I get two lattes?",
    id: "Pesan kopi, kenalan, tanya harga.",
    rekaman: "can-i-get-two-lattes",
  },
  {
    en: "I’ve had a sore throat for three days.",
    id: "Cerita soal diri sendiri dan hal sehari-hari.",
    rekaman: "i-ve-had-a-sore-throat-for-three-days",
  },
  {
    en: "Sure, I’m a backend developer with four years of experience.",
    id: "Ikut interview, menjelaskan pendapat.",
    rekaman: "sure-i-m-a-backend-developer-with-four-years-of-experience",
  },
  {
    en: "I’d like to discuss the compensation, if that’s OK.",
    id: "Negosiasi dan diskusi kerja tanpa banyak jeda.",
    rekaman: "i-d-like-to-discuss-the-compensation-if-that-s-ok",
  },
  {
    en: "We won’t be able to launch on the first of March as planned.",
    id: "Menyampaikan hal rumit dengan nada yang pas.",
    rekaman: "we-won-t-be-able-to-launch-on-the-first-of-march-as-planned",
  },
];

/** Arti hasilnya, menurut level bawah rentang. */
export const ARTI_HASIL = [
  {
    judul: "Dasarnya sudah ada.",
    isi: "Kalimat pendek dan info sederhana sudah bisa kamu tangkap. Yang biasanya masih bikin mentok: cerita soal kemarin dan obrolan yang agak panjang.",
  },
  {
    judul: "Urusan sehari-hari sudah nyambung.",
    isi: "Pesan singkat dan pengumuman sudah bisa kamu ikuti. Yang biasanya masih lepas: email yang panjang dan kalimat pengandaian.",
  },
  {
    judul: "Email dan obrolan kerja sudah bisa kamu ikuti.",
    isi: "Yang biasanya masih lepas: ungkapan yang nggak bisa diartikan kata per kata, dan maksud yang nggak diucapkan terang-terangan.",
  },
  {
    judul: "Maksud yang tersirat pun kamu tangkap.",
    isi: "Tes ini berhenti di C1, jadi kemampuanmu bisa saja lebih tinggi dari ini.",
  },
];

/** Hasil "A1" saja. */
export const BARU_MULAI = {
  judul: "Kamu baru mulai, dan itu bagus.",
  isi: "Ambil dulu kalimat yang dipakai tiap hari: kenalan, pesan makanan, tanya harga. Yang lain menyusul.",
};
