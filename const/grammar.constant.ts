import type { Detail } from "@/lib/types/grammar.types";

export const IRR: [string, string, string][] = [
  ["be", "was / were", "adalah"],
  ["have", "had", "punya"],
  ["do", "did", "melakukan"],
  ["go", "went", "pergi"],
  ["get", "got", "dapat"],
  ["make", "made", "membuat"],
  ["take", "took", "ambil"],
  ["come", "came", "datang"],
  ["see", "saw", "lihat"],
  ["know", "knew", "tahu"],
  ["think", "thought", "pikir"],
  ["say", "said", "bilang"],
  ["tell", "told", "memberi tahu"],
  ["give", "gave", "memberi"],
  ["find", "found", "menemukan"],
  ["leave", "left", "pergi / meninggalkan"],
  ["feel", "felt", "merasa"],
  ["bring", "brought", "membawa"],
  ["buy", "bought", "membeli"],
  ["pay", "paid", "membayar"],
  ["send", "sent", "mengirim"],
  ["meet", "met", "bertemu"],
  ["write", "wrote", "menulis"],
  ["speak", "spoke", "berbicara"],
  ["eat", "ate", "makan"],
  ["drink", "drank", "minum"],
  ["sleep", "slept", "tidur"],
  ["begin", "began", "mulai"],
  ["build", "built", "membangun"],
  ["spend", "spent", "menghabiskan"],
];

// Kalimat "I … eat" dalam enam bentuk; <b> menandai bagian yang berubah. [kalimat, tense]
export const DO_ROWS: [string, string][] = [
  ["I <b>eat</b> rice every day.", "Present simple (+)"],
  ["I <b>don't eat</b> rice every day.", "Present simple (−)"],
  ["I <b>ate</b> rice yesterday.", "Past simple (+)"],
  ["I <b>didn't eat</b> rice yesterday.", "Past simple (−)"],
  ["I<b>'m eating</b> rice now.", "Present continuous"],
  [
    "I<b>'ll eat</b> rice tomorrow. · I<b>'m going to eat</b> rice tomorrow.",
    "Future",
  ],
];
export const DO_DRILL: [string, string][] = [
  ["Aku tidak pergi kemarin.", "I didn't go yesterday."],
  ["Aku makan nasi kemarin.", "I ate rice yesterday."],
];

// Materi "dibedah" per sub-tab (dipakai komponen GrammarDetail).
export const DETAIL: Record<string, Detail> = {
  tense: {
    label: "TENSE",
    title: "Tense: dengar penandanya, pilih bentuknya",
    idea: 'Bahasa Indonesia cukup menambah "kemarin", "lagi", "sudah". Bahasa Inggris mengubah kata kerjanya juga. Cari padanan bahasa Indonesianya di daftar, lalu buka tensenya.',
    // The Tense page lists the eight tenses (const/tenses.constant.ts) instead.
    steps: [],
    traps: [
      [
        "I have seen him yesterday.",
        "I saw him yesterday.",
        "yesterday = waktu jelas → past simple",
      ],
      [
        "I am usually go to the gym.",
        "I usually go to the gym.",
        "usually tidak butuh be",
      ],
      [
        "I will going to call you.",
        "I'm going to call you.",
        "pilih satu: will ATAU going to",
      ],
      [
        "Now I work on a report.",
        "I'm working on a report now.",
        "now → continuous",
      ],
    ],
    summary:
      "Dengar penanda waktunya dulu: yesterday → past, now → continuous, every day → simple, tomorrow → will/going to, already/ever → present perfect.",
    drill: [
      [
        "Aku biasanya bangun jam enam.",
        "I usually get up at six.",
        "usually → present simple",
      ],
      [
        "Aku pindah ke Jakarta tiga tahun lalu.",
        "I moved to Jakarta three years ago.",
        "ago → past simple",
      ],
      [
        "Dia (pr) sedang menyetir sekarang.",
        "She's driving right now.",
        "right now → continuous",
      ],
      [
        "Aku sudah selesai.",
        "I've already finished.",
        "already → present perfect",
      ],
      [
        "Kamu pernah makan durian?",
        "Have you ever eaten durian?",
        "ever → present perfect",
      ],
      [
        "Aku mau beli mobil tahun depan.",
        "I'm going to buy a car next year.",
        "rencana → going to",
      ],
    ],
    advanced: {
      title: "narasi dan masa depan tingkat lanjut",
      steps: [
        {
          t: "Was being + V3 / had been + V3 → sedang di- / sudah di- (dalam cerita lampau)",
          b: "Untuk pasif dalam cerita masa lalu. Was / were being + V3 berarti sedang dikerjakan saat itu. Had been + V3 berarti sudah dikerjakan sebelum kejadian lain di masa lalu.",
          ex: [
            [
              "We couldn't use the hall because it was being renovated.",
              "Kami tidak bisa memakai aulanya karena sedang direnovasi.",
            ],
            [
              "By the time the rescue team arrived, the passengers had been moved.",
              "Saat tim penyelamat tiba, para penumpang sudah dipindahkan.",
            ],
          ],
        },
        {
          t: "Would / was going to / was about to → akan / hampir (dilihat dari masa lalu)",
          b: "Untuk sesuatu yang masih nanti dari sudut masa lalu. Would untuk yang kemudian terjadi atau yang dijanjikan, was going to untuk rencana saat itu, dan was about to untuk yang hampir terjadi, sering disusul when.",
          ex: [
            [
              "Ayu didn't know then that this job would change her career.",
              "Waktu itu Ayu tidak tahu pekerjaan ini akan mengubah kariernya.",
            ],
            [
              "I was going to call you, but my phone died.",
              "Tadinya aku mau meneleponmu, tapi HP-ku mati.",
            ],
            [
              "We were about to board the ferry when the crossing was canceled.",
              "Kami hampir naik kapal ketika penyeberangannya dibatalkan.",
            ],
          ],
        },
        {
          t: "Would vs used to → dulu sering / dulu",
          b: "Untuk kebiasaan yang berulang di masa lalu, would dan used to sama-sama bisa. Untuk keadaan (be, have, live, like, know), hanya used to yang benar.",
          ex: [
            [
              "Every Sunday, my grandfather would take us to the market.",
              "Dulu setiap Minggu kakekku sering mengajak kami ke pasar.",
            ],
            ["We used to live in Medan.", "Dulu kami tinggal di Medan."],
          ],
        },
        {
          t: "Will be + -ing / will have + V3 / will have been + -ing → sedang / sudah / sudah selama (nanti)",
          b: "Will be + -ing untuk yang sedang berlangsung pada waktu tertentu nanti. Will have + V3 untuk yang sudah selesai sebelum waktu itu, biasanya dengan by. Will have been + -ing untuk lamanya sesuatu berlangsung sampai waktu itu.",
          ex: [
            [
              "This time tomorrow, Dina will be flying to Bali.",
              "Besok jam segini, Dina sedang terbang ke Bali.",
            ],
            [
              "By Friday, we will have finished the report.",
              "Paling lambat Jumat, kami sudah menyelesaikan laporannya.",
            ],
            [
              "By June, Fajar will have been working here for ten years.",
              "Pada bulan Juni nanti, Fajar sudah bekerja di sini selama sepuluh tahun.",
            ],
          ],
        },
      ],
      traps: [
        [
          "The ballots were counting when the power went out.",
          "The ballots were being counted when the power went out.",
          "sedang di- saat itu → were being + V3",
        ],
        [
          "We would live in Medan.",
          "We used to live in Medan.",
          "keadaan → used to, bukan would",
        ],
        [
          "By next month, Fajar will work here for ten years.",
          "By next month, Fajar will have worked here for ten years.",
          "lama sampai waktu nanti → will have + V3 atau will have been + -ing",
        ],
      ],
    },
  },
  bedo: {
    label: "KATA BANTU",
    title: "Be atau do? Lihat kata setelah subjek",
    idea: 'Penutur Indonesia sering memasang am/is/are di depan semua kata kerja, karena terasa seperti "adalah". Padahal be dan do tidak pernah dipakai berdua untuk satu kata kerja. Pilihannya ditentukan oleh kata yang mengikuti subjek.',
    steps: [
      {
        t: "Diikuti kata sifat, kata benda, atau tempat → BE",
        b: 'Kalimat tanpa kata kerja "beraksi" butuh be sebagai penghubung: perasaan, sifat, pekerjaan, lokasi.',
        ex: [
          ["I'm tired.", "Aku capek"],
          ["She's a nurse.", "Dia perawat"],
          ["They're at the office.", "Mereka di kantor"],
        ],
      },
      {
        t: "Diikuti kata kerja biasa → tanpa BE",
        b: "Kalau sudah ada kata kerja (work, like, go), be tidak dipakai. Untuk negatif, tambahkan do/does/did + not.",
        ex: [
          ["I work in Jakarta.", "Aku kerja di Jakarta"],
          ["She doesn't like spicy food.", "Dia tidak suka makanan pedas"],
        ],
      },
      {
        t: "Diikuti kata kerja -ing → BE (continuous)",
        b: "Be boleh bertemu kata kerja hanya jika kata kerjanya berbentuk -ing (sedang).",
        ex: [
          ["I'm working now.", "Aku sedang kerja"],
          ["She's cooking dinner.", "Dia sedang masak makan malam"],
        ],
      },
      {
        t: "Negatif: ikuti kata bantunya",
        b: "Kalimat dengan be → be + not. Kalimat dengan kata kerja biasa → do/does/did + not + kata kerja dasar. Jangan dicampur.",
        ex: [
          ["I'm not busy.", "Aku tidak sibuk"],
          ["I don't have time.", "Aku tidak punya waktu"],
        ],
      },
    ],
    traps: [
      ["I am agree.", "I agree.", "agree kata kerja → tanpa be"],
      [
        "She is live in Bogor.",
        "She lives in Bogor.",
        "live kata kerja → tanpa be, tambah -s",
      ],
      ["I don't busy.", "I'm not busy.", "busy kata sifat → be + not"],
      ["I am work now.", "I'm working now.", "be + kata kerja harus -ing"],
    ],
    summary:
      "Kata sifat/benda/tempat → be. Kata kerja biasa → tanpa be (negatif pakai do). Be + kata kerja hanya kalau -ing.",
    drill: [
      ["Aku lapar.", "I'm hungry.", "kata sifat → be"],
      ["Aku suka musik jazz.", "I like jazz.", "kata kerja → tanpa be"],
      [
        "Dia (lk) tidak setuju.",
        "He doesn't agree.",
        "agree kata kerja → does not",
      ],
      ["Kami tidak di rumah.", "We're not at home.", "tempat → be + not"],
      ["Dia (pr) sedang tidur.", "She's sleeping.", "sedang → be + -ing"],
      [
        "Mereka tidak kenal aku.",
        "They don't know me.",
        "know kata kerja → do not",
      ],
    ],
  },
  irr: {
    label: "KATA KERJA TAK BERATURAN",
    title: "Tiga bentuk, empat pola, satu aturan pakai",
    idea: "Setiap kata kerja punya tiga bentuk: dasar (V1), lampau (V2), dan bentuk ke-3 (V3). Kata kerja beraturan cukup ditambah -ed. Yang tak beraturan harus dihafal, tapi kebanyakan mengikuti salah satu dari empat pola, jadi hafalkan per kelompok.",
    steps: [
      {
        t: "Kapan pakai V2, kapan V3",
        b: "V2 berdiri sendiri untuk lampau (I went). V3 tidak pernah sendiri: selalu setelah have/has/had (sudah) atau be (pasif).",
        ex: [
          ["I went home early.", "Aku pulang lebih awal (V2)"],
          ["I've gone there twice.", "Aku sudah ke sana dua kali (V3)"],
          ["It was made in Japan.", "Itu dibuat di Jepang (V3, pasif)"],
        ],
      },
      {
        t: "Pola A · tiga bentuk sama",
        b: "cut – cut – cut. Termasuk: put, let, set, hit, cost, hurt, shut, quit. Paling gampang, waktunya terlihat dari penanda waktu.",
        ex: [
          ["It cost a lot yesterday.", "Kemarin harganya mahal"],
          ["I put it on the table.", "Aku taruh di meja"],
        ],
      },
      {
        t: "Pola B · V2 = V3",
        b: "buy – bought – bought. Termasuk: bring, think, teach, catch, feel, keep, leave, meet, send, spend, sleep, make, say, pay, find, tell.",
        ex: [
          ["I bought it last week.", "Aku beli minggu lalu"],
          ["I've bought a new phone.", "Aku sudah beli HP baru"],
        ],
      },
      {
        t: "Pola C · V1 = V3",
        b: "come – came – come. Termasuk: become, run. Hanya beberapa, jadi hafalkan sebagai pengecualian.",
        ex: [
          ["She came late.", "Dia datang terlambat"],
          ["She has come back.", "Dia sudah kembali"],
        ],
      },
      {
        t: "Pola D · tiga bentuk beda",
        b: "go – went – gone. Termasuk: see – saw – seen, eat – ate – eaten, take – took – taken, write – wrote – written, speak – spoke – spoken, begin – began – begun, drink – drank – drunk. Banyak yang V3-nya berakhiran -en.",
        ex: [
          ["I saw it.", "Aku melihatnya"],
          ["I've seen it.", "Aku sudah melihatnya"],
        ],
      },
    ],
    traps: [
      ["He has went home.", "He has gone home.", "setelah has → V3 (gone)"],
      [
        "I have saw that movie.",
        "I have seen that movie.",
        "setelah have → V3 (seen)",
      ],
      ["She buyed a bag.", "She bought a bag.", "buy tak beraturan, bukan -ed"],
      [
        "I seen him yesterday.",
        "I saw him yesterday.",
        "V3 tidak bisa berdiri sendiri",
      ],
    ],
    summary:
      "Lampau biasa → V2. Setelah have/has/had atau be → V3. Hafalkan per pola, bukan satu per satu.",
    drill: [
      [
        "Aku makan nasi goreng tadi malam.",
        "I ate fried rice last night.",
        "lampau → V2",
      ],
      ["Aku sudah makan.", "I've eaten.", "have → V3 (pola D)"],
      [
        "Dia (pr) menulis surat kemarin.",
        "She wrote a letter yesterday.",
        "lampau → V2",
      ],
      ["Kamu sudah bertemu dia?", "Have you met him?", "have → V3 (pola B)"],
      ["Harganya sudah naik.", "The price has gone up.", "has → V3 (gone)"],
      [
        "Aku menaruh kuncinya di sini.",
        "I put the keys here.",
        "pola A, bentuk sama",
      ],
    ],
  },
  num: {
    label: "ANGKA",
    title: "Cara mengucapkan angka dalam situasi nyata",
    idea: "Mengenal one, two, first, second baru langkah pertama. Saat bicara, angka muncul sebagai tanggal, tahun, harga, nomor telepon, dan jumlah besar, dan masing-masing punya cara baca sendiri.",
    steps: [
      {
        t: "Menulis ordinal: -st, -nd, -rd, -th",
        b: "Akhiran mengikuti angka terakhir: 1 → -st, 2 → -nd, 3 → -rd, sisanya -th. Pengecualian: 11th, 12th, 13th selalu -th. Angka puluhan: twenty-first, thirty-second.",
        ex: [
          ["twenty-first", "21st"],
          ["twelfth", "12th (bukan twelveth)"],
          ["thirty-third", "33rd"],
        ],
      },
      {
        t: "Tanggal → ordinal",
        b: 'Tanggal selalu dibaca ordinal. Dua cara: "the third of May" atau "May third". Hari pakai preposisi on.',
        ex: [
          ["My birthday is on the third of May.", "Ulang tahunku 3 Mei"],
          ["The meeting is on June twenty-first.", "Rapatnya 21 Juni"],
        ],
      },
      {
        t: "Tahun → dipotong dua-dua",
        b: "1998 = nineteen ninety-eight. 2000 = two thousand. 2009 = two thousand and nine. 2025 = twenty twenty-five. Tahun pakai preposisi in.",
        ex: [
          ["I was born in nineteen ninety-eight.", "Aku lahir tahun 1998"],
          ["I graduated in twenty twenty.", "Aku lulus tahun 2020"],
        ],
      },
      {
        t: "Jumlah besar: hundred, thousand, million tanpa -s",
        b: "Setelah angka, hundred/thousand/million tidak pernah ditambah -s. Ratusan diikuti and (British). Titik ribuan Indonesia (1.000) ditulis koma di Inggris (1,000).",
        ex: [
          ["two hundred people", "200 orang"],
          ["It costs fifty thousand rupiah.", "Harganya 50 ribu rupiah"],
          ["three million", "3 juta"],
        ],
      },
      {
        t: "Nomor telepon dan desimal → satu per satu",
        b: 'Nomor telepon dibaca per angka; 0 dibaca "oh" atau "zero". Desimal pakai point, bukan koma: 2,5 → two point five.',
        ex: [
          ["My number is oh-eight-one-two…", "Nomorku 0812…"],
          ["It's two point five kilometers.", "Jaraknya 2,5 km"],
        ],
      },
    ],
    traps: [
      [
        "two hundreds people",
        "two hundred people",
        "hundred setelah angka tanpa -s",
      ],
      ["the twenty-oneth", "the twenty-first", "angka terakhir 1 → first"],
      [
        "I live in the floor two.",
        "I live on the second floor.",
        "lantai → ordinal + on",
      ],
      ["two coma five", "two point five", "desimal pakai point"],
    ],
    summary:
      "Menghitung → cardinal. Urutan, tanggal, lantai → ordinal. Tahun dipotong dua-dua, telepon dibaca satu per satu, hundred/thousand tanpa -s.",
    drill: [
      ["Baca: 17 Agustus", "the seventeenth of August", "tanggal → ordinal"],
      ["Baca: tahun 2015", "twenty fifteen", "tahun dipotong dua-dua"],
      [
        "Baca: Rp 250.000",
        "two hundred and fifty thousand rupiah",
        "hundred & thousand tanpa -s",
      ],
      ["Aku di lantai tiga.", "I'm on the third floor.", "lantai → ordinal"],
      ["Baca: 22nd", "twenty-second", "angka terakhir 2 → second"],
      [
        "Baca: 3,75",
        "three point seven five",
        "desimal: point, lalu satu per satu",
      ],
    ],
  },
};
