import type { Detail, LookupTable } from "@/lib/types/grammar.types";

// Sub-tab "Kata ganti": subjek, objek, milik + benda, milik sendiri.
export const PRON_TABLE: LookupTable = {
  title: "Tabel ringkas · empat bentuk kata ganti",
  note: "Baca per baris. Satu orang yang sama berganti bentuk sesuai posisinya di kalimat.",
  cols: ["Subjek", "Objek", "Milik + benda", "Milik sendiri"],
  rows: [
    ["saya", "I", "me", "my", "mine"],
    ["kamu", "you", "you", "your", "yours"],
    ["dia (lk)", "he", "him", "his", "his"],
    ["dia (pr)", "she", "her", "her", "hers"],
    ["benda / hewan", "it", "it", "its", "—"],
    ["kami / kita", "we", "us", "our", "ours"],
    ["mereka", "they", "them", "their", "theirs"],
  ],
};

export const PRON_DETAIL: Detail = {
  label: "KATA GANTI",
  title: "Lihat posisinya: subjek, objek, atau milik",
  idea: 'Bahasa Indonesia memakai "saya" atau "dia" di semua posisi, dan "dia" tidak membedakan laki-laki dan perempuan. Bahasa Inggris mengganti bentuk kata gantinya sesuai posisi di kalimat: I, me, my, mine.',
  steps: [
    {
      t: "Sebelum kata kerja → I, you, he, she, it, we, they",
      b: "Kata ganti subjek berdiri sebelum kata kerja. He untuk laki-laki, she untuk perempuan, it untuk benda dan hewan. They dipakai untuk orang maupun benda yang lebih dari satu.",
      ex: [
        [
          "My father is a teacher. He works in Bogor.",
          "Ayahku guru. Dia kerja di Bogor.",
        ],
        ["This is Rina. She is my sister.", "Ini Rina. Dia adikku."],
        [
          "I like these shoes. They are comfortable.",
          "Aku suka sepatu ini. Nyaman.",
        ],
      ],
    },
    {
      t: "Setelah kata kerja atau preposisi → me, him, her, us, them",
      b: "Orang atau benda yang dikenai tindakan memakai bentuk objek. Bentuk yang sama dipakai setelah preposisi (for, with, to, about).",
      ex: [
        ["Please call me tonight.", "Tolong telepon aku nanti malam."],
        ["I saw him at the station.", "Aku melihat dia (lk) di stasiun."],
        ["This gift is for her.", "Hadiah ini untuk dia (pr)."],
      ],
    },
    {
      t: "Sebelum kata benda → my, your, his, her, its, our, their",
      b: 'Kata milik selalu diikuti kata benda. His atau her ditentukan oleh pemiliknya, bukan oleh bendanya: dompet milik Budi → his wallet, ibu dari Sari → her mother. Akhiran "-nya" harus diterjemahkan sesuai pemiliknya.',
      ex: [
        ["My name is Dimas.", "Namaku Dimas."],
        ["Budi lost his wallet.", "Budi kehilangan dompetnya."],
        ["Sari is talking to her mother.", "Sari sedang bicara dengan ibunya."],
        ["They sold their house.", "Mereka menjual rumah mereka."],
      ],
    },
    {
      t: "Tanpa kata benda → mine, yours, his, hers, ours, theirs",
      b: "Kalau kata bendanya tidak diulang, pakai bentuk yang berdiri sendiri. Bentuk ini tidak pernah diikuti kata benda dan tidak pernah memakai apostrof.",
      ex: [
        ["This bag is mine.", "Tas ini punyaku."],
        ["Is this pen yours?", "Pulpen ini punyamu?"],
        [
          "Their office is big, but ours is small.",
          "Kantor mereka besar, tapi kantor kami kecil.",
        ],
      ],
    },
    {
      t: "Its vs it's, their vs they're",
      b: "Its (tanpa apostrof) artinya miliknya, untuk benda atau hewan. It's adalah singkatan it is atau it has. Begitu juga their (milik mereka) dan they're (they are): bunyinya sama, tulisannya beda.",
      ex: [
        ["The cat is eating its food.", "Kucing itu sedang makan makanannya."],
        ["It's a nice day.", "Hari ini cerah."],
        ["They're in their room.", "Mereka ada di kamar mereka."],
      ],
    },
  ],
  traps: [
    [
      "My sister is a nurse. He works in a hospital.",
      "My sister is a nurse. She works in a hospital.",
      "perempuan → she",
    ],
    ["Him is my friend.", "He is my friend.", "sebelum kata kerja → he"],
    ["Please help I.", "Please help me.", "setelah kata kerja → me"],
    ["I name is Dimas.", "My name is Dimas.", "sebelum kata benda → my"],
    [
      "Sari loves his mother.",
      "Sari loves her mother.",
      "pemiliknya Sari (perempuan) → her",
    ],
    ["This is mine book.", "This is my book.", "mine tidak diikuti kata benda"],
    ["The book is your's.", "The book is yours.", "yours tanpa apostrof"],
  ],
  summary:
    "Sebelum kata kerja → I / he / she / they. Setelah kata kerja atau preposisi → me / him / her / them. Sebelum kata benda → my / his / her / their. Berdiri sendiri → mine / his / hers / theirs.",
  drill: [
    [
      "Ibuku dokter. Dia kerja di Bandung.",
      "My mother is a doctor. She works in Bandung.",
      "ibu → she",
    ],
    [
      "Tolong kirimi aku fotonya.",
      "Please send me the photo.",
      "setelah kata kerja → me",
    ],
    [
      "Aku kenal dia (lk) dari kantor.",
      "I know him from the office.",
      "objek, laki-laki → him",
    ],
    ["Namanya (pr) Putri.", "Her name is Putri.", "sebelum kata benda → her"],
    [
      "Kunci-kunci ini punyamu?",
      "Are these keys yours?",
      "berdiri sendiri → yours",
    ],
    [
      "Mereka membawa anak-anak mereka.",
      "They brought their children.",
      "milik mereka → their",
    ],
    [
      "Ini bukan tasku. Punyaku warna hitam.",
      "This isn't my bag. Mine is black.",
      "my + benda, mine berdiri sendiri",
    ],
    [
      "Anjing itu sedang menggoyangkan ekornya.",
      "The dog is wagging its tail.",
      "milik hewan → its, tanpa apostrof",
    ],
  ],
};
