// Isi contoh landing page. Semuanya tetap: demo di halaman ini tidak memanggil
// AI atau endpoint mana pun. Situasi, langkah, dan contoh kata diambil dari isi
// aplikasi; `__tests__/fakta.test.ts` menjaga supaya tetap cocok.

/** Simulasi tes di landing page. `false` menyembunyikan bagian, menu, tanya
 * jawab, dan angka yang menyebutnya. Foto komputer di bagian Sehari tetap
 * memuat menu "Simulasi tes": foto ulang kalau ini dimatikan. */
export const SIMULASI_DI_LANDING = true;

export interface Fakta {
  judul: string;
  isi: string;
  /** Bagian halaman yang menjelaskannya. */
  ke: string;
}

/** Empat angka di bawah pembuka. Tanpa simulasi, dua yang terakhir diganti. */
export const fakta = (simulasi: boolean): Fakta[] => [
  {
    judul: "31 situasi",
    isi: "buat ngobrol dengan AI, bisa bicara atau ketik",
    ke: "situasi",
  },
  {
    judul: "6.500-an kosakata",
    isi: "dari pemula (A1) sampai mahir (C1), ada suaranya",
    ke: "materi",
  },
  ...(simulasi
    ? [
        {
          judul: "4.000-an soal",
          isi: "grammar dan tes, ada pembahasannya",
          ke: "materi",
        },
        {
          judul: "12 simulasi tes",
          isi: "TOEFL, TOEIC, dan IELTS",
          ke: "simulasi",
        },
      ]
    : [
        {
          judul: "2.450-an soal",
          isi: "latihan grammar, alasannya langsung muncul",
          ke: "materi",
        },
        {
          judul: "44 minggu",
          isi: "rencana belajar dari A1 sampai C1",
          ke: "level",
        },
      ]),
];

export interface Kata {
  teks: string;
  /** Bentuk yang disimpan ke Ulang. */
  dasar: string;
  lafal: string;
  arti: string;
  /** Kosakata minggu ini: digarisbawahi. */
  baru?: boolean;
}

const kata = (
  teks: string,
  dasar: string,
  lafal: string,
  arti: string,
  baru?: boolean,
): Kata => ({ teks, dasar, lafal, arti, baru });

export const NAMA_ORANG = "nama orang";

/** Bacaan contoh: kata yang bisa diketuk, dan tanda baca. */
export const KALIMAT: (Kata | string)[][] = [
  [
    kata("Dimas", "Dimas", "", "nama orang"),
    kata("starts", "start", "start", "mulai"),
    kata("his", "his", "hiz", "-nya, milik dia (laki-laki)"),
    kata("new", "new", "nyu", "baru"),
    kata("job", "job", "job", "pekerjaan"),
    kata("on", "on", "on", "pada (untuk hari)"),
    kata("Monday", "Monday", "MAN-dei", "hari Senin"),
    ".",
  ],
  [
    kata("He", "he", "hi", "dia (laki-laki)"),
    kata("arrives", "arrive", "e-RAIV", "tiba, sampai", true),
    kata("early", "early", "ER-li", "lebih awal"),
    kata("because", "because", "bi-KOZ", "karena"),
    kata("he", "he", "hi", "dia (laki-laki)"),
    kata("hates", "hate", "heit", "sangat tidak suka"),
    kata("being late", "be late", "bi leit", "terlambat"),
    ".",
  ],
  [
    kata("His", "his", "hiz", "-nya, milik dia (laki-laki)"),
    kata("manager", "manager", "ME-ni-jer", "manajer, atasan"),
    ",",
    kata("Sara", "Sara", "", "nama orang"),
    ",",
    kata(
      "shows him around",
      "show someone around",
      "syou e-RAUND",
      "mengajak seseorang berkeliling",
    ),
    kata("the office", "office", "O-fis", "kantor"),
    kata("and", "and", "end", "dan"),
    kata("introduces", "introduce", "in-tro-DYUS", "memperkenalkan", true),
    kata("him", "him", "him", "dia (laki-laki, sebagai objek)"),
    kata("to", "to", "tu", "kepada"),
    kata("the team", "team", "tim", "tim"),
    ".",
  ],
  [
    kata("At", "at", "et", "pada (untuk jam)"),
    kata("noon", "noon", "nun", "jam 12 siang"),
    ",",
    kata("everyone", "everyone", "EV-ri-wan", "semua orang"),
    kata("goes out", "go out", "gou aut", "pergi keluar"),
    kata("for", "for", "for", "untuk"),
    kata("lunch", "lunch", "lanch", "makan siang"),
    ",",
    kata("but", "but", "bat", "tetapi"),
    kata("Dimas", "Dimas", "", "nama orang"),
    kata("can't", "can't", "kent", "tidak bisa"),
    kata("find", "find", "faind", "menemukan"),
    kata("his", "his", "hiz", "-nya, milik dia (laki-laki)"),
    kata("wallet", "wallet", "WO-let", "dompet"),
    ".",
  ],
];

export interface Situasi {
  level: string;
  judul: string;
  tempat: string;
  misi: string[];
  /** "Kamu" di percakapan ini pria (suaranya). */
  pria?: boolean;
  baris: { siapa: "AI" | "Kamu"; en: string; id: string }[];
}

export interface Tujuan {
  id: string;
  nama: string;
  situasi: Situasi[];
}

export const TUJUAN: Tujuan[] = [
  {
    id: "harian",
    nama: "Sehari-hari",
    situasi: [
      {
        level: "A1",
        judul: "Memesan di kafe",
        tempat: "Counter kafe, antre pesan",
        misi: [
          "Pesan minuman pertama",
          "Pesan minuman kedua",
          "Tanya total harganya",
        ],
        baris: [
          {
            siapa: "AI",
            en: "Hi, what can I get for you?",
            id: "Hai, mau pesan apa?",
          },
          {
            siapa: "Kamu",
            en: "Can I have an iced latte, please?",
            id: "Boleh satu iced latte?",
          },
          { siapa: "AI", en: "Sure. What size?", id: "Tentu. Ukuran apa?" },
        ],
      },
      {
        level: "A2",
        judul: "Ke dokter",
        tempat: "Klinik, menjelaskan keluhan ke dokter",
        misi: [
          "Ceritakan keluhanmu",
          "Sebutkan sudah berapa lama",
          "Tanya cara minum obatnya",
          "Tanya perlu izin kerja atau tidak",
        ],
        baris: [
          {
            siapa: "AI",
            en: "Hello, please have a seat. What seems to be the problem?",
            id: "Halo, silakan duduk. Apa keluhannya?",
          },
          {
            siapa: "Kamu",
            en: "I've had a sore throat for three days.",
            id: "Tenggorokan saya sakit sudah tiga hari.",
          },
          {
            siapa: "AI",
            en: "I see. Do you have a fever?",
            id: "Begitu. Ada demam?",
          },
        ],
      },
      {
        level: "A2",
        judul: "Tukar barang di toko",
        tempat: "Toko baju, kemeja yang kekecilan",
        misi: [
          "Jelaskan masalah kemejanya",
          "Tunjukkan struknya",
          "Minta ukuran lebih besar atau warna lain",
        ],
        baris: [
          {
            siapa: "AI",
            en: "Hi, can I help you?",
            id: "Hai, ada yang bisa dibantu?",
          },
          {
            siapa: "Kamu",
            en: "Yes, I bought this shirt here last week, but it's too small.",
            id: "Iya, saya beli kemeja ini di sini minggu lalu, tapi kekecilan.",
          },
          {
            siapa: "AI",
            en: "I'm sorry about that. Do you have the receipt?",
            id: "Maaf ya. Ada struknya?",
          },
        ],
      },
      {
        level: "B2",
        judul: "Menjelaskan Lebaran ke kolega asing",
        tempat: "Makan malam dengan kolega dari luar negeri",
        misi: [
          "Jelaskan apa itu Lebaran",
          "Ceritakan yang dilakukan keluarga",
          "Jelaskan makna satu tradisi",
          "Undang Emma ikut suatu hari",
        ],
        baris: [
          {
            siapa: "AI",
            en: "I heard you're taking two weeks off next month. Going anywhere nice?",
            id: "Katanya kamu cuti dua minggu bulan depan. Mau ke mana?",
          },
          {
            siapa: "Kamu",
            en: "I'm going home for Lebaran. It's the biggest holiday of the year for us.",
            id: "Saya pulang kampung untuk Lebaran. Ini hari raya terbesar setahun bagi kami.",
          },
        ],
      },
    ],
  },
  {
    id: "kerja",
    nama: "Untuk kerja",
    situasi: [
      {
        level: "A1",
        judul: "Izin sakit lewat telepon",
        tempat: "Menelepon atasan pagi hari karena sakit",
        pria: true,
        misi: [
          "Sebut namamu dan bilang kamu sakit",
          "Bilang tidak bisa ke kantor hari ini",
          "Usulkan siapa yang menggantikanmu di rapat",
        ],
        baris: [
          {
            siapa: "AI",
            en: "Good morning, this is Mark.",
            id: "Selamat pagi, dengan Mark.",
          },
          {
            siapa: "Kamu",
            en: "Good morning, Mark. It's Dimas.",
            id: "Selamat pagi, Mark. Ini Dimas.",
          },
          {
            siapa: "AI",
            en: "Hi, Dimas. Is everything OK?",
            id: "Hai, Dimas. Semuanya baik?",
          },
        ],
      },
      {
        level: "A2",
        judul: "Small talk sebelum meeting",
        tempat: "Menunggu peserta lain masuk ke call",
        misi: [
          "Tanya kabarnya",
          "Tanya akhir pekannya",
          "Ceritakan sedikit akhir pekanmu",
        ],
        baris: [
          { siapa: "AI", en: "Hey! How's it going?", id: "Hei! Apa kabar?" },
          {
            siapa: "Kamu",
            en: "Pretty good, thanks. How about you?",
            id: "Baik, terima kasih. Kamu?",
          },
          {
            siapa: "AI",
            en: "Not bad. Busy week though.",
            id: "Lumayan. Minggu ini sibuk.",
          },
        ],
      },
      {
        level: "B1",
        judul: "Interview: Tell me about yourself",
        tempat: "Pembukaan wawancara kerja",
        misi: [
          "Ceritakan peran dan pengalamanmu",
          "Sebutkan pencapaian yang kamu banggakan",
          "Jelaskan kenapa kamu ingin posisi ini",
          "Jawab kenapa kamu meninggalkan pekerjaan sekarang",
        ],
        baris: [
          {
            siapa: "AI",
            en: "So, tell me about yourself.",
            id: "Ceritakan tentang dirimu.",
          },
          {
            siapa: "Kamu",
            en: "Sure. I'm a backend developer with four years of experience.",
            id: "Saya backend developer dengan pengalaman empat tahun.",
          },
        ],
      },
      {
        level: "B2",
        judul: "Negosiasi gaji",
        tempat: "Setelah menerima tawaran kerja",
        misi: [
          "Berterima kasih dan tunjukkan minat",
          "Minta gaji lebih tinggi dengan alasan",
          "Bahas alternatif (bonus, jadwal review, dll.)",
          "Minta tawaran akhir secara tertulis",
        ],
        baris: [
          {
            siapa: "AI",
            en: "We'd like to offer you 18 million per month.",
            id: "Kami menawarkan 18 juta per bulan.",
          },
          {
            siapa: "Kamu",
            en: "Thank you, I'm really excited about the role.",
            id: "Terima kasih, saya antusias dengan perannya.",
          },
          {
            siapa: "Kamu",
            en: "I'd like to discuss the compensation, if that's OK.",
            id: "Saya ingin membahas kompensasinya, kalau boleh.",
          },
        ],
      },
      {
        level: "C1",
        judul: "Kabar buruk peluncuran mundur",
        tempat:
          "Video call dengan klien utama dua minggu sebelum jadwal peluncuran",
        misi: [
          "Sampaikan kabarnya dengan jelas dan beri tanggal baru",
          "Jelaskan alasannya dengan jujur",
          "Akui keterlambatan memberi kabar",
          "Tawarkan langkah konkret untuk meringankan dampaknya",
        ],
        baris: [
          {
            siapa: "Kamu",
            en: "We won't be able to launch on the first of March as planned.",
            id: "Kami tidak bisa meluncurkan tanggal satu Maret sesuai rencana.",
          },
          {
            siapa: "AI",
            en: "That's a serious problem. Our marketing campaign is already booked.",
            id: "Itu masalah serius. Kampanye pemasaran kami sudah dipesan.",
          },
        ],
      },
    ],
  },
  {
    id: "luar-negeri",
    nama: "Kerja di luar negeri",
    situasi: [
      {
        level: "A1",
        judul: "Bertanya arah",
        tempat: "Tersesat di kota, bertanya ke orang",
        misi: [
          "Sapa orangnya dengan sopan",
          "Tanya cara ke stasiun kereta",
          "Tanya seberapa jauh",
          "Ulangi petunjuknya untuk memastikan",
        ],
        baris: [
          {
            siapa: "Kamu",
            en: "Excuse me, could you help me?",
            id: "Permisi, bisa bantu?",
          },
          {
            siapa: "AI",
            en: "Sure, what do you need?",
            id: "Tentu, butuh apa?",
          },
          {
            siapa: "Kamu",
            en: "How do I get to the train station?",
            id: "Bagaimana ke stasiun kereta?",
          },
        ],
      },
      {
        level: "A2",
        judul: "Komplain di hotel",
        tempat: "Resepsionis, AC kamar rusak",
        misi: [
          "Sebut nomor kamar dan jelaskan masalah AC",
          "Minta pindah kamar kalau tidak bisa diperbaiki",
          "Tanya apakah sarapan termasuk",
        ],
        baris: [
          {
            siapa: "Kamu",
            en: "Hi, I'm in room 412. There seems to be a problem with the AC.",
            id: "Hai, saya di kamar 412. AC-nya sepertinya bermasalah.",
          },
          {
            siapa: "AI",
            en: "I'm sorry to hear that. What's wrong exactly?",
            id: "Mohon maaf. Masalahnya apa?",
          },
        ],
      },
      {
        level: "B1",
        judul: "Menyewa apartemen",
        tempat: "Melihat apartemen bersama agen properti",
        misi: [
          "Tanya sewa dan tagihannya",
          "Tanya kontrak dan depositnya",
          "Tanya bagaimana kalau pindah lebih awal",
        ],
        baris: [
          {
            siapa: "AI",
            en: "So this is the living room. It gets a lot of light in the morning.",
            id: "Ini ruang tamunya. Pagi hari banyak cahaya masuk.",
          },
          {
            siapa: "Kamu",
            en: "It's nice. How much is the rent per month?",
            id: "Bagus. Sewanya berapa per bulan?",
          },
          {
            siapa: "AI",
            en: "It's 1,200 a month, and bills aren't included.",
            id: "1.200 per bulan, belum termasuk tagihan.",
          },
        ],
      },
      {
        level: "B2",
        judul: "Sengketa deposit apartemen",
        tempat: "Telepon dengan pemilik apartemen setelah pindah",
        misi: [
          "Sampaikan keberatanmu soal potongan",
          "Buktikan kerusakannya sudah ada",
          "Terima bagian yang wajar",
          "Usulkan jalan keluar",
        ],
        baris: [
          {
            siapa: "AI",
            en: "Hello, this is Mr Clarke.",
            id: "Halo, dengan Pak Clarke.",
          },
          {
            siapa: "Kamu",
            en: "Hi Mr Clarke, it's Rina. I moved out of the flat on Elm Street last month.",
            id: "Halo Pak Clarke, ini Rina. Saya pindah dari flat di Elm Street bulan lalu.",
          },
          {
            siapa: "AI",
            en: "Ah yes. Is this about the deposit?",
            id: "Ah ya. Ini soal deposit?",
          },
        ],
      },
    ],
  },
];

export type IdLangkah =
  "ulang" | "kata" | "masuk" | "bentuk" | "pakai" | "lancar" | "plus" | "peran";

export interface Langkah {
  id: IdLangkah;
  nama: string;
  isi: string;
  ringkas: string;
  warna: string;
  /** Muncul kalau waktu belajarnya paling sedikit sekian menit. */
  menit: number;
}

/** Langkah harian di Rencana (const/rencana.config.ts), diringkas. */
export const LANGKAH: Langkah[] = [
  {
    id: "ulang",
    nama: "Ulang",
    isi: "Kartu yang jatuh tempo hari ini, paling banyak 30.",
    ringkas: "Betulkan yang salah kemarin",
    warna: "#d97757",
    menit: 15,
  },
  {
    id: "kata",
    nama: "Kata",
    isi: "6 kata dari Kosakata minggu ini.",
    ringkas: "Ingat arti kata minggu ini",
    warna: "#8fa8d9",
    menit: 15,
  },
  {
    id: "masuk",
    nama: "Masuk",
    isi: "Satu bacaan.",
    ringkas: "Baca, ketuk kata yang asing",
    warna: "#c9a6d6",
    menit: 15,
  },
  {
    id: "bentuk",
    nama: "Bentuk",
    isi: "Satu set latihan grammar sampai habis.",
    ringkas: "Latihan grammar",
    warna: "#e2b35c",
    menit: 25,
  },
  {
    id: "pakai",
    nama: "Pakai",
    isi: "Tulis 3 kalimat sendiri, lalu cek dengan AI.",
    ringkas: "Tulis kalimatmu, dicek AI",
    warna: "#7fb89a",
    menit: 15,
  },
  {
    id: "lancar",
    nama: "Lancar",
    isi: "Satu audio Menyimak sampai dikte selesai.",
    ringkas: "Dengar, lalu jawab",
    warna: "#e48fa6",
    menit: 25,
  },
  {
    id: "plus",
    nama: "Tambahan",
    isi: "Satu bacaan atau audio lagi.",
    ringkas: "Satu bacaan lagi",
    warna: "#7fbcc4",
    menit: 40,
  },
  {
    id: "peran",
    nama: "Main peran",
    isi: "Satu sesi penuh dengan situasi minggu ini.",
    ringkas: "Ngobrol dengan AI",
    warna: "#e8a06a",
    menit: 40,
  },
];

export const PILIHAN_MENIT = [15, 25, 40] as const;
export type Menit = (typeof PILIHAN_MENIT)[number];

/** Kartu kosakata contoh. */
export const KARTU = [
  {
    kata: "run out of",
    lafal: "ran aut ov",
    arti: "kehabisan",
    contoh: "We ran out of gas.",
    artiContoh: "Bensin kami habis.",
  },
  {
    kata: "reliable",
    lafal: "ri-LAI-e-bel",
    arti: "andal",
    contoh: "A reliable car.",
    artiContoh: "Mobil yang andal.",
  },
  {
    kata: "commute",
    lafal: "ko-MYUT",
    arti: "perjalanan pulang-pergi kerja",
    contoh: "My commute is one hour.",
    artiContoh: "Perjalananku ke kantor satu jam.",
  },
];

/** "My neighbor has ___ old car." */
export const ARTIKEL = [
  {
    teks: "a",
    kenapa: "Kata setelahnya old, diawali bunyi vokal. Jadi an, bukan a.",
  },
  {
    teks: "an",
    kenapa: "Benar. Old diawali bunyi vokal, jadi an old car.",
    benar: true,
  },
  {
    teks: "tanpa artikel",
    kenapa: "Car bisa dihitung dan jumlahnya satu, jadi wajib ada an.",
  },
];

export const KALIMAT_AUDIO =
  "The deadline is Friday, so let's finish the report tomorrow.";

/** Yang didengar di langkah Lancar. */
export const KALIMAT_LANCAR = "We ran out of gas on the way to the office.";

/** Dua kata yang bunyinya mirip (menu Pelafalan). */
export const PASANGAN = [
  ["sheep", "ship"],
  ["bad", "bed"],
  ["live", "leave"],
];

export const LEVEL = [
  {
    nama: "A1",
    minggu: 8,
    contoh: "Memesan di kafe",
    latar: "#a9c6ff",
    teks: "#121d45",
  },
  {
    nama: "A2",
    minggu: 12,
    contoh: "Menjelaskan keluhan ke dokter",
    latar: "#7fa9f7",
    teks: "#121d45",
  },
  {
    nama: "B1",
    minggu: 8,
    contoh: "Interview kerja",
    latar: "#2b62d9",
    teks: "#fff",
  },
  {
    nama: "B2",
    minggu: 8,
    contoh: "Negosiasi gaji",
    latar: "#1c469f",
    teks: "#fff",
  },
  {
    nama: "C1",
    minggu: 8,
    contoh: "Menyampaikan kabar buruk ke klien",
    latar: "#121d45",
    teks: "#fff",
  },
];

/** Lama tiap bagian dalam menit, sama dengan lib/simulasi/tes.ts. */
export const SIMULASI: {
  tes: string;
  untuk: string;
  lama: string;
  soal: string;
  bagian: [string, number][];
}[] = [
  {
    tes: "TOEFL ITP",
    untuk: "Kampus dan beasiswa dalam negeri",
    lama: "1 jam 55 menit",
    soal: "140 soal",
    bagian: [
      ["Listening", 35],
      ["Structure", 25],
      ["Reading", 55],
    ],
  },
  {
    tes: "TOEIC",
    untuk: "Lamaran kerja dan karier",
    lama: "2 jam",
    soal: "200 soal",
    bagian: [
      ["Listening", 45],
      ["Reading", 75],
    ],
  },
  {
    tes: "IELTS",
    untuk: "Kuliah, kerja, pindah negara",
    lama: "Sekitar 2 jam 45 menit",
    soal: "4 bagian",
    bagian: [
      ["Listening", 32],
      ["Reading", 60],
      ["Writing", 60],
      ["Speaking", 14],
    ],
  },
  {
    tes: "TOEFL iBT",
    untuk: "Kuliah luar negeri, format Januari 2026",
    lama: "Sekitar 1 jam 30 menit",
    soal: "120 soal",
    bagian: [
      ["Reading", 30],
      ["Listening", 29],
      ["Writing", 23],
      ["Speaking", 8],
    ],
  },
];
