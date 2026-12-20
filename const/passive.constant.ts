import type { Detail, LookupTable } from "@/lib/types/grammar.types";

// Sub-tab "Pasif (di-)": be + V3.
export const PASIF_TABLE: LookupTable = {
  title: "Tabel ringkas · aktif ke pasif",
  note: "Yang berubah mengikuti waktu hanya be. Kata kerjanya selalu V3.",
  cols: ["Aktif", "Pasif"],
  rows: [
    ["Kebiasaan / fakta", "They make it.", "It is made."],
    ["Lampau", "They made it.", "It was made."],
    ["Nanti", "They will make it.", "It will be made."],
    ["Sudah", "They have made it.", "It has been made."],
    ["Sedang", "They are making it.", "It is being made."],
    ["Setelah modal", "They must make it.", "It must be made."],
  ],
};

export const PASIF_DETAIL: Detail = {
  label: "PASIF",
  title: "Di- → be + V3",
  idea: 'Awalan "di-" sangat sering dipakai dalam bahasa Indonesia. Dalam bahasa Inggris, padanannya selalu dua bagian: be (yang mengikuti waktu dan subjek) dan V3. Kalau salah satunya hilang, kalimatnya bukan pasif lagi.',
  steps: [
    {
      t: "Rumusnya: be + V3",
      b: "Subjek kalimat pasif adalah yang dikenai tindakan. Be-nya (am / is / are) mengikuti subjek, dan kata kerjanya selalu V3, baik beraturan (-ed) maupun tak beraturan (made, written, spoken).",
      ex: [
        ["This car is made in Japan.", "Mobil ini dibuat di Jepang."],
        ["English is spoken here.", "Bahasa Inggris dipakai di sini."],
        [
          "The rooms are cleaned every day.",
          "Kamar-kamarnya dibersihkan setiap hari.",
        ],
      ],
    },
    {
      t: "Lampau: was / were + V3",
      b: "Untuk kejadian yang sudah lewat, hanya be-nya yang berubah jadi was / were. V3-nya tetap sama.",
      ex: [
        ["This house was built in 1990.", "Rumah ini dibangun tahun 1990."],
        ["The emails were sent yesterday.", "Email-emailnya dikirim kemarin."],
        ["I was born in Surabaya.", "Aku lahir di Surabaya."],
      ],
    },
    {
      t: "Pelakunya disebut dengan by",
      b: "Pasif dipakai ketika pelakunya tidak diketahui, tidak penting, atau sudah jelas. Kalau pelakunya perlu disebut, taruh di akhir dengan by.",
      ex: [
        ["My wallet was stolen.", "Dompetku dicuri."],
        [
          "This song was written by a student.",
          "Lagu ini ditulis oleh seorang mahasiswa.",
        ],
      ],
    },
    {
      t: "Negatif dan tanya: be yang bekerja",
      b: "Karena sudah ada be, negatifnya cukup be + not dan pertanyaannya cukup memindahkan be ke depan. Do / does / did tidak dipakai.",
      ex: [
        ["Breakfast isn't included.", "Sarapan tidak termasuk."],
        ["When was it built?", "Kapan itu dibangun?"],
        ["Is this seat taken?", "Kursi ini sudah ada yang menempati?"],
      ],
    },
    {
      t: 'Tidak semua "di-" atau "ter-" jadi pasif',
      b: "Kalau subjeknya yang melakukan, pakai bentuk aktif. Beberapa kata kerja memang tidak punya bentuk pasif karena tidak punya objek: happen, arrive, come, go, die, rise.",
      ex: [
        [
          "The accident happened last night.",
          "Kecelakaannya terjadi tadi malam.",
        ],
        ["The package arrived this morning.", "Paketnya tiba tadi pagi."],
        ["Prices rose last year.", "Harga-harga naik tahun lalu."],
      ],
    },
  ],
  traps: [
    [
      "This house built in 1990.",
      "This house was built in 1990.",
      "be tidak boleh hilang",
    ],
    [
      "It was build in 1990.",
      "It was built in 1990.",
      "setelah be → V3 (built)",
    ],
    ["It was builded.", "It was built.", "build tak beraturan, bukan -ed"],
    [
      "English is speak here.",
      "English is spoken here.",
      "setelah be → V3 (spoken)",
    ],
    [
      "The accident was happened.",
      "The accident happened.",
      "happen tidak punya bentuk pasif",
    ],
    ["I born in 1995.", "I was born in 1995.", "lahir → was born"],
    [
      "The house is built in 1990.",
      "The house was built in 1990.",
      "tahun yang sudah lewat → was",
    ],
  ],
  summary:
    "Di- → be + V3. Be mengikuti waktu dan subjek (is / are, was / were), V3 tetap. Pelaku pakai by. Kalau subjeknya yang melakukan, atau kata kerjanya happen / arrive, pakai bentuk aktif.",
  drill: [
    [
      "Kopi ini ditanam di Aceh.",
      "This coffee is grown in Aceh.",
      "fakta → is + V3",
    ],
    [
      "Jembatan itu dibangun tahun 2010.",
      "The bridge was built in 2010.",
      "lampau → was + V3",
    ],
    [
      "Motorku dicuri tadi malam.",
      "My motorcycle was stolen last night.",
      "lampau → was + V3",
    ],
    [
      "Buku ini ditulis oleh seorang dokter.",
      "This book was written by a doctor.",
      "pelaku → by",
    ],
    [
      "Kapan gedung ini dibangun?",
      "When was this building built?",
      "tanya → was pindah ke depan",
    ],
    ["Apa yang terjadi kemarin?", "What happened yesterday?", "happen → aktif"],
    ["Aku lahir di Medan.", "I was born in Medan.", "lahir → was born"],
  ],
  advanced: {
    title: "pasif di tense lain, pelaporan, dan have something done",
    steps: [
      {
        t: "Akan di- → will be + V3. Harus di- → must be + V3",
        b: "Setelah will dan modal (can, must, should), be-nya tetap bentuk dasar: be. Lalu V3.",
        ex: [
          [
            "The results will be announced tomorrow.",
            "Hasilnya akan diumumkan besok.",
          ],
          ["This form must be signed.", "Formulir ini harus ditandatangani."],
        ],
      },
      {
        t: "Sudah di- → has / have been + V3",
        b: "Untuk hasil yang terasa sekarang, pakai has / have + been + V3. Been tidak boleh hilang; tanpa been artinya jadi aktif.",
        ex: [
          ["The report has been sent.", "Laporannya sudah dikirim."],
          ["All the tickets have been sold.", "Semua tiketnya sudah terjual."],
        ],
      },
      {
        t: "Sedang di- → is / are being + V3",
        b: "Untuk sesuatu yang sedang dikerjakan saat ini, sisipkan being di antara be dan V3.",
        ex: [
          ["The road is being repaired.", "Jalannya sedang diperbaiki."],
          ["Your order is being prepared.", "Pesananmu sedang disiapkan."],
        ],
      },
      {
        t: "Dilaporkan / diyakini → It is said that … / He is said to …",
        b: "Bahasa berita dan laporan sering menyembunyikan sumbernya. Pola pertama: It is said / believed / reported + that + kalimat. Pola kedua: subjek + is said / believed + to V1, atau to have + V3 kalau kejadiannya lebih dulu.",
        ex: [
          [
            "It is believed that the fire started in the kitchen.",
            "Diyakini bahwa kebakaran itu bermula di dapur.",
          ],
          [
            "The minister is said to have resigned.",
            "Sang menteri dikabarkan sudah mengundurkan diri.",
          ],
        ],
      },
      {
        t: "Menyuruh orang lain → have / get + objek + V3",
        b: "Kalau pekerjaannya dilakukan orang lain untukmu (diservis, dipotong, diperbaiki), pakai have atau get + benda + V3. Have lebih netral, get lebih santai.",
        ex: [
          [
            "We had the roof repaired last month.",
            "Kami memperbaiki atap bulan lalu (oleh tukang).",
          ],
          [
            "I need to get my laptop fixed.",
            "Aku perlu memperbaiki laptopku (ke tukang servis).",
          ],
        ],
      },
      {
        t: "Will / modal + have been + V3 → (nanti) sudah di- / seharusnya sudah di-",
        b: "Will have been + V3 untuk sesuatu yang sudah selesai dikerjakan sebelum waktu tertentu nanti, biasanya dengan by. Modal (should, must, might, could) + have been + V3 untuk menilai atau menebak kejadian pasif di masa lalu.",
        ex: [
          [
            "The report will have been completed by Friday.",
            "Paling lambat Jumat, laporannya sudah selesai dikerjakan.",
          ],
          [
            "Rina should have been told about the change.",
            "Seharusnya Rina diberi tahu soal perubahan itu.",
          ],
          [
            "Someone might have been hurt.",
            "Bisa saja ada orang yang terluka.",
          ],
        ],
      },
      {
        t: "Being + V3 / having been + V3 → di- setelah preposisi dan kata kerja tertentu",
        b: "Setelah preposisi (without, after, on) dan kata kerja seperti hate, avoid, deny, bentuk pasifnya being + V3. Kalau kejadiannya lebih dulu, pakai having been + V3.",
        ex: [
          ["I hate being interrupted.", "Aku tidak suka disela."],
          [
            "They entered without being searched.",
            "Mereka masuk tanpa digeledah.",
          ],
          [
            "He denied having been bribed.",
            "Dia (lk) membantah pernah disuap.",
          ],
        ],
      },
      {
        t: "To be / to have been + V3, there is said to be → ingin di- / konon ada",
        b: "Setelah kata kerja seperti want, expect, hope, pasifnya to be + V3; kalau sudah terjadi, to have been + V3. Untuk berita tentang keberadaan sesuatu: there is / are + said / thought / believed + to be (sekarang) atau to have been (dulu).",
        ex: [
          [
            "She expects to be promoted next year.",
            "Dia (pr) berharap dipromosikan tahun depan.",
          ],
          [
            "The temple is thought to have been built in the ninth century.",
            "Candi itu diperkirakan dibangun pada abad kesembilan.",
          ],
          [
            "There are said to be over two hundred languages in Papua.",
            "Konon ada lebih dari dua ratus bahasa di Papua.",
          ],
        ],
      },
    ],
    traps: [
      [
        "The email will sent tomorrow.",
        "The email will be sent tomorrow.",
        "akan di- → will be + V3",
      ],
      [
        "The report has sent.",
        "The report has been sent.",
        "sudah di- → has been + V3",
      ],
      [
        "The road is been repaired.",
        "The road is being repaired.",
        "sedang di- → is being",
      ],
      [
        "The report will have completed by Friday.",
        "The report will have been completed by Friday.",
        "sudah di- sebelum waktu nanti → will have been + V3",
      ],
      [
        "I hate interrupted.",
        "I hate being interrupted.",
        "di- setelah hate → being + V3",
      ],
    ],
  },
};
