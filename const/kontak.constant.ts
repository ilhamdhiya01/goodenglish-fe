/** Nomor WhatsApp admin dalam format internasional tanpa "+". Dipakai landing
 * page dan tombol "Hubungi admin" di Simulasi. */
export const WA_ADMIN = "6287729175496";

/** Harga di landing page. `normal` adalah harga setelah `HARGA_SAMPAI`. */
export const PAKET = {
  basic: { nama: "Basic", harga: "Rp35 ribu", normal: "Rp75 ribu" },
  premium: {
    nama: "Premium",
    harga: "Rp55 ribu",
    normal: "Rp120 ribu",
    total: "Rp55.000",
  },
};
/** Harga peluncuran berlaku sampai tanggal ini. Tidak berganti sendiri: setelah
 * lewat, ubah `harga` dan bagian yang menyebut harga peluncuran. */
export const HARGA_SAMPAI = "31 Maret 2027";
/** Tambahan dari Basic ke Premium. */
export const NAIK_PAKET = "Rp20 ribu";
/** Jatah AI Premium sehari. `ngobrol` = Ngobrol Live. */
export const JATAH = { tanya: 25, sesi: 2, ngobrol: 2 };
/** Coba gratis: lama, jatah AI sehari, Ngobrol Live selama masa coba, dan lama
 * progresnya disimpan (hari). */
export const COBA = { hari: 3, tanya: 5, sesi: 1, ngobrol: 1, simpan: 90 };

/** Akun resmi GoodEnglish. */
export const SOSIAL = {
  instagram: "https://www.instagram.com/goodenglish.my.id/",
  tiktok: "https://www.tiktok.com/@good.english55",
};

export const PEMBUAT = {
  nama: "Ilham Dhiya Ulhaq",
  panggilan: "Ilham",
  foto: "/landing/pembuat.webp",
  linkedin: "https://www.linkedin.com/in/ilham-dhiya-ulhaq/",
  cerita:
    "Aku sendiri pernah kesulitan belajar bahasa dengan cara yang standar. Akhirnya aku riset cara lain, coba kembangkan, dan jadilah GoodEnglish.",
};

export interface DataPemilik {
  /** Misalnya "biasanya di hari yang sama". */
  lamaBalasan: string;
  /** Penanggung jawab data pribadi dan cara menghubunginya. */
  privasi: string;
}

/** Isi landing page yang belum diputuskan pemilik. Yang kosong tidak
 * ditampilkan. */
export const DATA_PEMILIK: DataPemilik = {
  lamaBalasan: "",
  privasi: "",
};
