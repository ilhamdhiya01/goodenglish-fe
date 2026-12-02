import type { Detail, LookupTable } from "@/lib/types/grammar.types";

// Sub-tab "A / An / The & jamak": artikel, jamak, dan kata tak terhitung.
export const ART_TABLE: LookupTable = {
  title: "Tabel ringkas · a / an, the, atau tanpa artikel",
  note: "Tentukan dulu jenis kata bendanya (baris), lalu apakah yang dimaksud sudah jelas yang mana (kolom).",
  cols: ["Belum jelas yang mana / umum", "Sudah jelas yang mana"],
  rows: [
    ["Satu, bisa dihitung", "a book · an apple", "the book"],
    ["Banyak (jamak)", "books · some books", "the books"],
    ["Tak terhitung", "water · some water", "the water"],
  ],
};

export const ART_DETAIL: Detail = {
  label: "A · AN · THE",
  title: "Satu atau banyak, sudah jelas atau belum",
  idea: 'Bahasa Indonesia tidak punya artikel dan jarang menandai jamak: "Saya beli buku" bisa satu buku atau banyak. Bahasa Inggris wajib menandainya setiap kali memakai kata benda: a book, the book, atau books.',
  steps: [
    {
      t: "Satu benda yang bisa dihitung → wajib a / an",
      b: "Kata benda tunggal yang bisa dihitung tidak boleh berdiri sendirian. Ini termasuk pekerjaan: She is a nurse. Pakai an kalau kata berikutnya diawali bunyi vokal, a kalau bunyi konsonan. Yang dihitung bunyinya, bukan hurufnya: an hour (h tidak dibaca), a university (dibaca yu-).",
      ex: [
        ["I have a brother and a sister.", "Aku punya kakak dan adik."],
        ["She is an engineer.", "Dia insinyur."],
        ["It takes an hour.", "Butuh satu jam."],
        ["He studies at a university.", "Dia kuliah di universitas."],
      ],
    },
    {
      t: "Sudah jelas yang mana → the",
      b: "Pakai the kalau pendengar tahu benda yang dimaksud: sudah disebut sebelumnya, hanya ada satu (the sun, the internet), atau jelas dari situasinya (the door di ruangan itu). The juga dipakai sebelum yang paling dan urutan: the best, the first.",
      ex: [
        [
          "I bought a jacket. The jacket was expensive.",
          "Aku beli jaket. Jaketnya mahal.",
        ],
        ["Please close the door.", "Tolong tutup pintunya."],
        ["The sun is very hot today.", "Matahari panas sekali hari ini."],
      ],
    },
    {
      t: "Lebih dari satu → tambah -s / -es",
      b: "Setelah angka dan kata seperti many, some, a few, kata bendanya harus jamak. Beberapa kata punya bentuk jamak sendiri: child → children, person → people, man → men, woman → women, foot → feet, tooth → teeth.",
      ex: [
        ["I have two brothers.", "Aku punya dua saudara laki-laki."],
        ["There are many people here.", "Ada banyak orang di sini."],
        ["She has three children.", "Dia punya tiga anak."],
      ],
    },
    {
      t: "Tak terhitung → tanpa a / an, tanpa -s",
      b: "Kata seperti water, rice, money, information, advice, furniture, luggage, homework, news, dan traffic tidak dihitung satu per satu. Jangan beri a / an dan jangan dijamakkan. Untuk jumlahnya pakai some, much, a little, atau a piece of. Many dan a few hanya untuk yang bisa dihitung.",
      ex: [
        ["I need some information.", "Aku butuh informasi."],
        ["Can you give me some advice?", "Bisa beri aku saran?"],
        ["We don't have much time.", "Kita tidak punya banyak waktu."],
      ],
    },
    {
      t: "Bicara secara umum → tanpa the",
      b: "Kalau maksudnya semua atau jenisnya secara umum, jamak dan kata tak terhitung tidak memakai the. The baru dipakai kalau yang dimaksud tertentu. Tanpa artikel juga untuk makan (have breakfast), bahasa, olahraga, by bus, at home, at work, dan go to bed.",
      ex: [
        ["I like music.", "Aku suka musik."],
        ["Dogs are friendly.", "Anjing itu ramah (pada umumnya)."],
        [
          "The music at the party was too loud.",
          "Musik di pesta itu terlalu keras.",
        ],
        ["I go to work by bus.", "Aku berangkat kerja naik bus."],
      ],
    },
  ],
  traps: [
    ["She is nurse.", "She is a nurse.", "pekerjaan, satu orang → a"],
    ["It takes a hour.", "It takes an hour.", "hour diawali bunyi vokal → an"],
    [
      "I need an information.",
      "I need some information.",
      "information tak terhitung → tanpa a / an",
    ],
    [
      "Thanks for the advices.",
      "Thanks for the advice.",
      "advice tak terhitung → tanpa -s",
    ],
    ["I have two child.", "I have two children.", "dua → jamak: children"],
    [
      "There are much people.",
      "There are many people.",
      "people bisa dihitung → many",
    ],
    ["I like the music.", "I like music.", "musik secara umum → tanpa the"],
    [
      "I had a breakfast at 7.",
      "I had breakfast at 7.",
      "makan → tanpa artikel",
    ],
  ],
  summary:
    "Satu benda yang bisa dihitung → a / an. Sudah jelas yang mana → the. Banyak → tambah -s. Tak terhitung → tanpa a / an dan tanpa -s. Bicara secara umum → tanpa the.",
  drill: [
    ["Ayahku dokter.", "My father is a doctor.", "pekerjaan → a"],
    [
      "Aku menunggu satu jam.",
      "I waited for an hour.",
      "bunyi vokal → an hour",
    ],
    [
      "Aku beli HP kemarin. HP-nya bagus.",
      "I bought a phone yesterday. The phone is good.",
      "pertama → a, disebut lagi → the",
    ],
    [
      "Tolong matikan lampunya.",
      "Please turn off the light.",
      "jelas yang mana → the",
    ],
    [
      "Dia (pr) punya dua anak.",
      "She has two children.",
      "jamak tak beraturan → children",
    ],
    [
      "Aku butuh informasi tentang kursus itu.",
      "I need some information about the course.",
      "tak terhitung → tanpa -s",
    ],
    ["Aku suka kopi.", "I like coffee.", "umum → tanpa the"],
    [
      "Kami makan malam jam tujuh.",
      "We have dinner at seven.",
      "makan → tanpa artikel",
    ],
  ],
};
